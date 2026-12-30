import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp, Bell, RotateCcw, Snowflake, Volume2, VolumeX } from 'lucide-react';
import {
  JOYA_WORRIES,
  TANGYUAN_SPECS,
  type TangyuanSpec,
} from '../data/adventGifts';
import { playJoyaBell } from '../utils/audio';

interface SnowGiftViewProps {
  snowEnabled: boolean;
  onToggleSnow: (next: boolean) => void;
  onGoHome: () => void;
}

/** 12/21｜夜空飄雪 */
export function SnowGiftView({
  snowEnabled,
  onToggleSnow,
  onGoHome,
}: SnowGiftViewProps) {
  return (
    <div className="space-y-4">
      {/* 迷你浮世繪雪夜預覽 */}
      <div className="relative overflow-hidden border-2 border-[#1C1C1C] bg-[#0F2036] p-3 dark:border-[#D9A441]">
        <svg viewBox="0 0 360 130" className="block h-32 w-full" aria-hidden="true">
          <rect x="0" y="0" width="360" height="130" fill="#142845" />
          <circle cx="290" cy="36" r="18" fill="#F2E6CE" opacity="0.9" />
          <path d="M0 104 Q90 88 180 102 T360 94 L360 130 L0 130 Z" fill="#1F3A5F" />
          {/* 遠景紅富士小影 */}
          <path d="M196 102 Q232 68 258 44 L276 44 Q304 68 338 102 Z" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="1.6" />
          <path d="M258 44 L276 44 L286 58 L272 54 L264 62 L252 55 Z" fill="#F2E6CE" />
          {/* 朱紅鳥居剪影 */}
          <g transform="translate(88, 102)">
            <rect x="-26" y="-44" width="52" height="6" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="1.4" />
            <rect x="-21" y="-34" width="42" height="4" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="1.2" />
            <rect x="-17" y="-38" width="5" height="42" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="1.2" />
            <rect x="12" y="-38" width="5" height="42" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="1.2" />
          </g>
          {/* 飄雪粒子 */}
          {snowEnabled &&
            [
              { x: 28, y: 20, r: 2.8 },
              { x: 64, y: 46, r: 2.1 },
              { x: 112, y: 28, r: 3.2 },
              { x: 152, y: 60, r: 2.2 },
              { x: 186, y: 18, r: 2.6 },
              { x: 222, y: 42, r: 1.9 },
              { x: 248, y: 80, r: 2.7 },
              { x: 318, y: 26, r: 2.4 },
              { x: 332, y: 64, r: 3.0 },
              { x: 46, y: 84, r: 2.0 },
              { x: 138, y: 92, r: 2.5 },
              { x: 204, y: 74, r: 2.1 },
            ].map((dot, idx) => (
              <circle
                key={idx}
                cx={dot.x}
                cy={dot.y}
                r={dot.r}
                fill="#F8F0DF"
                opacity="0.9"
              />
            ))}
        </svg>
        <p className="mt-2 text-center font-sans text-xs font-medium text-[#F2E6CE]">
          {snowEnabled ? '首頁夜空目前正在下雪' : '首頁夜空飄雪目前已暫停'}
        </p>
      </div>

      <p className="font-display text-sm leading-7 text-[#433A33] dark:text-[#E6D7BA]">
        拆開這份禮物後，首頁的浮世繪夜空會飄起靜謐的冬至初雪。你可以隨時開啟或關閉。
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onToggleSnow(!snowEnabled)}
          aria-pressed={snowEnabled}
          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap border-2 border-[#1C1C1C] px-4 py-2 font-sans text-sm font-bold shadow-[3px_3px_0_#1C1C1C] transition-colors dark:border-[#D9A441] dark:shadow-[3px_3px_0_#070E1A] ${
            snowEnabled
              ? 'bg-[#6FC7B8] text-[#1C1C1C] hover:bg-[#82d3c5]'
              : 'bg-[#1F3A5F] text-[#F2E6CE] hover:bg-[#152A47]'
          }`}
        >
          <Snowflake className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{snowEnabled ? '關閉夜空飄雪' : '開啟夜空飄雪'}</span>
        </button>

        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap border-2 border-[#1C1C1C] bg-[#F2E6CE] px-4 py-2 font-sans text-sm font-bold text-[#1C1C1C] transition-colors hover:bg-[#E6D7BA] dark:border-[#6FC7B8] dark:bg-[#1E314D] dark:text-[#F2E6CE] dark:hover:bg-[#253D61]"
        >
          <span>回首頁看飄雪</span>
          <ArrowUp className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/** 12/22｜煮湯圓小遊戲 */
export function TangyuanGiftGame({ reducedMotion }: { reducedMotion: boolean }) {
  const [scoopedIds, setScoopedIds] = useState<number[]>([]);
  const [tick, setTick] = useState(0);
  const [lastMsg, setLastMsg] = useState<string>(
    '等湯圓浮到水面時點選它，撈進右邊的陶碗裡！',
  );

  // 減少動態時全部湯圓保持浮起可直接點擊，避免依賴動畫難以操作
  useEffect(() => {
    if (reducedMotion || scoopedIds.length >= TANGYUAN_SPECS.length) return;
    const id = window.setInterval(() => {
      setTick((t) => t + 0.16);
    }, 160);
    return () => window.clearInterval(id);
  }, [reducedMotion, scoopedIds.length]);

  const floatingMap = useMemo(() => {
    const map: Record<number, { isFloating: boolean; yPercent: number }> = {};
    TANGYUAN_SPECS.forEach((item) => {
      if (reducedMotion) {
        map[item.id] = { isFloating: true, yPercent: 30 };
        return;
      }
      const wave = Math.sin(((tick + item.phaseSec) / item.cycleSec) * Math.PI * 2);
      const isFloating = wave > 0.08;
      // 浮起 y=24~36%，沉底 y=64~74%
      const yPercent = 50 - wave * 24;
      map[item.id] = { isFloating, yPercent };
    });
    return map;
  }, [tick, reducedMotion]);

  const scoopedItems: TangyuanSpec[] = useMemo(
    () => TANGYUAN_SPECS.filter((item) => scoopedIds.includes(item.id)),
    [scoopedIds],
  );

  const isDone = scoopedIds.length >= TANGYUAN_SPECS.length;

  const handleScoop = (item: TangyuanSpec) => {
    if (scoopedIds.includes(item.id)) return;
    const state = floatingMap[item.id];
    if (!state?.isFloating) {
      setLastMsg(`「${item.label}」還在鍋底沉煮中，等它浮起來再撈！`);
      return;
    }
    const next = [...scoopedIds, item.id];
    setScoopedIds(next);
    if (next.length >= TANGYUAN_SPECS.length) {
      setLastMsg('全部撈起囉！熱騰騰的冬至湯圓煮好，祝你團圓暖心。');
    } else {
      setLastMsg(`成功撈起「${item.label}」！還剩 ${TANGYUAN_SPECS.length - next.length} 顆。`);
    }
  };

  const handleReset = () => {
    setScoopedIds([]);
    setTick(0);
    setLastMsg('重新開火煮一鍋！等湯圓浮到水面時點選它。');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 font-sans text-xs font-bold text-[#1C1C1C] dark:text-[#F2E6CE]">
        <span className="tabular-nums">
          已撈出 {scoopedIds.length} / {TANGYUAN_SPECS.length} 顆湯圓
        </span>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex cursor-pointer items-center gap-1 border border-[#1C1C1C]/40 bg-[#F2E6CE] px-2.5 py-1 text-[11px] font-semibold text-[#1C1C1C] hover:bg-[#E6D7BA] dark:border-[#D9A441]/60 dark:bg-[#1E314D] dark:text-[#F2E6CE]"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span>再煮一鍋</span>
        </button>
      </div>

      {/* 鍋與陶碗互動區 */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
        {/* 左側：熱湯砂鍋 */}
        <div className="relative overflow-hidden border-2 border-[#1C1C1C] bg-[#1F3A5F] p-3 dark:border-[#D9A441] sm:col-span-8">
          <p className="mb-1 font-sans text-[11px] font-semibold text-[#F2E6CE]/90">
            砂鍋滾煮中（浮出水面時會亮起外框，點選即可撈起）
          </p>

          <div className="relative h-44 w-full overflow-hidden rounded-[6px] border-2 border-[#1C1C1C] bg-[#F2D9A2]/85">
            {/* 湯水波紋與蒸氣 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-[#C73E3A]/12"
            />
            {!reducedMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-2 flex justify-around opacity-70"
              >
                <span className="anim-tangyuan-steam h-6 w-2 rounded-full bg-[#F8F0DF]" />
                <span
                  className="anim-tangyuan-steam h-7 w-2.5 rounded-full bg-[#F8F0DF]"
                  style={{ animationDelay: '-0.9s' }}
                />
                <span
                  className="anim-tangyuan-steam h-6 w-2 rounded-full bg-[#F8F0DF]"
                  style={{ animationDelay: '-1.7s' }}
                />
              </div>
            )}

            {/* 水面參考線 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-[44%] border-t-2 border-dashed border-[#1F3A5F]/45"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-[45%] left-2 font-sans text-[10px] font-semibold text-[#1F3A5F]/75"
            >
              水面（浮起可撈）
            </span>

            {/* 湯圓們 */}
            {TANGYUAN_SPECS.map((item) => {
              if (scoopedIds.includes(item.id)) return null;
              const { isFloating, yPercent } = floatingMap[item.id] ?? {
                isFloating: false,
                yPercent: 66,
              };
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleScoop(item)}
                  aria-label={`${item.label}，${isFloating ? '已浮起，點選撈進碗裡' : '還在沉煮中'}`}
                  style={{
                    left: `${item.potX}%`,
                    top: `${yPercent}%`,
                    backgroundColor: item.fill,
                    transition: reducedMotion ? 'none' : 'top 160ms linear',
                  }}
                  className={`absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 shadow-[2px_2px_0_#1C1C1C] focus-visible:outline-[#C73E3A] ${
                    isFloating
                      ? 'border-[#C73E3A] ring-2 ring-[#F8F0DF]'
                      : 'border-[#1C1C1C]/65 opacity-70'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: item.blush }}
                  />
                </button>
              );
            })}

            {isDone && (
              <div className="flex h-full items-center justify-center px-3 text-center">
                <p className="border-2 border-[#1C1C1C] bg-[#F8F0DF] px-4 py-2 font-brush text-lg font-bold text-[#C73E3A] shadow-[3px_3px_0_#1C1C1C]">
                  湯圓全部撈好囉！
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 右側：盛裝陶碗 */}
        <div className="flex flex-col items-center justify-between border-2 border-[#1C1C1C] bg-[#E8D4B2] p-3 dark:border-[#D9A441] dark:bg-[#1E314D] sm:col-span-4">
          <p className="font-sans text-[11px] font-bold text-[#1C1C1C] dark:text-[#F2E6CE]">
            我的甜湯碗
          </p>

          <div className="relative mt-2 flex min-h-[112px] w-full flex-wrap content-end items-end justify-center gap-1.5 rounded-b-[42px] border-2 border-[#1C1C1C] bg-[#1F3A5F] px-2 pt-4 pb-3 dark:border-[#F2E6CE]">
            {scoopedItems.length === 0 ? (
              <span className="pb-4 font-sans text-[11px] text-[#E6D7BA]/80">
                等待撈起…
              </span>
            ) : (
              scoopedItems.map((item) => (
                <span
                  key={item.id}
                  title={item.label}
                  style={{ backgroundColor: item.fill }}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#1C1C1C] shadow-[1px_1px_0_#1C1C1C]"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: item.blush }}
                  />
                </span>
              ))
            )}
          </div>

          <p className="mt-2 font-sans text-[11px] text-[#433A33] dark:text-[#D4CBB8]">
            {isDone ? '暖呼呼開動！' : '圓滿平安迎跨年'}
          </p>
        </div>
      </div>

      <p
        role="status"
        aria-live="polite"
        className="border-l-4 border-[#C73E3A] bg-[#F2E6CE] px-3 py-2 font-sans text-xs font-semibold text-[#1C1C1C] dark:border-[#6FC7B8] dark:bg-[#17263D] dark:text-[#F2E6CE]"
      >
        {lastMsg}
      </p>
    </div>
  );
}

/** 12/31｜除夜之鐘（敲 9 下送走 9 個煩惱） */
export function JoyaBellGiftGame({ reducedMotion }: { reducedMotion: boolean }) {
  const [strikes, setStrikes] = useState(0);
  const [swingKey, setSwingKey] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const maxStrikes = JOYA_WORRIES.length;
  const isComplete = strikes >= maxStrikes;
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleStrike = () => {
    if (isComplete) return;
    const next = strikes + 1;
    setStrikes(next);
    setSwingKey((k) => k + 1);
    if (soundOn) {
      playJoyaBell(0.22);
    }
  };

  const handleReset = () => {
    setStrikes(0);
    setSwingKey(0);
  };

  const clearedWorries = JOYA_WORRIES.slice(0, strikes);
  const latestWorry = strikes > 0 ? JOYA_WORRIES[strikes - 1] : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-sans text-xs font-bold text-[#1C1C1C] tabular-nums dark:text-[#F2E6CE]">
          已敲響 {strikes} / {maxStrikes} 聲
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSoundOn((prev) => {
                const next = !prev;
                if (next) playJoyaBell(0.18);
                return next;
              });
            }}
            aria-pressed={soundOn}
            className={`inline-flex cursor-pointer items-center gap-1 border border-[#1C1C1C] px-2.5 py-1 font-sans text-[11px] font-bold transition-colors dark:border-[#D9A441] ${
              soundOn
                ? 'bg-[#6FC7B8] text-[#1C1C1C]'
                : 'bg-[#F2E6CE] text-[#1C1C1C] dark:bg-[#1E314D] dark:text-[#F2E6CE]'
            }`}
          >
            {soundOn ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{soundOn ? '鐘聲：開' : '鐘聲：關'}</span>
          </button>

          {strikes > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex cursor-pointer items-center gap-1 border border-[#1C1C1C]/40 bg-[#F2E6CE] px-2.5 py-1 font-sans text-[11px] font-semibold text-[#1C1C1C] hover:bg-[#E6D7BA] dark:border-[#D9A441]/50 dark:bg-[#1E314D] dark:text-[#F2E6CE]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>再敲一次</span>
            </button>
          )}
        </div>
      </div>

      {/* 梵鐘與撞木版畫互動舞台 */}
      <div className="relative flex flex-col items-center justify-center overflow-hidden border-2 border-[#1C1C1C] bg-[#0F2036] px-4 py-5 dark:border-[#D9A441]">
        {/* 聲波光環 */}
        {!reducedMotion && swingKey > 0 && (
          <div
            key={`wave-${swingKey}`}
            aria-hidden="true"
            className="anim-bell-wave pointer-events-none absolute top-1/2 left-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#F6C478]"
          />
        )}

        <svg
          viewBox="0 0 260 156"
          className="block h-36 w-full max-w-[260px]"
          aria-hidden="true"
        >
          {/* 木鐘樓橫樑 */}
          <rect x="18" y="8" width="224" height="14" fill="#5A3928" stroke="#1C1C1C" strokeWidth="2.4" />
          {/* 撞木 */}
          <g
            key={`striker-${swingKey}`}
            className={!reducedMotion && swingKey > 0 ? 'anim-striker-hit' : undefined}
          >
            <line x1="46" y1="22" x2="46" y2="88" stroke="#D9A441" strokeWidth="2" />
            <rect x="18" y="84" width="56" height="14" rx="4" fill="#A67449" stroke="#1C1C1C" strokeWidth="2.2" />
            <rect x="66" y="84" width="10" height="14" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="1.6" />
          </g>
          {/* 古銅梵鐘 */}
          <g
            key={`bell-${swingKey}`}
            className={!reducedMotion && swingKey > 0 ? 'anim-bell-swing' : undefined}
            style={{ transformOrigin: '146px 20px' }}
          >
            <path d="M138 22 Q146 34 154 22" fill="none" stroke="#D9A441" strokeWidth="4" />
            <path
              d="M112 40 C112 28, 180 28, 180 40 L186 112 L196 128 L96 128 L106 112 Z"
              fill="#35524F"
              stroke="#1C1C1C"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <rect x="108" y="54" width="76" height="8" fill="#6FC7B8" opacity="0.45" />
            <rect x="104" y="110" width="84" height="7" fill="#D9A441" opacity="0.7" />
            <circle cx="146" cy="88" r="10" fill="#D9A441" stroke="#1C1C1C" strokeWidth="2" />
          </g>
        </svg>

        {!isComplete ? (
          <button
            type="button"
            onClick={handleStrike}
            className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap border-2 border-[#1C1C1C] bg-[#C73E3A] px-6 py-2 font-brush text-lg font-bold tracking-[0.18em] text-[#F2E6CE] shadow-[3px_3px_0_#1C1C1C] transition-colors hover:bg-[#9E2D2A] dark:border-[#F6C478]"
          >
            <Bell className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>敲響第 {strikes + 1} 聲</span>
          </button>
        ) : (
          <div
            role="status"
            aria-live="polite"
            className="mt-3 w-full max-w-sm border-2 border-[#D9A441] bg-[#F8F0DF] px-4 py-3 text-center text-[#1C1C1C] shadow-[3px_3px_0_#1C1C1C]"
          >
            <p className="font-brush text-xl font-bold tracking-[0.18em] text-[#C73E3A]">
              新年祝福・迎春納福
            </p>
            <p className="mt-1 font-display text-sm leading-6">
              九響鐘聲送走舊歲煩惱。願你新的一年平安順遂、靈感湧現，把想學的事都一步步做出來！
            </p>
          </div>
        )}
      </div>

      {/* 送走的煩惱清單 */}
      <div aria-live="polite" className="space-y-2">
        {latestWorry && !isComplete && (
          <p className="border-l-4 border-[#C73E3A] bg-[#F2E6CE] px-3 py-2 font-sans text-xs font-semibold text-[#1C1C1C] dark:border-[#6FC7B8] dark:bg-[#17263D] dark:text-[#F2E6CE]">
            第 {strikes} 聲已送走：「{latestWorry}」
          </p>
        )}

        {clearedWorries.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {clearedWorries.map((w, idx) => (
              <span
                key={idx}
                className="inline-flex items-center border border-[#1C1C1C]/30 bg-[#E6D7BA] px-2 py-0.5 font-sans text-[11px] text-[#433A33] line-through dark:border-[#D9A441]/35 dark:bg-[#1E314D] dark:text-[#A6B2C2]"
              >
                {w}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/** 其他尚未製作日期：禮物準備中 */
export function PlaceholderGiftView({
  dateLabel,
  description,
}: {
  dateLabel: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center gap-3 border-2 border-dashed border-[#1C1C1C]/45 bg-[#F2E6CE] px-5 py-7 text-center dark:border-[#D9A441]/55 dark:bg-[#111D30]">
      <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true">
        <rect x="14" y="34" width="52" height="34" rx="2" fill="#1F3A5F" stroke="#1C1C1C" strokeWidth="2.6" />
        <rect x="10" y="24" width="60" height="12" rx="2" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="2.6" />
        <rect x="35" y="24" width="10" height="44" fill="#D9A441" stroke="#1C1C1C" strokeWidth="2" />
        <path d="M40 24 C30 12, 20 14, 24 24 Z" fill="#D9A441" stroke="#1C1C1C" strokeWidth="2" />
        <path d="M40 24 C50 12, 60 14, 56 24 Z" fill="#D9A441" stroke="#1C1C1C" strokeWidth="2" />
      </svg>
      <p className="font-brush text-2xl font-bold tracking-[0.14em] text-[#C73E3A] dark:text-[#F6C478]">
        禮物準備中
      </p>
      <p className="font-display text-sm leading-6 text-[#433A33] dark:text-[#D4CBB8]">
        {dateLabel} 的小驚喜正在籌備中。{description}
      </p>
    </div>
  );
}
