import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Bell, BellOff } from 'lucide-react';
import { UkiyoMap, type FireworkBurst } from './UkiyoMap';
import { EmaModal } from './EmaModal';
import { TokaidoTimeline } from './TokaidoTimeline';
import { MobileLanternList } from './MobileLanternList';
import { OmikujiModal } from './OmikujiModal';
import { FoxKeeperSvg } from './OmikujiArt';
import { CountdownAdventSection } from './CountdownAdventSection';
import {
  ALL_TIMEZONES,
  MAJOR_TIMEZONES,
  formatDurationParts,
  formatOffsetDateTime,
  formatOffsetMinutesLabel,
  getNewYearWindow,
  getTargetNewYear,
  getUserOffsetMinutes,
  getZoneMidnightUtcMs,
  getZoneState,
  isWithinNewYearWindow,
  type TimezoneNode,
} from '../data/timezones';
import { playJoyaBell } from '../utils/audio';

const FIREWORK_COLORS = ['#C73E3A', '#D9A441', '#6FC7B8', '#F2E6CE'];

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

interface HyakkiMapSectionProps {
  isNight: boolean;
  snowEnabled: boolean;
  onToggleSnow: (next: boolean) => void;
  onGoHome: () => void;
}

export function HyakkiMapSection({
  isNight,
  snowEnabled,
  onToggleSnow,
  onGoHome,
}: HyakkiMapSectionProps) {
  const reducedMotion = usePrefersReducedMotion();

  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [previewUtcMs, setPreviewUtcMs] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [selectedZone, setSelectedZone] = useState<TimezoneNode | null>(null);
  const [fireworks, setFireworks] = useState<FireworkBurst[]>([]);
  const [recentStamps, setRecentStamps] = useState<Record<string, number>>({});
  const [lastCrossedLabel, setLastCrossedLabel] = useState<string | null>(null);
  const [omikujiOpen, setOmikujiOpen] = useState<boolean>(false);
  const [drawHovered, setDrawHovered] = useState<boolean>(false);

  const prevCelebratedRef = useRef<Set<string>>(new Set());
  const hasInitializedRef = useRef<boolean>(false);
  const lastBellMsRef = useRef<number>(0);
  const fireworkTimersRef = useRef<number[]>([]);
  const drawBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const isLiveNYE = useMemo(() => isWithinNewYearWindow(nowMs), [nowMs]);
  const isPreviewMode = previewUtcMs !== null;
  const isWorldClockMode = !isPreviewMode && !isLiveNYE;
  const displayUtcMs = previewUtcMs ?? nowMs;
  const targetYear = useMemo(
    () => getTargetNewYear(isPreviewMode ? displayUtcMs : nowMs),
    [displayUtcMs, isPreviewMode, nowMs],
  );
  const { endMs } = useMemo(() => getNewYearWindow(targetYear), [targetYear]);

  const userOffsetMinutes = useMemo(() => getUserOffsetMinutes(new Date(nowMs)), [nowMs]);
  const userClock = useMemo(
    () => formatOffsetDateTime(displayUtcMs, userOffsetMinutes),
    [displayUtcMs, userOffsetMinutes],
  );
  const userMidnightMs = useMemo(
    () => getZoneMidnightUtcMs(userOffsetMinutes, targetYear),
    [userOffsetMinutes, targetYear],
  );
  const userCountdown = useMemo(
    () => formatDurationParts(userMidnightMs - displayUtcMs),
    [userMidnightMs, displayUtcMs],
  );
  const userDiffMs = userMidnightMs - displayUtcMs;

  const majorStats = useMemo(() => {
    if (isWorldClockMode) {
      return { celebrated: 0, countdown: 0 };
    }
    let celebrated = 0;
    let countdown = 0;
    MAJOR_TIMEZONES.forEach((z) => {
      const s = getZoneState(z.offsetMinutes, displayUtcMs, targetYear);
      if (s === 'celebrated') celebrated += 1;
      else if (s === 'countdown') countdown += 1;
    });
    return { celebrated, countdown };
  }, [displayUtcMs, targetYear, isWorldClockMode]);

  const nextGlobalMidnightMs = useMemo(
    () => getZoneMidnightUtcMs(840, getTargetNewYear(nowMs)),
    [nowMs],
  );
  const daysToNextNYE = useMemo(
    () => Math.max(0, Math.ceil((nextGlobalMidnightMs - nowMs) / 86_400_000)),
    [nextGlobalMidnightMs, nowMs],
  );

  useEffect(() => {
    return () => {
      fireworkTimersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  useEffect(() => {
    const nextCelebrated = new Set<string>();
    if (!isWorldClockMode) {
      ALL_TIMEZONES.forEach((zone) => {
        if (getZoneState(zone.offsetMinutes, displayUtcMs, targetYear) === 'celebrated') {
          nextCelebrated.add(zone.id);
        }
      });
    }

    if (!hasInitializedRef.current) {
      hasInitializedRef.current = true;
      prevCelebratedRef.current = nextCelebrated;
      return;
    }

    const newlyCrossed: TimezoneNode[] = [];
    nextCelebrated.forEach((id) => {
      if (!prevCelebratedRef.current.has(id)) {
        const zone = ALL_TIMEZONES.find((z) => z.id === id);
        if (zone) newlyCrossed.push(zone);
      }
    });

    prevCelebratedRef.current = nextCelebrated;

    if (newlyCrossed.length > 0 && !isWorldClockMode) {
      const stampBatch: Record<string, number> = {};
      const nowStamp = Date.now();
      newlyCrossed.forEach((z) => {
        stampBatch[z.id] = nowStamp;
      });
      setRecentStamps((prev) => ({ ...prev, ...stampBatch }));

      const topCrossed = newlyCrossed.find((z) => z.kind === 'major') ?? newlyCrossed[0];
      setLastCrossedLabel(`${topCrossed.offsetLabel} ${topCrossed.city} 迎春`);

      if (soundEnabled && nowStamp - lastBellMsRef.current > 650) {
        lastBellMsRef.current = nowStamp;
        playJoyaBell();
      }

      if (!reducedMotion) {
        const burstsToAdd = newlyCrossed.slice(0, 6).map((z, idx) => ({
          id: `${z.id}-${nowStamp}-${idx}`,
          lon: z.lon,
          lat: z.lat + (idx % 2 === 0 ? 4 : -4),
          color: FIREWORK_COLORS[(idx + z.offsetMinutes + 720) % FIREWORK_COLORS.length],
          createdAt: nowStamp,
        }));

        setFireworks((prev) => [...prev.slice(-14), ...burstsToAdd]);

        const timerId = window.setTimeout(() => {
          const ids = new Set(burstsToAdd.map((b) => b.id));
          setFireworks((prev) => prev.filter((b) => !ids.has(b.id)));
        }, 1750);
        fireworkTimersRef.current.push(timerId);
      }
    }
  }, [displayUtcMs, targetYear, isWorldClockMode, reducedMotion, soundEnabled]);

  useEffect(() => {
    if (!isPlaying) return;
    const stepMs = (42 * 60_000) / 10;
    const id = window.setInterval(() => {
      setPreviewUtcMs((prev) => {
        const current = prev ?? Date.UTC(targetYear - 1, 11, 31, 9, 50, 0);
        const next = current + stepMs;
        if (next >= endMs) {
          setIsPlaying(false);
          return endMs;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [isPlaying, targetYear, endMs]);

  const handleScrub = useCallback((utcMs: number) => {
    setPreviewUtcMs(utcMs);
  }, []);

  const handleTogglePlay = useCallback(() => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    setPreviewUtcMs((prev) => {
      if (prev === null || prev >= endMs - 60_000) {
        prevCelebratedRef.current = new Set();
        return Date.UTC(targetYear - 1, 11, 31, 9, 48, 0);
      }
      return prev;
    });
    setIsPlaying(true);
  }, [isPlaying, endMs, targetYear]);

  const handleResetToNow = useCallback(() => {
    setIsPlaying(false);
    setPreviewUtcMs(null);
    setFireworks([]);
    setLastCrossedLabel(null);
    prevCelebratedRef.current = new Set();
  }, []);

  const handleJumpToZoneMidnight = useCallback(
    (zone: TimezoneNode) => {
      setIsPlaying(false);
      const targetMs = getZoneMidnightUtcMs(zone.offsetMinutes, targetYear);
      setPreviewUtcMs(targetMs);
      setSelectedZone(null);
    },
    [targetYear],
  );

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        playJoyaBell(0.18);
      }
      return next;
    });
  }, []);

  const handleCloseOmikuji = useCallback(() => {
    setOmikujiOpen(false);
    window.setTimeout(() => drawBtnRef.current?.focus(), 20);
  }, []);

  return (
    <section
      id="map"
      aria-label="百鬼越年圖：全球時區跨年浮世繪地圖"
      className="washi-fiber border-b-2 border-[#1C1C1C] bg-[#F2E6CE] px-3 py-4 text-[#1C1C1C] transition-colors duration-300 dark:border-[#D9A441] dark:bg-[#111D30] dark:text-[#F2E6CE] sm:px-5 sm:py-5 lg:px-6"
    >
      <div className="mx-auto flex max-w-[1260px] flex-col gap-4">
        {/* 上方：題箋式標題、已跨年時區數與除夜之鐘開關 */}
        <div className="flex flex-col gap-3 border-b-2 border-[#1C1C1C] pb-3 dark:border-[#324A6E] lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <div className="inline-flex items-center gap-3 border-[3px] border-[#1C1C1C] bg-[#F8F0DF] px-4 py-1.5 shadow-[4px_4px_0_#1C1C1C] dark:border-[#D9A441] dark:bg-[#17263D] dark:shadow-[4px_4px_0_#070E1A]">
              <h2 className="font-brush text-2xl font-bold tracking-[0.2em] text-[#1C1C1C] dark:text-[#F2E6CE] sm:text-3xl">
                百鬼越年圖
              </h2>
              <span
                aria-hidden="true"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center border-2 border-[#1C1C1C] bg-[#C73E3A] font-brush text-sm font-bold text-[#F2E6CE] dark:border-[#D9A441]"
              >
                春
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              {isWorldClockMode ? (
                <>
                  <p className="font-sans text-base font-bold text-[#1C1C1C] tabular-nums dark:text-[#F2E6CE] sm:text-lg">
                    世界時鐘模式 · 距 {targetYear} 跨年尚餘{' '}
                    <span className="text-[#C73E3A] dark:text-[#F6C478]">{daysToNextNYE}</span> 天
                  </p>
                  <p className="font-sans text-xs text-[#433A33] dark:text-[#A6B2C2]">
                    拖曳東海道時間軸或點「播放巡禮」預覽百鬼夜行往西跨年
                  </p>
                </>
              ) : (
                <>
                  <p
                    className="font-sans text-base font-bold text-[#1C1C1C] tabular-nums dark:text-[#F2E6CE] sm:text-lg"
                    aria-live="polite"
                  >
                    已跨年{' '}
                    <span className="text-xl text-[#C73E3A] dark:text-[#F6C478]">
                      {majorStats.celebrated}
                    </span>{' '}
                    / 27 整點時區
                    {majorStats.countdown > 0 && (
                      <span className="ml-2.5 text-sm font-semibold text-[#1F3A5F] dark:text-[#6FC7B8]">
                        ▲ {majorStats.countdown} 區倒數十分
                      </span>
                    )}
                  </p>
                  <p className="font-sans text-xs text-[#433A33] dark:text-[#A6B2C2]">
                    {isPreviewMode ? '預覽跨年巡禮中' : '全球跨年進行中'}
                    {lastCrossedLabel && (
                      <>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span className="font-semibold text-[#C73E3A] dark:text-[#F6C478]">
                          {lastCrossedLabel}
                        </span>
                      </>
                    )}
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleToggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? '關閉除夜之鐘音效' : '開啟除夜之鐘音效'}
              className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap border-2 px-3.5 py-1.5 font-sans text-sm font-semibold transition-colors ${
                soundEnabled
                  ? 'border-[#1C1C1C] bg-[#1F3A5F] text-[#F2E6CE] hover:bg-[#152A47] dark:border-[#6FC7B8] dark:bg-[#6FC7B8] dark:text-[#111D30] dark:hover:bg-[#82d3c5]'
                  : 'border-[#1C1C1C] bg-[#F8F0DF] text-[#1C1C1C] hover:bg-[#E6D7BA] dark:border-[#D9A441] dark:bg-[#17263D] dark:text-[#F2E6CE] dark:hover:bg-[#1E314D]'
              }`}
            >
              {soundEnabled ? (
                <Bell className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <BellOff className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{soundEnabled ? '除夜之鐘：開' : '除夜之鐘：關'}</span>
            </button>
          </div>
        </div>

        {/* 中央浮世繪世界地圖＋角落繪馬木牌 */}
        <div className="relative">
          <UkiyoMap
            displayUtcMs={displayUtcMs}
            targetYear={targetYear}
            isPreviewMode={isPreviewMode}
            isWorldClockMode={isWorldClockMode}
            isNight={isNight}
            selectedZoneId={selectedZone?.id ?? null}
            recentStamps={recentStamps}
            fireworks={fireworks}
            reducedMotion={reducedMotion}
            onSelectZone={setSelectedZone}
          />

          <aside
            aria-label="使用者所在地時間與跨年倒數"
            className="mt-3 border-[3px] border-[#1C1C1C] bg-[#F2E6CE] p-1 shadow-[4px_4px_0_#1C1C1C] transition-colors duration-300 dark:border-[#D9A441] dark:bg-[#17263D] dark:shadow-[4px_4px_0_#070E1A] xl:absolute xl:bottom-4 xl:left-4 xl:mt-0 xl:w-60"
          >
            <div className="border-2 border-[#1C1C1C] bg-[#F8F0DF] px-3.5 py-2.5 dark:border-[#324A6E] dark:bg-[#1E314D]">
              <div className="flex items-center justify-between gap-2 border-b border-[#1C1C1C]/20 pb-1 dark:border-[#F2E6CE]/20">
                <span className="font-brush text-sm font-bold tracking-wider text-[#C73E3A] dark:text-[#F6C478]">
                  所在地繪馬
                </span>
                <span className="font-sans text-[11px] font-semibold text-[#433A33] tabular-nums dark:text-[#D4CBB8]">
                  {formatOffsetMinutesLabel(userOffsetMinutes)}
                </span>
              </div>
              <p className="mt-1.5 font-sans text-xl font-bold tracking-wide text-[#1C1C1C] tabular-nums dark:text-[#F2E6CE]">
                {userClock.timeText}
              </p>
              <p className="font-sans text-[11px] text-[#433A33] tabular-nums dark:text-[#A6B2C2]">
                {userClock.dateText}
              </p>
              <div className="mt-1.5 flex items-center justify-between border-t border-[#1C1C1C]/20 pt-1.5 font-sans text-[11px] dark:border-[#F2E6CE]/20">
                <span className="text-[#433A33] dark:text-[#D4CBB8]">
                  {userDiffMs > 0 ? `距 ${targetYear} 跨年` : `已入 ${targetYear} 年`}
                </span>
                <span className="font-bold text-[#1C1C1C] tabular-nums dark:text-[#F2E6CE]">
                  {userDiffMs > 0 ? userCountdown.compact : `+${userCountdown.compact}`}
                </span>
              </div>
            </div>
          </aside>
        </div>

        {/* 圖例說明 */}
        <div
          aria-label="地圖圖例"
          className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-b border-[#1C1C1C]/30 px-1 py-2 font-sans text-xs text-[#1C1C1C] dark:border-[#324A6E] dark:text-[#F2E6CE]"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="inline-flex h-5 w-5 items-center justify-center rounded-[5px] border border-[#1C1C1C] bg-[#1F3A5F] text-[10px] text-[#F2E6CE] dark:border-[#D9A441]"
              >
                ●
              </span>
              <span>尚未跨年</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="inline-flex h-5 w-5 items-center justify-center rounded-[5px] border border-[#1C1C1C] bg-[#D9A441] text-[10px] font-bold text-[#1C1C1C]"
              >
                ▲
              </span>
              <span>最後 10 分鐘</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="inline-flex h-5 w-5 items-center justify-center rounded-[2px] border border-[#1C1C1C] bg-[#C73E3A] font-brush text-[11px] font-bold text-[#F2E6CE]"
              >
                春
              </span>
              <span>已跨年・迎春</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#1C1C1C] bg-[#6FC7B8] text-[10px] font-bold text-[#1C1C1C]"
              >
                火
              </span>
              <span>半小時／45 分時區</span>
            </span>
          </div>

          <span className="text-[#433A33] dark:text-[#A6B2C2]">
            點選提燈或鬼火展開繪馬 · {reducedMotion ? '已停用動態效果' : '支援鍵盤 Tab / Enter 操作'}
          </span>
        </div>

        {/* 下方：東海道驛站風格時間軸 */}
        <TokaidoTimeline
          displayUtcMs={displayUtcMs}
          targetYear={targetYear}
          userOffsetMinutes={userOffsetMinutes}
          isPreviewMode={isPreviewMode}
          isPlaying={isPlaying}
          onScrub={handleScrub}
          onTogglePlay={handleTogglePlay}
          onResetToNow={handleResetToNow}
        />

        {/* 手機版：直向提燈與鬼火清單 */}
        <MobileLanternList
          displayUtcMs={displayUtcMs}
          targetYear={targetYear}
          isWorldClockMode={isWorldClockMode}
          selectedZoneId={selectedZone?.id ?? null}
          onSelectZone={setSelectedZone}
        />

        {/* 同區塊：除夜鳥居旁・百鬼新年籤（妖怪神籤所） */}
        <div
          id="omikuji"
          aria-label="百鬼新年籤：妖怪神籤所"
          className="mt-2 border-[3px] border-[#1C1C1C] bg-[#F8F0DF] p-4 shadow-[5px_5px_0_#1C1C1C] transition-colors duration-300 dark:border-[#D9A441] dark:bg-[#17263D] dark:shadow-[5px_5px_0_#070E1A] sm:p-6"
        >
          <div className="flex flex-col items-center justify-between gap-5 md:flex-row md:gap-8">
            {/* 左側懸掛提燈 */}
            <div className="hidden shrink-0 flex-col items-center md:flex" aria-hidden="true">
              <svg viewBox="0 0 64 96" className="h-24 w-16">
                <line x1="32" y1="0" x2="32" y2="16" stroke="#1C1C1C" strokeWidth="2.5" />
                <rect x="20" y="14" width="24" height="7" fill="#1C1C1C" />
                <rect
                  x="13"
                  y="21"
                  width="38"
                  height="52"
                  rx="16"
                  fill={omikujiOpen || drawHovered ? '#C73E3A' : '#1F3A5F'}
                  stroke="#1C1C1C"
                  strokeWidth="2.5"
                />
                {(omikujiOpen || drawHovered) && (
                  <ellipse cx="32" cy="47" rx="11" ry="18" fill="#F6C478" opacity="0.45" />
                )}
                <line x1="15" y1="36" x2="49" y2="36" stroke="#1C1C1C" strokeWidth="1.2" opacity="0.55" />
                <line x1="14" y1="48" x2="50" y2="48" stroke="#1C1C1C" strokeWidth="1.2" opacity="0.55" />
                <line x1="15" y1="60" x2="49" y2="60" stroke="#1C1C1C" strokeWidth="1.2" opacity="0.55" />
                <text
                  x="32"
                  y="52"
                  textAnchor="middle"
                  fill="#F2E6CE"
                  fontSize="16"
                  fontWeight="700"
                  className="font-brush"
                >
                  籤
                </text>
                <rect x="22" y="73" width="20" height="7" fill="#1C1C1C" />
                <line x1="32" y1="80" x2="32" y2="94" stroke="#C73E3A" strokeWidth="2.5" />
              </svg>
            </div>

            {/* 中央：狐狸籤守與求籤入口 */}
            <div className="flex flex-1 flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:text-left">
              <div className="shrink-0">
                <FoxKeeperSvg mood={omikujiOpen || drawHovered ? 'happy' : 'neutral'} />
              </div>

              <div className="flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <span className="inline-flex items-center border border-[#1C1C1C] bg-[#C73E3A] px-2 py-0.5 font-sans text-[11px] font-bold tracking-wider text-[#F2E6CE] dark:border-[#D9A441]">
                    除夜｜跨年活動
                  </span>
                  <h2 className="font-brush text-2xl font-bold tracking-[0.16em] text-[#1C1C1C] dark:text-[#F2E6CE] sm:text-3xl">
                    百鬼新年籤
                  </h2>
                </div>
                <p className="font-display text-sm leading-6 text-[#433A33] dark:text-[#D4CBB8]">
                  除夜鐘響後，鳥居旁出現一座妖怪神籤所，由狐狸籤守接待訪客。挑選繪馬、搖動籤筒並擲筊確認，展開屬於你的新年和紙籤詩。
                </p>
                <p className="font-sans text-xs text-[#5F5147] dark:text-[#A6B2C2]">
                  學業（筆妖） · 感情（狐狸） · 健康（河童） · 吉他（六弦付喪神）
                </p>
              </div>

              <div className="shrink-0">
                <button
                  ref={drawBtnRef}
                  type="button"
                  onClick={() => setOmikujiOpen(true)}
                  onMouseEnter={() => setDrawHovered(true)}
                  onMouseLeave={() => setDrawHovered(false)}
                  onFocus={() => setDrawHovered(true)}
                  onBlur={() => setDrawHovered(false)}
                  className="inline-flex min-h-[48px] min-w-[132px] cursor-pointer items-center justify-center whitespace-nowrap border-[3px] border-[#1C1C1C] bg-[#C73E3A] px-6 py-2.5 font-brush text-xl font-bold tracking-[0.2em] text-[#F2E6CE] shadow-[4px_4px_0_#1C1C1C] transition-colors hover:bg-[#9E2D2A] focus-visible:outline-[#6FC7B8] dark:border-[#D9A441] dark:shadow-[4px_4px_0_#070E1A]"
                >
                  抽一支
                </button>
              </div>
            </div>

            {/* 右側懸掛提燈 */}
            <div className="hidden shrink-0 flex-col items-center md:flex" aria-hidden="true">
              <svg viewBox="0 0 64 96" className="h-24 w-16">
                <line x1="32" y1="0" x2="32" y2="16" stroke="#1C1C1C" strokeWidth="2.5" />
                <rect x="20" y="14" width="24" height="7" fill="#1C1C1C" />
                <rect
                  x="13"
                  y="21"
                  width="38"
                  height="52"
                  rx="16"
                  fill={omikujiOpen || drawHovered ? '#C73E3A' : '#1F3A5F'}
                  stroke="#1C1C1C"
                  strokeWidth="2.5"
                />
                {(omikujiOpen || drawHovered) && (
                  <ellipse cx="32" cy="47" rx="11" ry="18" fill="#F6C478" opacity="0.45" />
                )}
                <line x1="15" y1="36" x2="49" y2="36" stroke="#1C1C1C" strokeWidth="1.2" opacity="0.55" />
                <line x1="14" y1="48" x2="50" y2="48" stroke="#1C1C1C" strokeWidth="1.2" opacity="0.55" />
                <line x1="15" y1="60" x2="49" y2="60" stroke="#1C1C1C" strokeWidth="1.2" opacity="0.55" />
                <text
                  x="32"
                  y="52"
                  textAnchor="middle"
                  fill="#F2E6CE"
                  fontSize="16"
                  fontWeight="700"
                  className="font-brush"
                >
                  吉
                </text>
                <rect x="22" y="73" width="20" height="7" fill="#1C1C1C" />
                <line x1="32" y1="80" x2="32" y2="94" stroke="#C73E3A" strokeWidth="2.5" />
              </svg>
            </div>
          </div>
        </div>

        {/* 同區塊：跨年倒數日曆（12/21 ～ 12/31 妖怪小禮） */}
        <CountdownAdventSection
          reducedMotion={reducedMotion}
          snowEnabled={snowEnabled}
          onToggleSnow={onToggleSnow}
          onGoHome={onGoHome}
        />
      </div>

      {/* 繪馬詳情彈窗 */}
      <EmaModal
        zone={selectedZone}
        displayUtcMs={displayUtcMs}
        targetYear={targetYear}
        isWorldClockMode={isWorldClockMode}
        onClose={() => setSelectedZone(null)}
        onJumpToZoneMidnight={handleJumpToZoneMidnight}
      />

      {/* 百鬼新年籤求籤視窗 */}
      <OmikujiModal
        open={omikujiOpen}
        onClose={handleCloseOmikuji}
      />
    </section>
  );
}
