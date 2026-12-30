import { Pause, Play, RotateCcw } from 'lucide-react';
import {
  MAJOR_TIMEZONES,
  formatOffsetDateTime,
  formatOffsetMinutesLabel,
  getNewYearWindow,
  getZoneMidnightUtcMs,
  getZoneState,
} from '../data/timezones';

interface TokaidoTimelineProps {
  displayUtcMs: number;
  targetYear: number;
  userOffsetMinutes: number;
  isPreviewMode: boolean;
  isPlaying: boolean;
  onScrub: (utcMs: number) => void;
  onTogglePlay: () => void;
  onResetToNow: () => void;
}

const FEATURED_STATIONS = new Set([840, 540, 480, 300, 0, -300, -480, -720]);

export function TokaidoTimeline({
  displayUtcMs,
  targetYear,
  userOffsetMinutes,
  isPreviewMode,
  isPlaying,
  onScrub,
  onTogglePlay,
  onResetToNow,
}: TokaidoTimelineProps) {
  const { startMs, endMs } = getNewYearWindow(targetYear);
  const clampedValue = Math.max(startMs, Math.min(endMs, displayUtcMs));

  const previewLocal = formatOffsetDateTime(clampedValue, userOffsetMinutes);
  const previewUtc = formatOffsetDateTime(clampedValue, 0);

  return (
    <section
      aria-label="東海道驛站跨年時間軸"
      className="border-[3px] border-[#1C1C1C] bg-[#F2E6CE] p-1.5 transition-colors duration-300 dark:border-[#D9A441] dark:bg-[#17263D] sm:p-2"
    >
      <div className="washi-fiber border-2 border-[#1C1C1C] bg-[#F8F0DF] px-4 py-4 dark:border-[#324A6E] dark:bg-[#1E314D] sm:px-6 sm:py-5">
        {/* 上排：時間軸標題、預覽時刻與操作按鈕 */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-brush text-xl font-bold tracking-wider text-[#1C1C1C] dark:text-[#F2E6CE] sm:text-2xl">
              東海道越年驛站圖
            </h2>
            <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-sans text-xs text-[#433A33] tabular-nums dark:text-[#A6B2C2]">
              <span>{isPreviewMode ? '預覽時刻' : '目前時刻'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#1C1C1C] dark:text-[#F2E6CE]">
                {formatOffsetMinutesLabel(userOffsetMinutes)} {previewLocal.fullText}
              </span>
              <span aria-hidden="true">·</span>
              <span>UTC {previewUtc.timeText}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onTogglePlay}
              className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap border-2 border-[#1C1C1C] px-4 py-1.5 font-sans text-sm font-semibold transition-colors dark:border-[#F2E6CE]/70 ${
                isPlaying
                  ? 'bg-[#1F3A5F] text-[#F2E6CE] hover:bg-[#152A47] dark:bg-[#6FC7B8] dark:text-[#111D30] dark:hover:bg-[#82d3c5]'
                  : 'bg-[#C73E3A] text-[#F2E6CE] hover:bg-[#9E2D2A] dark:bg-[#E06A4B] dark:text-[#111D30] dark:hover:bg-[#ee8265]'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>暫停巡禮</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>播放巡禮</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onResetToNow}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap border-2 border-[#1C1C1C] bg-[#F2E6CE] px-4 py-1.5 font-sans text-sm font-medium text-[#1C1C1C] transition-colors hover:bg-[#E6D7BA] dark:border-[#D9A441] dark:bg-[#17263D] dark:text-[#F2E6CE] dark:hover:bg-[#111D30]"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>回到現在</span>
            </button>
          </div>
        </div>

        {/* 中排：可鍵盤拖曳的時間軸滑桿 */}
        <div className="mt-4">
          <label htmlFor="tokaido-range" className="sr-only">
            拖曳預覽 {targetYear} 年全球跨年時刻（從 UTC+14 到 UTC−12）
          </label>
          <input
            id="tokaido-range"
            type="range"
            min={startMs}
            max={endMs}
            step={60_000}
            value={clampedValue}
            onChange={(e) => onScrub(Number(e.target.value))}
            aria-valuetext={`${previewLocal.fullText}（${formatOffsetMinutesLabel(userOffsetMinutes)}）`}
            className="tokaido-slider"
          />

          {/* 27 個驛站刻度（可點擊與鍵盤聚焦直接跳至該時區跨年） */}
          <div
            className="mt-2 hidden items-start justify-between gap-1 border-t border-[#1C1C1C]/25 pt-2 dark:border-[#F2E6CE]/20 sm:flex"
            aria-label="快速跳至各整點時區驛站"
          >
            {MAJOR_TIMEZONES.map((zone) => {
              const midnightMs = getZoneMidnightUtcMs(zone.offsetMinutes, targetYear);
              const state = isPreviewMode
                ? getZoneState(zone.offsetMinutes, displayUtcMs, targetYear)
                : 'waiting';
              const isFeatured = FEATURED_STATIONS.has(zone.offsetMinutes);

              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => onScrub(midnightMs)}
                  title={`跳至 ${zone.offsetLabel} ${zone.city} 跨年時刻`}
                  aria-label={`跳至 ${zone.offsetLabel} ${zone.city} 跨年`}
                  className="group flex min-w-0 flex-1 cursor-pointer flex-col items-center gap-1 py-1 text-center focus-visible:outline-2 focus-visible:outline-[#C73E3A]"
                >
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 border border-[#1C1C1C] transition-colors dark:border-[#F2E6CE]/80 ${
                      state === 'celebrated'
                        ? 'bg-[#C73E3A] dark:bg-[#E06A4B]'
                        : state === 'countdown'
                          ? 'bg-[#6FC7B8]'
                          : 'bg-[#F2E6CE] group-hover:bg-[#1F3A5F] dark:bg-[#17263D] dark:group-hover:bg-[#D9A441]'
                    }`}
                  />
                  {isFeatured ? (
                    <span className="whitespace-nowrap font-sans text-[11px] font-semibold text-[#1C1C1C] tabular-nums dark:text-[#F2E6CE]">
                      {zone.shortLabel}
                    </span>
                  ) : (
                    <span className="font-sans text-[10px] text-[#433A33]/0 transition-opacity group-hover:text-[#433A33] tabular-nums dark:group-hover:text-[#D4CBB8]">
                      {zone.shortLabel}
                    </span>
                  )}
                  {isFeatured && (
                    <span className="hidden whitespace-nowrap text-[10px] text-[#433A33] dark:text-[#A6B2C2] lg:inline">
                      {zone.city}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* 手機版精簡起終點標記 */}
          <div className="mt-1.5 flex items-center justify-between font-sans text-[11px] font-medium text-[#433A33] tabular-nums dark:text-[#A6B2C2] sm:hidden">
            <span>換日線 +14</span>
            <span>子午線 ±0</span>
            <span>終幕 −12</span>
          </div>
        </div>
      </div>
    </section>
  );
}
