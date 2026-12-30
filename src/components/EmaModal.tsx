import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import {
  formatDurationParts,
  formatOffsetDateTime,
  getZoneMidnightUtcMs,
  getZoneState,
  getZoneStateMeta,
  type TimezoneNode,
} from '../data/timezones';

interface EmaModalProps {
  zone: TimezoneNode | null;
  displayUtcMs: number;
  targetYear: number;
  isWorldClockMode: boolean;
  onClose: () => void;
  onJumpToZoneMidnight: (zone: TimezoneNode) => void;
}

export function EmaModal({
  zone,
  displayUtcMs,
  targetYear,
  isWorldClockMode,
  onClose,
  onJumpToZoneMidnight,
}: EmaModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!zone) return;
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [zone, onClose]);

  if (!zone) return null;

  const state = getZoneState(zone.offsetMinutes, displayUtcMs, targetYear);
  const meta = getZoneStateMeta(state);
  const dt = formatOffsetDateTime(displayUtcMs, zone.offsetMinutes);
  const midnightMs = getZoneMidnightUtcMs(zone.offsetMinutes, targetYear);
  const diffMs = midnightMs - displayUtcMs;
  const duration = formatDurationParts(diffMs);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ema-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1C1C]/65 p-4"
      onClick={onClose}
    >
      {/* 傳統繪馬五角木牌外型 */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md pt-6"
      >
        {/* 上方朱紅結繩 */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-0 flex -translate-x-1/2 flex-col items-center"
        >
          <div className="h-5 w-16 rounded-t-full border-t-4 border-l-4 border-r-4 border-[#C73E3A]" />
          <div className="-mt-1 h-4 w-4 rounded-full border-2 border-[#1C1C1C] bg-[#F2E6CE]" />
        </div>

        {/* 繪馬主體（雙層粗墨線＋木紋和紙米色／夜色） */}
        <div className="relative border-[3px] border-[#1C1C1C] bg-[#F2E6CE] p-2 shadow-[6px_6px_0_#1C1C1C] dark:border-[#D9A441] dark:bg-[#17263D] dark:shadow-[6px_6px_0_#070E1A]">
          <div className="washi-fiber border-2 border-[#1C1C1C] bg-[#F8F0DF] p-5 dark:border-[#324A6E] dark:bg-[#1E314D] sm:p-6">
            <div className="flex items-start justify-between gap-4 border-b-2 border-[#1C1C1C]/20 pb-4 dark:border-[#F2E6CE]/20">
              <div>
                <p className="font-sans text-xs font-medium tracking-wider text-[#433A33] dark:text-[#A6B2C2]">
                  <span className="tabular-nums">{zone.offsetLabel}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{zone.kind === 'major' ? '大提燈整點時區' : '小鬼火特殊偏移時區'}</span>
                </p>
                <h2
                  id="ema-modal-title"
                  className="mt-1 font-brush text-3xl font-bold tracking-wider text-[#1C1C1C] dark:text-[#F2E6CE]"
                >
                  {zone.city}
                </h2>
                <p className="mt-0.5 text-sm text-[#433A33] dark:text-[#D4CBB8]">{zone.region}</p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="關閉繪馬視窗"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border-2 border-[#1C1C1C] bg-[#F2E6CE] text-[#1C1C1C] transition-colors hover:bg-[#1C1C1C] hover:text-[#F2E6CE] dark:border-[#D9A441] dark:bg-[#17263D] dark:text-[#F2E6CE] dark:hover:bg-[#D9A441] dark:hover:text-[#111D30]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* 狀態列（含圖形符號與文字，不只靠顏色） */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 border-2 border-[#1C1C1C] px-3 py-1 font-sans text-xs font-semibold dark:border-[#F2E6CE]/70 ${
                  isWorldClockMode
                    ? 'bg-[#E6D7BA] text-[#1C1C1C] dark:bg-[#17263D] dark:text-[#F2E6CE]'
                    : state === 'celebrated'
                      ? 'bg-[#C73E3A] text-[#F2E6CE]'
                      : state === 'countdown'
                        ? 'bg-[#6FC7B8] text-[#1C1C1C]'
                        : 'bg-[#1F3A5F] text-[#F2E6CE]'
                }`}
              >
                <span aria-hidden="true" className={state === 'celebrated' && !isWorldClockMode ? 'font-brush' : ''}>
                  {isWorldClockMode ? '時' : meta.symbol}
                </span>
                <span>{isWorldClockMode ? '世界時鐘' : meta.label}</span>
              </span>

              <span className="font-sans text-xs text-[#433A33] dark:text-[#A6B2C2]">
                驛站：{zone.stationName}
              </span>
            </div>

            {/* 當地日期時間 */}
            <div className="mt-5 border-2 border-[#1C1C1C] bg-[#F2E6CE] px-4 py-4 dark:border-[#D9A441] dark:bg-[#111D30]">
              <p className="text-xs tracking-wider text-[#433A33] dark:text-[#A6B2C2]">當地日期與時間</p>
              <p className="mt-1 font-sans text-3xl font-bold tracking-wider text-[#1C1C1C] tabular-nums dark:text-[#F2E6CE] sm:text-4xl">
                {dt.timeText}
              </p>
              <p className="mt-1 text-sm text-[#433A33] tabular-nums dark:text-[#D4CBB8]">{dt.dateText}</p>
            </div>

            {/* 倒數或已跨年經過 */}
            <div className="mt-4 flex items-center justify-between border-t border-b border-[#1C1C1C]/25 py-3 dark:border-[#F2E6CE]/20">
              <span className="text-sm text-[#433A33] dark:text-[#D4CBB8]">
                {diffMs > 0
                  ? `距離 ${targetYear} 年跨年`
                  : `已邁入 ${targetYear} 年`}
              </span>
              <span className="font-sans text-base font-semibold text-[#1C1C1C] tabular-nums dark:text-[#F6C478]">
                {diffMs > 0 ? `尚餘 ${duration.compact}` : `已過 ${duration.compact}`}
              </span>
            </div>

            {/* 操作按鈕 */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onJumpToZoneMidnight(zone)}
                className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center border-2 border-[#1C1C1C] bg-[#C73E3A] px-4 py-2 font-sans text-sm font-semibold text-[#F2E6CE] transition-colors hover:bg-[#9E2D2A] dark:border-[#F2E6CE]/70 dark:bg-[#E06A4B] dark:text-[#111D30] dark:hover:bg-[#ee8265]"
              >
                跳至此時區跨年時刻
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[42px] cursor-pointer items-center justify-center border-2 border-[#1C1C1C] bg-[#F2E6CE] px-4 py-2 font-sans text-sm font-medium text-[#1C1C1C] transition-colors hover:bg-[#E6D7BA] dark:border-[#D9A441] dark:bg-[#17263D] dark:text-[#F2E6CE] dark:hover:bg-[#111D30]"
              >
                返回地圖
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
