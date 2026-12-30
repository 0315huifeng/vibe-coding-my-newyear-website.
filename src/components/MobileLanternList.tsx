import { useState } from 'react';
import {
  ALL_TIMEZONES,
  MAJOR_TIMEZONES,
  MINOR_TIMEZONES,
  formatOffsetDateTime,
  getZoneState,
  getZoneStateMeta,
  type TimezoneNode,
} from '../data/timezones';

interface MobileLanternListProps {
  displayUtcMs: number;
  targetYear: number;
  isWorldClockMode: boolean;
  selectedZoneId: string | null;
  onSelectZone: (zone: TimezoneNode) => void;
}

type FilterMode = 'all' | 'major' | 'minor';

export function MobileLanternList({
  displayUtcMs,
  targetYear,
  isWorldClockMode,
  selectedZoneId,
  onSelectZone,
}: MobileLanternListProps) {
  const [filter, setFilter] = useState<FilterMode>('all');

  const items =
    filter === 'major'
      ? MAJOR_TIMEZONES
      : filter === 'minor'
        ? MINOR_TIMEZONES
        : ALL_TIMEZONES;

  return (
    <section
      aria-label="時區提燈與鬼火清單"
      className="border-[3px] border-[#1C1C1C] bg-[#F2E6CE] p-1.5 transition-colors duration-300 dark:border-[#D9A441] dark:bg-[#17263D] lg:hidden"
    >
      <div className="washi-fiber border-2 border-[#1C1C1C] bg-[#F8F0DF] p-4 dark:border-[#324A6E] dark:bg-[#1E314D]">
        <div className="flex flex-col gap-3 border-b-2 border-[#1C1C1C]/20 pb-3 dark:border-[#F2E6CE]/20 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-brush text-xl font-bold tracking-wider text-[#1C1C1C] dark:text-[#F2E6CE]">
              提燈名簿
            </h2>
            <p className="text-xs text-[#433A33] dark:text-[#A6B2C2]">
              點選任一列展開繪馬查看當地時間與倒數
            </p>
          </div>

          <div
            role="group"
            aria-label="篩選時區類型"
            className="inline-flex border-2 border-[#1C1C1C] bg-[#F2E6CE] dark:border-[#D9A441] dark:bg-[#17263D]"
          >
            {[
              { id: 'all' as const, label: '全部' },
              { id: 'major' as const, label: '大提燈 27' },
              { id: 'minor' as const, label: '小鬼火 11' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  aria-pressed={active}
                  className={`min-h-[38px] cursor-pointer whitespace-nowrap px-3 font-sans text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#1C1C1C] text-[#F2E6CE] dark:bg-[#D9A441] dark:text-[#111D30]'
                      : 'text-[#1C1C1C] hover:bg-[#E6D7BA] dark:text-[#F2E6CE] dark:hover:bg-[#111D30]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="mt-2 divide-y divide-[#1C1C1C]/20 dark:divide-[#F2E6CE]/15">
          {items.map((zone) => {
            const state = getZoneState(zone.offsetMinutes, displayUtcMs, targetYear);
            const meta = getZoneStateMeta(state);
            const dt = formatOffsetDateTime(displayUtcMs, zone.offsetMinutes);
            const isSelected = selectedZoneId === zone.id;
            const isCelebrated = !isWorldClockMode && state === 'celebrated';
            const isCountdown = !isWorldClockMode && state === 'countdown';

            return (
              <li key={zone.id}>
                <button
                  type="button"
                  onClick={() => onSelectZone(zone)}
                  className={`flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-3 px-2 py-2.5 text-left transition-colors ${
                    isSelected
                      ? 'bg-[#E6D7BA] dark:bg-[#111D30]'
                      : 'hover:bg-[#F2E6CE] dark:hover:bg-[#17263D]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {/* 簡易提燈／鬼火圖形（含文字辨識，不只靠顏色） */}
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center border-2 border-[#1C1C1C] text-xs font-bold dark:border-[#D9A441] ${
                        zone.kind === 'minor'
                          ? isCelebrated
                            ? 'rounded-full bg-[#D9A441] text-[#1C1C1C]'
                            : 'rounded-full bg-[#6FC7B8] text-[#1C1C1C]'
                          : isCelebrated
                            ? 'rounded-[10px] bg-[#C73E3A] font-brush text-sm text-[#F2E6CE]'
                            : isCountdown
                              ? 'rounded-[10px] bg-[#D9A441] text-[#1C1C1C]'
                              : 'rounded-[10px] bg-[#1F3A5F] text-[#F2E6CE]'
                      }`}
                    >
                      {zone.kind === 'minor'
                        ? '火'
                        : isCelebrated
                          ? '春'
                          : isCountdown
                            ? '▲'
                            : '●'}
                    </span>

                    <div className="min-w-0">
                      <p className="truncate font-display text-base font-semibold text-[#1C1C1C] dark:text-[#F2E6CE]">
                        {zone.city}
                      </p>
                      <p className="truncate font-sans text-xs text-[#433A33] tabular-nums dark:text-[#A6B2C2]">
                        <span>{zone.offsetLabel}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{isWorldClockMode ? '世界時鐘' : meta.label}</span>
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right font-sans tabular-nums">
                    <p className="text-sm font-bold text-[#1C1C1C] dark:text-[#F2E6CE]">{dt.timeText}</p>
                    <p className="text-[11px] text-[#433A33] dark:text-[#A6B2C2]">{dt.dateText}</p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
