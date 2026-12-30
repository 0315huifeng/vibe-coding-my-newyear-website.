import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, FlaskConical, Gift, Lock, X } from 'lucide-react';
import {
  ADVENT_GIFTS,
  getEffectiveCalendarDate,
  getGiftAvailability,
  loadOpenedGifts,
  saveOpenedGifts,
  type AdventGift,
  type EffectiveDateInfo,
} from '../data/adventGifts';
import {
  JoyaBellGiftGame,
  PlaceholderGiftView,
  SnowGiftView,
  TangyuanGiftGame,
} from './AdventGiftGames';

interface CountdownAdventSectionProps {
  reducedMotion: boolean;
  snowEnabled: boolean;
  onToggleSnow: (next: boolean) => void;
  onGoHome: () => void;
}

const CONFETTI_PIECES = [
  { cx: '-52px', cy: '-66px', cr: '-140deg', color: '#C73E3A', w: 9, h: 6 },
  { cx: '-28px', cy: '-82px', cr: '190deg', color: '#D9A441', w: 8, h: 8 },
  { cx: '0px', cy: '-88px', cr: '-210deg', color: '#6FC7B8', w: 10, h: 5 },
  { cx: '32px', cy: '-78px', cr: '160deg', color: '#F2E6CE', w: 8, h: 7 },
  { cx: '54px', cy: '-62px', cr: '-170deg', color: '#C73E3A', w: 7, h: 9 },
  { cx: '-40px', cy: '-42px', cr: '120deg', color: '#6FC7B8', w: 7, h: 6 },
  { cx: '42px', cy: '-38px', cr: '-130deg', color: '#D9A441', w: 9, h: 5 },
  { cx: '-14px', cy: '-58px', cr: '240deg', color: '#F2E6CE', w: 6, h: 6 },
  { cx: '18px', cy: '-64px', cr: '-95deg', color: '#1F3A5F', w: 8, h: 6 },
];

/** 立體木版畫風禮盒 SVG（含獨立可飛起盒蓋與彩帶） */
function GiftBox3D({
  gift,
  locked,
  opened,
  opening,
  isToday,
  featured,
}: {
  gift: AdventGift;
  locked: boolean;
  opened: boolean;
  opening: boolean;
  isToday: boolean;
  featured: boolean;
}) {
  const stroke = isToday ? '#1C1C1C' : '#1C1C1C';
  return (
    <div className={`relative mx-auto ${featured ? 'h-28 w-36' : 'h-24 w-28'}`}>
      {/* 開盒彩帶噴射 */}
      {opening && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-7 left-1/2 z-20 -translate-x-1/2"
        >
          {CONFETTI_PIECES.map((piece, idx) => (
            <span
              key={idx}
              className="anim-gift-confetti absolute block border border-[#1C1C1C]"
              style={
                {
                  width: piece.w,
                  height: piece.h,
                  backgroundColor: piece.color,
                  '--cx': piece.cx,
                  '--cy': piece.cy,
                  '--cr': piece.cr,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      <svg
        viewBox="0 0 120 108"
        className="block h-full w-full overflow-visible"
        aria-hidden="true"
      >
        {/* 地面投影 */}
        <polygon points="18,94 60,104 102,94 60,84" fill="#1C1C1C" opacity="0.22" />

        {/* 盒身正面 */}
        <polygon
          points="20,44 60,56 60,96 20,82"
          fill={locked ? '#6E7B8B' : gift.boxColor}
          stroke={stroke}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* 盒身側面（暗面營造立體感） */}
        <polygon
          points="60,56 100,44 100,82 60,96"
          fill={locked ? '#505B69' : '#13243A'}
          opacity={locked ? 1 : 0.92}
          stroke={stroke}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <polygon
          points="60,56 100,44 100,82 60,96"
          fill={locked ? '#505B69' : gift.boxColor}
          opacity={locked ? 0 : 0.56}
          stroke={stroke}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* 盒身垂直緞帶 */}
        <polygon
          points="36,48.8 44,51.2 44,90.4 36,87.6"
          fill={locked ? '#A9B0B8' : gift.ribbonColor}
          stroke={stroke}
          strokeWidth="1.6"
        />
        <polygon
          points="76,51.2 84,48.8 84,87.6 76,90.4"
          fill={locked ? '#929AA3' : gift.ribbonColor}
          stroke={stroke}
          strokeWidth="1.6"
        />

        {/* 盒內深色開口（拆開中／已拆開時微露） */}
        {(opening || opened) && (
          <polygon
            points="22,42 60,30 98,42 60,54"
            fill="#14181F"
            stroke={stroke}
            strokeWidth="1.8"
          />
        )}

        {/* 獨立盒蓋（開盒時整組飛起；已拆開則斜倚一旁） */}
        <g
          className={opening ? 'anim-gift-lid-pop' : undefined}
          transform={opened && !opening ? 'translate(10, -14) rotate(12 60 36)' : undefined}
        >
          {/* 頂蓋菱形 */}
          <polygon
            points="14,34 60,20 106,34 60,48"
            fill={locked ? '#83909F' : gift.boxColor}
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* 頂蓋前緣 */}
          <polygon
            points="14,34 60,48 60,57 14,43"
            fill={locked ? '#6A7786' : gift.boxColor}
            stroke={stroke}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* 頂蓋側緣 */}
          <polygon
            points="60,48 106,34 106,43 60,57"
            fill={locked ? '#4D5866' : '#122238'}
            stroke={stroke}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* 頂蓋十字緞帶 */}
          <polygon
            points="31,28.8 39,26.4 89,41.6 81,44"
            fill={locked ? '#B8BFC7' : gift.ribbonColor}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <polygon
            points="81,26.4 89,28.8 39,44 31,41.6"
            fill={locked ? '#B8BFC7' : gift.ribbonColor}
            stroke={stroke}
            strokeWidth="1.5"
          />
          {/* 蝴蝶結 */}
          <path
            d="M60 30 C48 14, 34 16, 40 28 C44 32, 54 32, 60 30 Z"
            fill={locked ? '#A8B0B8' : gift.ribbonColor}
            stroke={stroke}
            strokeWidth="2"
          />
          <path
            d="M60 30 C72 14, 86 16, 80 28 C76 32, 66 32, 60 30 Z"
            fill={locked ? '#A8B0B8' : gift.ribbonColor}
            stroke={stroke}
            strokeWidth="2"
          />
          <circle
            cx="60"
            cy="30"
            r="5"
            fill={locked ? '#8E97A0' : '#F8F0DF'}
            stroke={stroke}
            strokeWidth="1.8"
          />
        </g>

        {/* 朱紅／墨色印章字（正面中央） */}
        <g transform="translate(60, 74)">
          <rect
            x="-10"
            y="-10"
            width="20"
            height="20"
            rx="2"
            fill={opened ? '#6FC7B8' : locked ? '#3A434E' : '#F8F0DF'}
            stroke={stroke}
            strokeWidth="1.6"
          />
          <text
            x="0"
            y="5"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill={opened ? '#1C1C1C' : locked ? '#D4CBB8' : '#C73E3A'}
            className="font-brush"
          >
            {gift.sealKanji}
          </text>
        </g>
      </svg>
    </div>
  );
}

export function CountdownAdventSection({
  reducedMotion,
  snowEnabled,
  onToggleSnow,
  onGoHome,
}: CountdownAdventSectionProps) {
  const [dateInfo, setDateInfo] = useState<EffectiveDateInfo>(() =>
    getEffectiveCalendarDate(typeof window !== 'undefined' ? window.location.search : ''),
  );
  // 正式模式讀寫 localStorage；測試模式僅保存在記憶體，不汙染正式紀錄
  const [openedReal, setOpenedReal] = useState<string[]>(() => loadOpenedGifts());
  const [openedTest, setOpenedTest] = useState<string[]>([]);
  const [shakingId, setShakingId] = useState<string | null>(null);
  const [openingId, setOpeningId] = useState<string | null>(null);
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const [activeGift, setActiveGift] = useState<AdventGift | null>(null);

  const shakeTimerRef = useRef<number | null>(null);
  const openTimerRef = useRef<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const modalCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  const openedList = dateInfo.isTestMode ? openedTest : openedReal;
  const openedSet = useMemo(() => new Set(openedList), [openedList]);

  useEffect(() => {
    return () => {
      if (shakeTimerRef.current !== null) window.clearTimeout(shakeTimerRef.current);
      if (openTimerRef.current !== null) window.clearTimeout(openTimerRef.current);
    };
  }, []);

  // 彈窗開啟時聚焦關閉鈕並監聽 Esc
  useEffect(() => {
    if (!activeGift) return;
    modalCloseBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setActiveGift(null);
        window.setTimeout(() => lastTriggerRef.current?.focus(), 20);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeGift]);

  const markGiftOpened = (giftId: string) => {
    if (dateInfo.isTestMode) {
      setOpenedTest((prev) => (prev.includes(giftId) ? prev : [...prev, giftId]));
      return;
    }
    setOpenedReal((prev) => {
      if (prev.includes(giftId)) return prev;
      const next = [...prev, giftId];
      saveOpenedGifts(next);
      return next;
    });
  };

  const handleSelectGift = (gift: AdventGift, buttonEl: HTMLButtonElement | null) => {
    const availability = getGiftAvailability(gift, dateInfo);
    if (availability === 'locked') {
      setLockedNotice(`${gift.month} 月 ${gift.day} 日才能拆這份禮物喔！`);
      if (!reducedMotion) {
        if (shakeTimerRef.current !== null) window.clearTimeout(shakeTimerRef.current);
        setShakingId(null);
        // 強制重觸發搖晃動畫
        window.requestAnimationFrame(() => {
          setShakingId(gift.id);
          shakeTimerRef.current = window.setTimeout(() => setShakingId(null), 500);
        });
      }
      return;
    }

    setLockedNotice(null);
    lastTriggerRef.current = buttonEl;
    const alreadyOpened = openedSet.has(gift.id);

    // 拆開 12/21 時自動開啟首頁飄雪（仍可手動關閉）
    if (gift.kind === 'snow' && !alreadyOpened) {
      onToggleSnow(true);
    }

    if (alreadyOpened || reducedMotion) {
      markGiftOpened(gift.id);
      setActiveGift(gift);
      return;
    }

    // 未拆過且允許動態：播放盒蓋飛起＋彩帶噴射，再彈出禮物視窗
    if (openTimerRef.current !== null) window.clearTimeout(openTimerRef.current);
    setOpeningId(gift.id);
    openTimerRef.current = window.setTimeout(() => {
      setOpeningId(null);
      markGiftOpened(gift.id);
      setActiveGift(gift);
    }, 680);
  };

  const handleSwitchTestDay = (dayParam: string | null) => {
    const url = new URL(window.location.href);
    if (dayParam) {
      url.searchParams.set('day', dayParam);
    } else {
      url.searchParams.delete('day');
    }
    window.history.replaceState({}, '', url.toString());
    setDateInfo(getEffectiveCalendarDate(url.search));
    setOpenedTest([]);
    setLockedNotice(null);
    setOpeningId(null);
    setActiveGift(null);
  };

  const closeModal = () => {
    setActiveGift(null);
    window.setTimeout(() => lastTriggerRef.current?.focus(), 20);
  };

  return (
    <div
      id="advent"
      aria-label="跨年倒數日曆"
      className="mt-2 overflow-hidden border-[3px] border-[#1C1C1C] bg-[#F8F0DF] p-4 shadow-[5px_5px_0_#1C1C1C] transition-colors duration-300 dark:border-[#D9A441] dark:bg-[#17263D] dark:shadow-[5px_5px_0_#070E1A] sm:p-6"
    >
      {/* 標題與已拆數量 */}
      <div className="flex flex-col gap-3 border-b-2 border-[#1C1C1C]/25 pb-4 dark:border-[#D9A441]/35 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center border border-[#1C1C1C] bg-[#C73E3A] px-2 py-0.5 font-sans text-[11px] font-bold tracking-wider text-[#F2E6CE] dark:border-[#D9A441]">
              除夜｜跨年活動
            </span>
            <h2 className="font-brush text-2xl font-bold tracking-[0.16em] text-[#1C1C1C] dark:text-[#F2E6CE] sm:text-3xl">
              跨年倒數日曆
            </h2>
          </div>
          <p className="mt-1.5 font-display text-sm leading-6 text-[#433A33] dark:text-[#D4CBB8]">
            12 月 21 日至 12 月 31 日，每天拆一份妖怪小禮；錯過的日期也能補拆，1 月 1 日以後全部開放。
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-1 sm:items-end">
          <p
            aria-live="polite"
            className="inline-flex items-center gap-1.5 border-2 border-[#1C1C1C] bg-[#F2E6CE] px-3 py-1 font-sans text-xs font-bold text-[#1C1C1C] tabular-nums shadow-[2px_2px_0_#1C1C1C] dark:border-[#D9A441] dark:bg-[#111D30] dark:text-[#F2E6CE]"
          >
            <Gift className="h-3.5 w-3.5 text-[#C73E3A] dark:text-[#F6C478]" aria-hidden="true" />
            <span>
              已拆開 {openedList.length} / {ADVENT_GIFTS.length} 份
            </span>
          </p>
          <p className="font-sans text-[11px] text-[#5F5147] dark:text-[#A6B2C2]">
            {dateInfo.isTestMode
              ? `目前測試日期：${dateInfo.displayLabel}`
              : `裝置日期：${dateInfo.displayLabel}`}
          </p>
        </div>
      </div>

      {/* 測試模式明顯提示列 */}
      {dateInfo.isTestMode && (
        <div
          role="status"
          className="mt-4 flex flex-col gap-2.5 border-2 border-[#C73E3A] bg-[#FCEAE6] px-4 py-3 text-[#1C1C1C] dark:border-[#F6C478] dark:bg-[#2F1D24] dark:text-[#F8F0DF] sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-2">
            <FlaskConical
              className="mt-0.5 h-4 w-4 shrink-0 text-[#C73E3A] dark:text-[#F6C478]"
              aria-hidden="true"
            />
            <p className="font-sans text-xs font-semibold leading-5">
              測試模式啟用中：假設今天是{' '}
              <span className="font-bold text-[#C73E3A] dark:text-[#F6C478]">
                {dateInfo.displayLabel}
              </span>
              ，此模式下不會記錄拆過的禮物至瀏覽器。
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: '12/21', param: '1221' },
              { label: '12/22', param: '1222' },
              { label: '12/31', param: '1231' },
              { label: '1/1', param: '0101' },
            ].map((item) => (
              <button
                key={item.param}
                type="button"
                onClick={() => handleSwitchTestDay(item.param)}
                className="cursor-pointer border border-[#1C1C1C] bg-[#F8F0DF] px-2 py-0.5 font-sans text-[11px] font-bold text-[#1C1C1C] hover:bg-[#E6D7BA]"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleSwitchTestDay(null)}
              className="cursor-pointer border border-[#1C1C1C] bg-[#C73E3A] px-2 py-0.5 font-sans text-[11px] font-bold text-[#F2E6CE] hover:bg-[#9E2D2A]"
            >
              結束測試
            </button>
          </div>
        </div>
      )}

      {/* 點到未解鎖日期的即時提示 */}
      {lockedNotice && (
        <p
          role="alert"
          aria-live="polite"
          className="mt-4 flex items-center gap-2 border-l-4 border-[#1F3A5F] bg-[#F2E6CE] px-3 py-2 font-sans text-xs font-semibold text-[#1C1C1C] dark:border-[#6FC7B8] dark:bg-[#111D30] dark:text-[#F2E6CE]"
        >
          <Lock className="h-3.5 w-3.5 shrink-0 text-[#C73E3A] dark:text-[#F6C478]" aria-hidden="true" />
          <span>{lockedNotice}</span>
        </p>
      )}

      {/* 禮盒格狀排列：手機嚴格 2 欄零橫向溢出；桌機 4 欄，12/31 橫跨 2 欄成為壓軸滿版三排 */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {ADVENT_GIFTS.map((gift) => {
          const availability = getGiftAvailability(gift, dateInfo);
          const isLocked = availability === 'locked';
          const isToday = availability === 'today';
          const isMissed = availability === 'missed';
          const isOpened = openedSet.has(gift.id);
          const isShaking = shakingId === gift.id;
          const isOpening = openingId === gift.id;
          const isFeatured = gift.id === '1231';

          const statusText = isOpened
            ? '已拆開'
            : isLocked
              ? `${gift.month}/${gift.day} 開放`
              : isToday
                ? '今日可拆'
                : isMissed
                  ? '可補拆'
                  : '已全部開放';

          return (
            <button
              key={gift.id}
              type="button"
              onClick={(e) => handleSelectGift(gift, e.currentTarget)}
              aria-label={`${gift.month} 月 ${gift.day} 日禮盒，${
                isLocked ? `尚未開放，${gift.month} 月 ${gift.day} 日才能拆` : `${gift.title}，${statusText}`
              }`}
              className={`group relative flex min-w-0 cursor-pointer flex-col items-center justify-between border-[3px] px-2.5 pt-3 pb-3 text-center transition-colors focus-visible:outline-[#6FC7B8] ${
                isFeatured ? 'col-span-2' : ''
              } ${isShaking ? 'anim-gift-shake' : ''} ${
                isToday && !isOpened && !reducedMotion ? 'anim-gift-today' : ''
              } ${
                isToday && !isOpened
                  ? 'border-[#C73E3A] bg-[#FCEAE2] shadow-[5px_5px_0_#C73E3A] ring-2 ring-[#D9A441] dark:border-[#F6C478] dark:bg-[#2B2027] dark:shadow-[5px_5px_0_#C73E3A]'
                  : isOpened
                    ? 'border-[#1C1C1C] bg-[#EAE0C8] shadow-[3px_3px_0_#1C1C1C] dark:border-[#6FC7B8] dark:bg-[#14253B] dark:shadow-[3px_3px_0_#070E1A]'
                    : isLocked
                      ? 'border-[#1C1C1C]/65 bg-[#E2D9C8] shadow-[3px_3px_0_#1C1C1C]/50 dark:border-[#3A4D6B] dark:bg-[#152033] dark:shadow-[3px_3px_0_#070E1A]'
                      : 'border-[#1C1C1C] bg-[#F2E6CE] shadow-[4px_4px_0_#1C1C1C] hover:bg-[#FAF3E3] dark:border-[#D9A441] dark:bg-[#1E314D] dark:shadow-[4px_4px_0_#070E1A] dark:hover:bg-[#253D61]'
              }`}
            >
              {/* 頂端狀態與日期列 */}
              <div className="mb-1 flex w-full items-center justify-between gap-1">
                <span className="font-sans text-xs font-bold tracking-wider text-[#1C1C1C] tabular-nums dark:text-[#F2E6CE]">
                  {gift.dateLabel}
                </span>

                <span
                  className={`inline-flex shrink-0 items-center gap-0.5 border border-[#1C1C1C] px-1.5 py-0.5 font-sans text-[10px] font-bold leading-none ${
                    isOpened
                      ? 'bg-[#6FC7B8] text-[#1C1C1C]'
                      : isToday
                        ? 'bg-[#C73E3A] text-[#F2E6CE]'
                        : isLocked
                          ? 'bg-[#5A6572] text-[#F2E6CE]'
                          : 'bg-[#D9A441] text-[#1C1C1C]'
                  }`}
                >
                  {isOpened ? (
                    <Check className="h-2.5 w-2.5" aria-hidden="true" />
                  ) : isLocked ? (
                    <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                  ) : null}
                  <span>{statusText}</span>
                </span>
              </div>

              {/* 3D 立體禮盒 */}
              <GiftBox3D
                gift={gift}
                locked={isLocked}
                opened={isOpened}
                opening={isOpening}
                isToday={isToday && !isOpened}
                featured={isFeatured}
              />

              {/* 底部名稱 */}
              <div className="mt-1.5 w-full min-w-0">
                <p className="truncate font-display text-sm font-bold text-[#1C1C1C] dark:text-[#F2E6CE]">
                  {isLocked ? '尚未開放' : isOpened ? gift.title : gift.kind === 'placeholder' ? '等待揭曉' : '點此拆禮物'}
                </p>
                {isFeatured && !isLocked && (
                  <p className="mt-0.5 font-sans text-[11px] font-medium text-[#5F5147] dark:text-[#D4CBB8]">
                    壓軸大禮 · {gift.subtitle}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* 禮物介紹與互動彈窗 */}
      {activeGift && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="advent-gift-modal-title"
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0B1524]/75 p-4 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="washi-fiber relative my-auto max-h-[90vh] w-full max-w-xl overflow-y-auto border-[3px] border-[#1C1C1C] bg-[#F8F0DF] p-5 text-[#1C1C1C] shadow-[6px_6px_0_#1C1C1C] dark:border-[#D9A441] dark:bg-[#17263D] dark:text-[#F2E6CE] dark:shadow-[6px_6px_0_#070E1A] sm:p-6"
          >
            {/* 彈窗頂列 */}
            <div className="mb-4 flex items-start justify-between gap-3 border-b-2 border-[#1C1C1C]/20 pb-3 dark:border-[#D9A441]/35">
              <div>
                <p className="font-sans text-xs font-bold tracking-wider text-[#C73E3A] dark:text-[#F6C478]">
                  {activeGift.month} 月 {activeGift.day} 日 · {activeGift.subtitle}
                </p>
                <h3
                  id="advent-gift-modal-title"
                  className="mt-0.5 font-brush text-2xl font-bold tracking-[0.14em] text-[#1C1C1C] dark:text-[#F2E6CE] sm:text-3xl"
                >
                  {activeGift.title}
                </h3>
              </div>

              <button
                ref={modalCloseBtnRef}
                type="button"
                onClick={closeModal}
                aria-label="關閉禮物視窗"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border-2 border-[#1C1C1C] bg-[#F2E6CE] text-[#1C1C1C] transition-colors hover:bg-[#C73E3A] hover:text-[#F2E6CE] dark:border-[#D9A441] dark:bg-[#1E314D] dark:text-[#F2E6CE] dark:hover:bg-[#C73E3A]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* 禮物內容與互動 */}
            {activeGift.kind === 'snow' && (
              <SnowGiftView
                snowEnabled={snowEnabled}
                onToggleSnow={onToggleSnow}
                onGoHome={() => {
                  closeModal();
                  onGoHome();
                }}
              />
            )}
            {activeGift.kind === 'tangyuan' && (
              <TangyuanGiftGame reducedMotion={reducedMotion} />
            )}
            {activeGift.kind === 'bell' && (
              <JoyaBellGiftGame reducedMotion={reducedMotion} />
            )}
            {activeGift.kind === 'placeholder' && (
              <PlaceholderGiftView
                dateLabel={`${activeGift.month} 月 ${activeGift.day} 日`}
                description={activeGift.description}
              />
            )}

            <div className="mt-5 flex items-center justify-between border-t border-dashed border-[#1C1C1C]/30 pt-3 font-sans text-[11px] text-[#5F5147] dark:border-[#D9A441]/35 dark:text-[#A6B2C2]">
              <span>
                {dateInfo.isTestMode
                  ? '測試模式：此開啟不會記錄至 localStorage'
                  : '已收入你的跨年收藏（可隨時重看）'}
              </span>
              <span>按 Esc 或 ✕ 關閉</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
