import { useCallback, useEffect, useRef, useState } from 'react';
import { Bell, BellOff, Check, Copy, RotateCcw, X } from 'lucide-react';
import {
  OMIKUJI_CATEGORIES,
  OMIKUJI_SLIPS,
  formatThrowResultMeta,
  type OmikujiCategoryId,
  type OmikujiSlip,
} from '../data/omikuji';
import {
  CylinderYokaiSvg,
  FoxKeeperSvg,
  JiaobeiBlockSvg,
  YokaiBadgeSvg,
} from './OmikujiArt';
import { playShrineBell, playWoodRattle } from '../utils/audio';

interface OmikujiModalProps {
  open: boolean;
  onClose: () => void;
}

type ModalStep = 'category' | 'shake' | 'throw' | 'reveal';

type ThrowOutcome = 'sheng' | 'xiao' | 'yin';

function pickRandomSlip(): OmikujiSlip {
  return OMIKUJI_SLIPS[Math.floor(Math.random() * OMIKUJI_SLIPS.length)];
}

export function OmikujiModal({ open, onClose }: OmikujiModalProps) {
  const [step, setStep] = useState<ModalStep>('category');
  const [categoryId, setCategoryId] = useState<OmikujiCategoryId>('study');
  const [shakeProgress, setShakeProgress] = useState<number>(0);
  const [stickPopped, setStickPopped] = useState<boolean>(false);
  const [offsetX, setOffsetX] = useState<number>(0);
  const [currentSlip, setCurrentSlip] = useState<OmikujiSlip | null>(null);
  const [throwCount, setThrowCount] = useState<number>(0);
  const [throwResult, setThrowResult] = useState<ThrowOutcome | null>(null);
  const [isThrowing, setIsThrowing] = useState<boolean>(false);
  const [throwAnimKey, setThrowAnimKey] = useState<number>(0);
  const [flipTick, setFlipTick] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [isBusy, setIsBusy] = useState<boolean>(false);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const dragStateRef = useRef<{ active: boolean; lastX: number; lastDir: number }>({
    active: false,
    lastX: 0,
    lastDir: 0,
  });
  const timerRef = useRef<number | null>(null);
  const flipIntervalRef = useRef<number | null>(null);
  const extraTimersRef = useRef<number[]>([]);
  const progressRef = useRef<number>(0);
  const hasTriggeredPopRef = useRef<boolean>(false);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (flipIntervalRef.current !== null) {
      window.clearInterval(flipIntervalRef.current);
      flipIntervalRef.current = null;
    }
    extraTimersRef.current.forEach((id) => window.clearTimeout(id));
    extraTimersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  // 僅在 open 切換為 true 時重設狀態與移入焦點；避免父層每秒時鐘更新導致視窗重置
  useEffect(() => {
    if (!open) return;
    clearTimer();
    setStep('category');
    progressRef.current = 0;
    setShakeProgress(0);
    setStickPopped(false);
    setOffsetX(0);
    setCurrentSlip(null);
    setThrowCount(0);
    setThrowResult(null);
    setIsThrowing(false);
    setFlipTick(0);
    setCopied(false);
    setIsBusy(false);
    hasTriggeredPopRef.current = false;

    const focusId = window.setTimeout(() => closeBtnRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusId);
      window.removeEventListener('keydown', onKeyDown);
      clearTimer();
    };
  }, [open]);

  const finishShakeAndPopStick = useCallback(() => {
    if (hasTriggeredPopRef.current) return;
    hasTriggeredPopRef.current = true;
    setIsBusy(true);
    progressRef.current = 100;
    setShakeProgress(100);
    setOffsetX(0);
    setStickPopped(true);
    if (soundEnabled) playShrineBell();

    const slip = pickRandomSlip();
    setCurrentSlip(slip);

    clearTimer();
    timerRef.current = window.setTimeout(() => {
      setIsBusy(false);
      setStep('throw');
      setThrowResult(null);
    }, 900);
  }, [soundEnabled]);

  const handleChooseCategory = (id: OmikujiCategoryId) => {
    if (isBusy) return;
    clearTimer();
    setCategoryId(id);
    progressRef.current = 0;
    setShakeProgress(0);
    setStickPopped(false);
    setOffsetX(0);
    hasTriggeredPopRef.current = false;
    setStep('shake');
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isBusy || hasTriggeredPopRef.current) return;
    dragStateRef.current = { active: true, lastX: e.clientX, lastDir: 0 };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore unsupported synthetic pointer capture
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active || isBusy || hasTriggeredPopRef.current) return;
    const dx = e.clientX - dragStateRef.current.lastX;
    if (Math.abs(dx) < 6) return;

    const dir = dx > 0 ? 1 : -1;
    setOffsetX(Math.max(-34, Math.min(34, dx * 0.9)));

    const bonus = dragStateRef.current.lastDir !== 0 && dir !== dragStateRef.current.lastDir ? 22 : 8;
    dragStateRef.current.lastDir = dir;
    dragStateRef.current.lastX = e.clientX;

    if (soundEnabled && bonus >= 20) {
      playWoodRattle(0.1);
    }

    const next = Math.min(100, progressRef.current + bonus);
    progressRef.current = next;
    setShakeProgress(next);

    if (next >= 100) {
      dragStateRef.current.active = false;
      finishShakeAndPopStick();
    }
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
    setOffsetX(0);
  };

  const handleAutoShake = () => {
    if (isBusy || hasTriggeredPopRef.current) return;
    if (soundEnabled) playWoodRattle(0.14);
    setOffsetX(22);

    const next = Math.min(100, progressRef.current + 36);
    progressRef.current = next;
    setShakeProgress(next);

    extraTimersRef.current.push(window.setTimeout(() => setOffsetX(-18), 90));
    extraTimersRef.current.push(window.setTimeout(() => setOffsetX(0), 190));

    if (next >= 100) {
      extraTimersRef.current.push(window.setTimeout(finishShakeAndPopStick, 220));
    }
  };

  const handleThrowBlocks = () => {
    if (isBusy) return;
    clearTimer();
    setIsBusy(true);
    setIsThrowing(true);
    setThrowResult(null);
    setThrowAnimKey((k) => k + 1);
    setFlipTick(0);
    if (soundEnabled) playWoodRattle(0.14);

    const nextCount = throwCount + 1;
    setThrowCount(nextCount);

    // 規則：每輪最多擲 3 次，第三次必為聖筊，避免卡住
    let outcome: ThrowOutcome;
    if (nextCount >= 3) {
      outcome = 'sheng';
    } else {
      const r = Math.random();
      if (r < 0.5) outcome = 'sheng';
      else if (r < 0.78) outcome = 'xiao';
      else outcome = 'yin';
    }

    // 擲筊騰空期間快速翻面切換平面／凸面
    flipIntervalRef.current = window.setInterval(() => {
      setFlipTick((t) => t + 1);
    }, 115);

    if (soundEnabled) {
      extraTimersRef.current.push(window.setTimeout(() => playWoodRattle(0.1), 580));
    }

    timerRef.current = window.setTimeout(() => {
      if (flipIntervalRef.current !== null) {
        window.clearInterval(flipIntervalRef.current);
        flipIntervalRef.current = null;
      }
      setIsThrowing(false);
      setThrowResult(outcome);
      if (outcome === 'sheng' && soundEnabled) {
        playShrineBell(0.18);
      }
      setIsBusy(false);
    }, 820);
  };

  const handleRedraw = () => {
    if (isBusy) return;
    // 陰筊重新抽一支，保留 throwCount！
    clearTimer();
    progressRef.current = 0;
    setShakeProgress(0);
    setStickPopped(false);
    setOffsetX(0);
    setIsThrowing(false);
    setThrowResult(null);
    hasTriggeredPopRef.current = false;
    setStep('shake');
  };

  const handleDrawAnother = () => {
    // 「再抽一支」才重設 throwCount
    clearTimer();
    progressRef.current = 0;
    setThrowCount(0);
    setThrowResult(null);
    setIsThrowing(false);
    setShakeProgress(0);
    setStickPopped(false);
    setOffsetX(0);
    setCopied(false);
    setCurrentSlip(null);
    hasTriggeredPopRef.current = false;
    setStep('category');
  };

  const handleCopyFortune = async () => {
    if (!currentSlip) return;
    const category = OMIKUJI_CATEGORIES.find((c) => c.id === categoryId);
    const text = [
      `【百鬼新年籤】${currentSlip.numberLabel}・${currentSlip.luck}`,
      `守護妖怪：${currentSlip.guardianName}`,
      `求問類別：${category?.label ?? ''}`,
      '',
      ...currentSlip.poem,
      '',
      `白話解釋：${currentSlip.meaning}`,
      `類別建議：${currentSlip.advice[categoryId]}`,
      `本月小任務：${currentSlip.monthlyTask}`,
      '（僅供娛樂）',
    ].join('\n');

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('Clipboard API unavailable');
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        setCopied(ok);
        if (ok) {
          window.setTimeout(() => setCopied(false), 2600);
        }
      } catch {
        setCopied(false);
      }
    }
  };

  if (!open) return null;

  const chosenCategory =
    OMIKUJI_CATEGORIES.find((c) => c.id === categoryId) ?? OMIKUJI_CATEGORIES[0];
  const throwMeta = throwResult ? formatThrowResultMeta(throwResult) : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="omikuji-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C1728]/82 p-2.5 sm:p-5"
      onClick={onClose}
    >
      {/* 浮世繪版畫四邊米色紙邊框 */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[94dvh] w-full max-w-2xl flex-col overflow-hidden border-[3px] border-[#1C1C1C] bg-[#F2E6CE] p-2 shadow-[8px_8px_0_#0A1322] sm:p-3"
      >
        <div className="washi-fiber relative flex min-h-0 flex-1 flex-col overflow-y-auto border-2 border-[#1C1C1C] bg-[#1F3A5F] text-[#F2E6CE]">
          {/* 版畫夜色背景：朱紅鳥居與石燈籠剪影（靜態平塗，不搶前景文字） */}
          <svg
            viewBox="0 0 640 160"
            preserveAspectRatio="xMidYMin slice"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-40 w-full opacity-42"
          >
            <defs>
              <linearGradient id="shrine-night-bokashi" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0E1B2E" />
                <stop offset="100%" stopColor="#1F3A5F" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect width="640" height="160" fill="url(#shrine-night-bokashi)" />
            {/* 朱紅鳥居剪影 */}
            <rect x="210" y="34" width="220" height="14" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="2" />
            <rect x="230" y="58" width="180" height="10" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="1.6" />
            <rect x="248" y="48" width="14" height="112" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="1.8" />
            <rect x="378" y="48" width="14" height="112" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="1.8" />
            {/* 兩側石燈籠 */}
            <g fill="#2A3E58" stroke="#1C1C1C" strokeWidth="1.5">
              <rect x="118" y="96" width="24" height="22" />
              <rect x="122" y="118" width="16" height="42" />
              <polygon points="108,96 152,96 130,78" />
              <rect x="498" y="96" width="24" height="22" />
              <rect x="502" y="118" width="16" height="42" />
              <polygon points="488,96 532,96 510,78" />
            </g>
            <rect x="124" y="101" width="12" height="12" fill="#D9A441" />
            <rect x="504" y="101" width="12" height="12" fill="#D9A441" />
          </svg>

          {/* 視窗頂列 */}
          <div className="relative z-10 flex items-center justify-between gap-3 border-b border-[#F2E6CE]/25 px-4 py-3.5 sm:px-6">
            <div>
              <h2
                id="omikuji-modal-title"
                className="font-brush text-2xl font-bold tracking-[0.18em] text-[#F2E6CE]"
              >
                百鬼新年籤
              </h2>
              <p className="font-sans text-[11px] tracking-wider text-[#D4CBB8]">
                除夜鳥居旁・妖怪神籤所
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setSoundEnabled((p) => !p)}
                aria-pressed={soundEnabled}
                aria-label={soundEnabled ? '關閉木籤與神鈴音效' : '開啟木籤與神鈴音效'}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 border-2 border-[#F2E6CE]/70 bg-[#152A47] px-2.5 font-sans text-xs font-medium text-[#F2E6CE] hover:bg-[#1E3A5F]"
              >
                {soundEnabled ? (
                  <Bell className="h-4 w-4 text-[#6FC7B8]" aria-hidden="true" />
                ) : (
                  <BellOff className="h-4 w-4 text-[#D4CBB8]" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{soundEnabled ? '音效：開' : '音效：關'}</span>
              </button>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="關閉求籤視窗"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border-2 border-[#F2E6CE] bg-[#152A47] text-[#F2E6CE] hover:bg-[#C73E3A]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 內容主區 */}
          <div className="relative z-10 flex-1 px-4 py-5 sm:px-6 sm:py-6">
            {/* ===== 步驟 1：選擇繪馬類別 ===== */}
            {step === 'category' && (
              <div className="anim-omikuji-fade space-y-5">
                <div className="flex items-center gap-4 border-2 border-[#1C1C1C] bg-[#F2E6CE] p-4 text-[#1C1C1C] shadow-[4px_4px_0_#0C1728]">
                  <FoxKeeperSvg mood="happy" />
                  <div>
                    <p className="font-sans text-xs font-bold tracking-wider text-[#C73E3A]">
                      狐狸籤守
                    </p>
                    <p className="mt-1 font-display text-sm leading-6 sm:text-base sm:leading-7">
                      「歡迎來到妖怪神籤所。先挑一枚想問的繪馬，再來搖籤筒吧。」
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {OMIKUJI_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleChooseCategory(cat.id)}
                      className="group flex min-h-[146px] cursor-pointer flex-col items-center justify-center gap-1.5 border-2 border-[#1C1C1C] bg-[#F2E6CE] px-3 py-4 text-[#1C1C1C] shadow-[4px_4px_0_#0C1728] transition-colors hover:bg-[#F8F0DF] focus-visible:outline-[#6FC7B8]"
                    >
                      <YokaiBadgeSvg id={cat.id} className="h-14 w-14 sm:h-16 sm:w-16" />
                      <span className="font-brush text-xl font-bold tracking-widest text-[#1C1C1C]">
                        {cat.label}
                      </span>
                      <span className="font-sans text-[11px] font-semibold text-[#C73E3A]">
                        代表：{cat.yokaiName}
                      </span>
                      <span className="font-sans text-[11px] text-[#433A33]">
                        {cat.emaHint}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* ===== 步驟 2：按住籤筒左右甩／幫我搖 ===== */}
            {step === 'shake' && (
              <div className="anim-omikuji-fade flex flex-col items-center gap-4 text-center">
                <p className="font-sans text-xs tracking-widest text-[#6FC7B8]">
                  求問類別：{chosenCategory.label}（{chosenCategory.yokaiName}）
                  {throwCount > 0 && ` · 本輪第 ${throwCount} 擲後重抽`}
                </p>

                <p className="max-w-md font-display text-sm text-[#F2E6CE] sm:text-base">
                  {stickPopped
                    ? '籤從口中跳出來了！接下來請擲筊確認是不是這支籤。'
                    : '按住下方木製籤筒付喪神左右甩動，鬼火聚滿就會跳出一支籤。'}
                </p>

                {/* 可按住拖曳左右甩動的籤筒區 */}
                <div
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  className="w-full max-w-xs cursor-grab touch-none select-none border-2 border-dashed border-[#6FC7B8]/70 bg-[#152A47]/80 py-3 active:cursor-grabbing"
                >
                  <CylinderYokaiSvg
                    progress={shakeProgress}
                    stickPopped={stickPopped}
                    offsetX={offsetX}
                  />
                </div>

                {/* 鬼火聚集進度條 */}
                <div className="w-full max-w-xs">
                  <div className="mb-1 flex items-center justify-between font-sans text-xs text-[#D4CBB8] tabular-nums">
                    <span>鬼火聚集</span>
                    <span>{shakeProgress}%</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden border-2 border-[#F2E6CE]/70 bg-[#0C1728]">
                    <div
                      className="h-full bg-[#6FC7B8] transition-[width] duration-150"
                      style={{ width: `${shakeProgress}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={isBusy || stickPopped}
                    onClick={handleAutoShake}
                    className="inline-flex min-h-[42px] cursor-pointer items-center justify-center border-2 border-[#1C1C1C] bg-[#C73E3A] px-5 py-2 font-sans text-sm font-semibold text-[#F2E6CE] shadow-[3px_3px_0_#0C1728] transition-colors hover:bg-[#9E2D2A] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    幫我搖
                  </button>

                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => {
                      clearTimer();
                      progressRef.current = 0;
                      setShakeProgress(0);
                      setStickPopped(false);
                      setOffsetX(0);
                      hasTriggeredPopRef.current = false;
                      setStep('category');
                    }}
                    className="inline-flex min-h-[42px] cursor-pointer items-center justify-center border-2 border-[#F2E6CE]/70 bg-[#152A47] px-4 py-2 font-sans text-sm text-[#F2E6CE] hover:bg-[#1E3A5F]"
                  >
                    重選類別
                  </button>
                </div>
              </div>
            )}

            {/* ===== 步驟 3：擲筊確認 ===== */}
            {step === 'throw' && (
              <div className="anim-omikuji-fade flex flex-col items-center gap-5 text-center">
                <div className="flex w-full items-center gap-4 border-2 border-[#1C1C1C] bg-[#F2E6CE] p-4 text-left text-[#1C1C1C] shadow-[4px_4px_0_#0C1728]">
                  <FoxKeeperSvg
                    mood={
                      throwResult === 'sheng'
                        ? 'happy'
                        : throwResult === 'xiao'
                          ? 'laugh'
                          : throwResult === 'yin'
                            ? 'dim'
                            : 'neutral'
                    }
                  />
                  <div>
                    <p className="font-sans text-xs font-bold tracking-wider text-[#C73E3A]">
                      狐狸籤守 · 第 {throwCount} / 3 擲
                    </p>
                    <p className="mt-1 font-display text-sm leading-6 sm:text-base">
                      {isThrowing
                        ? '「啪嗒、啪嗒——看這對朱紅筊杯怎麼落！」'
                        : throwMeta
                          ? throwMeta.foxLine
                          : '「這支籤正探頭呢。擲一對朱紅筊杯，確認是不是給你的吧。」'}
                    </p>
                  </div>
                </div>

                {/* 筊杯展示（平面 vs 凸面清晰分辨＋拋擲動畫） */}
                <div
                  className={`relative flex w-full flex-col items-center gap-3 overflow-hidden border-2 px-4 pt-20 pb-5 transition-colors duration-300 ${
                    throwResult === 'sheng'
                      ? 'border-[#6FC7B8] bg-[#152A47]'
                      : throwResult === 'yin'
                        ? 'border-[#F2E6CE]/25 bg-[#0F1E33]'
                        : 'border-[#F2E6CE]/40 bg-[#152A47]/90'
                  }`}
                >
                  {/* 聖筊擴散鬼火環 */}
                  {throwResult === 'sheng' && !isThrowing && (
                    <span
                      key={`ring-${throwAnimKey}`}
                      aria-hidden="true"
                      className="anim-jiaobei-ring pointer-events-none absolute top-1/2 left-1/2 h-36 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#6FC7B8]"
                    />
                  )}

                  <div className="relative z-10 flex items-end justify-center gap-6 sm:gap-10">
                    <div className="flex flex-col items-center">
                      <div
                        key={`left-${throwAnimKey}`}
                        className={isThrowing ? 'anim-jiaobei-left' : ''}
                      >
                        <JiaobeiBlockSvg
                          face={
                            isThrowing
                              ? flipTick % 2 === 0
                                ? 'flat'
                                : 'convex'
                              : throwResult === 'yin'
                                ? 'convex'
                                : 'flat'
                          }
                          label={
                            isThrowing
                              ? '擲筊中⋯'
                              : throwResult === 'yin'
                                ? '左筊：凸面'
                                : throwResult === 'xiao' || throwResult === 'sheng'
                                  ? '左筊：平面'
                                  : '左筊（平面示範）'
                          }
                        />
                      </div>
                      <span
                        key={`left-shadow-${throwAnimKey}`}
                        aria-hidden="true"
                        className={`mt-1 h-2 w-20 rounded-full bg-[#09121F] opacity-40 ${
                          isThrowing ? 'anim-jiaobei-shadow' : ''
                        }`}
                      />
                    </div>

                    <div className="flex flex-col items-center">
                      <div
                        key={`right-${throwAnimKey}`}
                        className={isThrowing ? 'anim-jiaobei-right' : ''}
                      >
                        <JiaobeiBlockSvg
                          face={
                            isThrowing
                              ? flipTick % 2 === 0
                                ? 'convex'
                                : 'flat'
                              : throwResult === 'xiao'
                                ? 'flat'
                                : 'convex'
                          }
                          label={
                            isThrowing
                              ? '擲筊中⋯'
                              : throwResult === 'xiao'
                                ? '右筊：平面'
                                : throwResult === 'yin' || throwResult === 'sheng'
                                  ? '右筊：凸面'
                                  : '右筊（凸面示範）'
                          }
                        />
                      </div>
                      <span
                        key={`right-shadow-${throwAnimKey}`}
                        aria-hidden="true"
                        className={`mt-1 h-2 w-20 rounded-full bg-[#09121F] opacity-40 ${
                          isThrowing ? 'anim-jiaobei-shadow' : ''
                        }`}
                      />
                    </div>
                  </div>

                  <div aria-live="polite" className="relative z-10 mt-1 min-h-[52px]">
                    {isThrowing ? (
                      <p className="font-brush text-xl font-bold tracking-[0.2em] text-[#F2E6CE]/85">
                        筊杯落地中⋯
                      </p>
                    ) : throwMeta ? (
                      <div className="anim-stamp-in">
                        <p
                          className={`font-brush text-2xl font-bold tracking-widest ${
                            throwResult === 'sheng'
                              ? 'text-[#6FC7B8]'
                              : throwResult === 'xiao'
                                ? 'text-[#D9A441]'
                                : 'text-[#F2E6CE]'
                          }`}
                        >
                          {throwMeta.name}
                        </p>
                        <p className="mt-1 font-sans text-xs text-[#D4CBB8]">
                          {throwMeta.detail}
                        </p>
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* 對應結果的按鈕 */}
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {throwResult === 'sheng' ? (
                    <button
                      type="button"
                      onClick={() => setStep('reveal')}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center border-2 border-[#1C1C1C] bg-[#C73E3A] px-6 py-2 font-sans text-sm font-bold text-[#F2E6CE] shadow-[3px_3px_0_#0C1728] hover:bg-[#9E2D2A]"
                    >
                      展開籤紙
                    </button>
                  ) : throwResult === 'yin' ? (
                    <button
                      type="button"
                      onClick={handleRedraw}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center border-2 border-[#1C1C1C] bg-[#6FC7B8] px-6 py-2 font-sans text-sm font-bold text-[#1C1C1C] shadow-[3px_3px_0_#0C1728] hover:bg-[#82d3c5]"
                    >
                      重新抽一支
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={handleThrowBlocks}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center border-2 border-[#1C1C1C] bg-[#C73E3A] px-6 py-2 font-sans text-sm font-bold text-[#F2E6CE] shadow-[3px_3px_0_#0C1728] hover:bg-[#9E2D2A] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isThrowing
                        ? '擲筊中⋯'
                        : throwResult === 'xiao'
                          ? '再擲一次'
                          : '擲筊確認'}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* ===== 步驟 4：直式和紙捲軸展開籤紙 ===== */}
            {step === 'reveal' && currentSlip && (
              <div className="anim-omikuji-unroll mx-auto max-w-md border-[3px] border-[#1C1C1C] bg-[#F2E6CE] p-1.5 text-[#1C1C1C] shadow-[6px_6px_0_#0C1728]">
                <div className="washi-fiber border-2 border-[#1C1C1C] bg-[#F8F0DF] px-4 py-5 sm:px-6">
                  {/* 籤號與朱紅吉凶印章 */}
                  <div className="flex items-center justify-between gap-3 border-b-2 border-[#1C1C1C]/30 pb-3">
                    <div>
                      <p className="font-sans text-xs font-semibold tracking-widest text-[#433A33]">
                        百鬼新年籤 · {chosenCategory.label}
                      </p>
                      <h3 className="font-brush text-2xl font-bold tracking-wider text-[#1C1C1C]">
                        {currentSlip.numberLabel}
                      </h3>
                    </div>

                    <span
                      className="anim-stamp-press inline-flex h-14 w-14 shrink-0 items-center justify-center border-2 border-[#1C1C1C] bg-[#C73E3A] font-brush text-xl font-bold text-[#F2E6CE]"
                      aria-label={`吉凶：${currentSlip.luck}`}
                    >
                      {currentSlip.luck}
                    </span>
                  </div>

                  {/* 守護妖怪小插圖與名稱 */}
                  <div className="mt-4 flex items-center gap-3 border-b border-dashed border-[#1C1C1C]/30 pb-4">
                    <YokaiBadgeSvg id={currentSlip.guardianId} className="h-14 w-14 shrink-0" />
                    <div>
                      <p className="font-sans text-[11px] font-semibold tracking-wider text-[#C73E3A]">
                        守護妖怪
                      </p>
                      <p className="font-display text-base font-bold text-[#1C1C1C]">
                        {currentSlip.guardianName}
                      </p>
                    </div>
                  </div>

                  {/* 直排四句七言籤詩 */}
                  <div
                    className="my-5 flex justify-center border-t border-b border-[#1C1C1C]/20 bg-[#F2E6CE]/65 py-5"
                    aria-label={`籤詩：${currentSlip.poem.join('，')}`}
                  >
                    <div className="flex flex-row-reverse gap-4 sm:gap-6">
                      {currentSlip.poem.map((line, i) => (
                        <p
                          key={i}
                          className="vertical-text font-display text-base font-bold tracking-[0.22em] text-[#1C1C1C] sm:text-lg"
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* 白話解釋、類別建議、本月小任務 */}
                  <div className="space-y-3 text-sm leading-6 text-[#1C1C1C]">
                    <div>
                      <p className="font-sans text-xs font-bold tracking-wider text-[#C73E3A]">
                        白話解釋
                      </p>
                      <p className="mt-1 font-display">{currentSlip.meaning}</p>
                    </div>

                    <div className="border-t border-dashed border-[#1C1C1C]/25 pt-3">
                      <p className="font-sans text-xs font-bold tracking-wider text-[#1F3A5F]">
                        {chosenCategory.label}建議
                      </p>
                      <p className="mt-1 font-display">
                        {currentSlip.advice[categoryId]}
                      </p>
                    </div>

                    <div className="border border-[#1C1C1C] bg-[#F2E6CE] px-3.5 py-2.5">
                      <p className="font-sans text-xs font-bold tracking-wider text-[#C73E3A]">
                        這個月的小任務
                      </p>
                      <p className="mt-1 font-display">{currentSlip.monthlyTask}</p>
                    </div>
                  </div>

                  {/* 操作按鈕 */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopyFortune}
                      className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap border-2 border-[#1C1C1C] bg-[#1F3A5F] px-3.5 py-2 font-sans text-xs font-semibold text-[#F2E6CE] hover:bg-[#152A47] sm:text-sm"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#6FC7B8]" aria-hidden="true" />
                          <span>已複製籤文</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>複製籤文</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleDrawAnother}
                      className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap border-2 border-[#1C1C1C] bg-[#C73E3A] px-3.5 py-2 font-sans text-xs font-semibold text-[#F2E6CE] hover:bg-[#9E2D2A] sm:text-sm"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>再抽一支</span>
                    </button>
                  </div>

                  {/* 註明僅供娛樂 */}
                  <p className="mt-4 text-center font-sans text-[11px] text-[#5F5147]">
                    僅供娛樂
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
