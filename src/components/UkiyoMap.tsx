import { useMemo } from 'react';
import { geoEquirectangular, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas from 'world-atlas/land-110m.json';
import {
  ALL_TIMEZONES,
  MAJOR_TIMEZONES,
  MINOR_TIMEZONES,
  getProcessionLongitude,
  getZoneState,
  getZoneStateMeta,
  type TimezoneNode,
  type ZoneState,
} from '../data/timezones';

export interface FireworkBurst {
  id: string;
  lon: number;
  lat: number;
  color: string;
  createdAt: number;
}

interface UkiyoMapProps {
  displayUtcMs: number;
  targetYear: number;
  isPreviewMode: boolean;
  isWorldClockMode: boolean;
  isNight: boolean;
  selectedZoneId: string | null;
  recentStamps: Record<string, number>;
  fireworks: FireworkBurst[];
  reducedMotion: boolean;
  onSelectZone: (zone: TimezoneNode) => void;
}

const SVG_W = 1200;
const SVG_H = 600;
const MAP_LEFT = 24;
const MAP_RIGHT = 1176;
const MAP_TOP = 24;
const MAP_BOTTOM = 576;

const PROJECTION_SCALE = 1090 / (2 * Math.PI);
const PROJECTION_TX = 575;
const PROJECTION_TY = 312;

function projectLonLat(lon: number, lat: number): [number, number] {
  const rad = Math.PI / 180;
  const x = PROJECTION_TX + PROJECTION_SCALE * (lon * rad);
  const y = PROJECTION_TY - PROJECTION_SCALE * (lat * rad);
  return [x, y];
}

function getZoneBandBounds(zone: TimezoneNode): { x: number; width: number } {
  // 每個整點時區約占 15° 經度（UTC+14 為最右太平洋側，UTC-12 為最左）
  const centerLon = zone.lon;
  const halfSpan = zone.offsetMinutes === 840 ? 4.5 : zone.offsetMinutes === -720 ? 5.5 : 7.5;
  const [x1] = projectLonLat(centerLon - halfSpan, 0);
  const [x2] = projectLonLat(centerLon + halfSpan, 0);
  const clampedX1 = Math.max(MAP_LEFT, x1);
  const clampedX2 = Math.min(MAP_RIGHT, x2);
  return { x: clampedX1, width: Math.max(12, clampedX2 - clampedX1) };
}

/** 傳統平塗木版畫大提燈（含雙重墨線與竹骨紋） */
function ChochinMarker({
  zone,
  state,
  isSelected,
  isJustStamped,
  isWorldClockMode,
  onSelect,
}: {
  zone: TimezoneNode;
  state: ZoneState;
  isSelected: boolean;
  isJustStamped: boolean;
  isWorldClockMode: boolean;
  onSelect: () => void;
}) {
  const [x, y] = projectLonLat(zone.lon, zone.lat);
  const meta = getZoneStateMeta(state);

  const isCelebrated = !isWorldClockMode && state === 'celebrated';
  const isCountdown = !isWorldClockMode && state === 'countdown';

  const bodyFill = isCelebrated
    ? '#C73E3A'
    : isCountdown
      ? '#D9A441'
      : isWorldClockMode
        ? '#E6D7BA'
        : '#29486E';

  const labelFill = isCelebrated ? '#F2E6CE' : isWorldClockMode || isCountdown ? '#1C1C1C' : '#F2E6CE';
  const ariaLabel = isWorldClockMode
    ? `${zone.offsetLabel} ${zone.city}，世界時鐘模式，點選開啟繪馬`
    : `${zone.offsetLabel} ${zone.city}，狀態：${meta.label}，點選開啟繪馬`;

  const firstChar = zone.mapLabel.slice(0, 1);
  const secondChar = zone.mapLabel.slice(1, 2);

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-pressed={isSelected}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      className="group cursor-pointer focus:outline-none"
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}
    >
      <title>{`${zone.city}（${zone.region}）· ${zone.offsetLabel}`}</title>

      {/* 選取外框（鍵盤與滑鼠清晰辨識） */}
      {isSelected && (
        <ellipse
          cx="0"
          cy="0"
          rx="19"
          ry="24"
          fill="none"
          stroke="#6FC7B8"
          strokeWidth="3"
          strokeDasharray="4 2"
        />
      )}

      {/* 最後 10 分鐘聚集的鬼火 */}
      {isCountdown && (
        <g className="anim-wisp-orbit">
          <path
            d="M-19 -6 Q-23 -13 -17 -18 Q-15 -12 -13 -8 Z"
            fill="#6FC7B8"
            stroke="#1C1C1C"
            strokeWidth="1"
          />
          <path
            d="M17 -8 Q22 -14 16 -20 Q13 -14 12 -9 Z"
            fill="#6FC7B8"
            stroke="#1C1C1C"
            strokeWidth="1"
          />
          <circle cx="-15" cy="12" r="2.5" fill="#6FC7B8" stroke="#1C1C1C" strokeWidth="0.8" />
        </g>
      )}

      <g className={isCountdown ? 'anim-lantern-flicker' : undefined}>
        {/* 套色偏移底影（1.5px 浮世繪手工套色感） */}
        <rect
          x="-11"
          y="-16"
          width="25"
          height="33"
          rx="10"
          fill="#1C1C1C"
          opacity="0.22"
        />

        {/* 上下提燈口蓋與吊繩 */}
        <line x1="0" y1="-23" x2="0" y2="-18" stroke="#1C1C1C" strokeWidth="1.6" />
        <rect x="-7.5" y="-20" width="15" height="4" fill="#1C1C1C" />
        <rect x="-7" y="15.5" width="14" height="3.5" fill="#1C1C1C" />

        {/* 提燈本體（傳統直式手繪提燈比例＋粗細不一墨線） */}
        <rect
          x="-12.5"
          y="-17"
          width="25"
          height="33"
          rx="10"
          fill={bodyFill}
          stroke="#1C1C1C"
          strokeWidth={isSelected ? '2.6' : '1.9'}
        />

        {/* 竹骨架線條 */}
        <line x1="-11.5" y1="-7" x2="11.5" y2="-7" stroke="#1C1C1C" strokeWidth="0.55" opacity="0.28" />
        <line x1="-11.5" y1="6" x2="11.5" y2="6" stroke="#1C1C1C" strokeWidth="0.55" opacity="0.28" />

        {/* 提燈中央直書地名（兩字，一眼看懂地區） */}
        <text
          x="0"
          y="-3.2"
          textAnchor="middle"
          fontSize="10.8"
          fontWeight="700"
          fill={labelFill}
          className="font-display select-none"
        >
          {firstChar}
        </text>
        <text
          x="0"
          y="9.6"
          textAnchor="middle"
          fontSize="10.8"
          fontWeight="700"
          fill={labelFill}
          className="font-display select-none"
        >
          {secondChar}
        </text>
      </g>

      {/* 下方精巧 UTC 偏移標記（和紙底框確保清晰對比） */}
      <g transform="translate(0, 26)">
        <rect
          x="-12"
          y="-5.5"
          width="24"
          height="10.5"
          rx="1.5"
          fill={isCelebrated ? '#C73E3A' : '#F2E6CE'}
          stroke="#1C1C1C"
          strokeWidth="0.9"
        />
        <text
          x="0"
          y="2.5"
          textAnchor="middle"
          fontSize="7.4"
          fontWeight="700"
          fill={isCelebrated ? '#F2E6CE' : '#1C1C1C'}
          className="font-sans tabular-nums select-none"
        >
          {zone.shortLabel}
        </text>
      </g>

      {/* 已跨年：迎春印章（非只靠顏色） */}
      {isCelebrated && (
        <g
          transform="translate(13, -18)"
          className={isJustStamped ? 'anim-stamp-press' : undefined}
        >
          <rect
            x="-7"
            y="-7"
            width="14"
            height="14"
            rx="1.5"
            fill="#C73E3A"
            stroke="#1C1C1C"
            strokeWidth="1.2"
          />
          <text
            x="0"
            y="3.2"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fill="#F2E6CE"
            className="font-brush select-none"
          >
            春
          </text>
        </g>
      )}

      {/* 最後 10 分鐘非色盲三角符號 */}
      {isCountdown && (
        <text
          x="0"
          y="-25"
          textAnchor="middle"
          fontSize="9"
          fontWeight="700"
          fill="#6FC7B8"
          stroke="#1C1C1C"
          strokeWidth="0.5"
          paintOrder="stroke"
          className="select-none"
        >
          ▲
        </text>
      )}
    </g>
  );
}

/** 半小時與 45 分偏移時區：小鬼火（附地區提示標籤） */
function MinorWispMarker({
  zone,
  state,
  isSelected,
  isWorldClockMode,
  onSelect,
}: {
  zone: TimezoneNode;
  state: ZoneState;
  isSelected: boolean;
  isWorldClockMode: boolean;
  onSelect: () => void;
}) {
  const [x, y] = projectLonLat(zone.lon, zone.lat);
  const meta = getZoneStateMeta(state);
  const isCelebrated = !isWorldClockMode && state === 'celebrated';
  const fill = isCelebrated ? '#D9A441' : '#6FC7B8';

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`${zone.offsetLabel} ${zone.city}（特殊偏移），${
        isWorldClockMode ? '世界時鐘模式' : meta.label
      }，點選開啟繪馬`}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}
      className="group cursor-pointer focus:outline-none"
    >
      <title>{`${zone.city}（${zone.region}）· ${zone.offsetLabel}`}</title>
      <g className={state === 'countdown' || isCelebrated ? 'anim-wisp-orbit' : undefined}>
        {isSelected && (
          <circle cx="0" cy="-2" r="11" fill="none" stroke="#F2E6CE" strokeWidth="2" />
        )}
        <path
          d="M0 -11 C-2 -6, -8 -2, -6 4 C-4 8, 4 8, 6 4 C8 -2, 2 -6, 0 -11 Z"
          fill={fill}
          stroke="#1C1C1C"
          strokeWidth="1.4"
        />
        <circle cx="0" cy="2" r="2.2" fill="#F2E6CE" />
      </g>
      {/* 精簡地區標籤（滑鼠停留或聚焦時更加明顯） */}
      <text
        x="0"
        y="16.5"
        textAnchor="middle"
        fontSize="7.4"
        fontWeight="700"
        fill="#F2E6CE"
        stroke="#1C1C1C"
        strokeWidth="2.2"
        paintOrder="stroke"
        className="font-sans opacity-80 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 select-none"
      >
        {zone.mapLabel}
      </text>
    </g>
  );
}

/** 傳統百鬼夜行隊伍（由右往左行進，無現代動漫風格） */
function YokaiProcession({
  lon,
  isLookingUp,
}: {
  lon: number;
  isLookingUp: boolean;
}) {
  const [x, y] = projectLonLat(lon, 2);
  // 確保隊伍在可視地圖內
  const clampedX = Math.max(92, Math.min(SVG_W - 120, x));
  const animClass = isLookingUp ? 'anim-yokai-lookup' : 'anim-yokai-march';

  return (
    <g transform={`translate(${clampedX.toFixed(1)}, ${y.toFixed(1)})`} pointerEvents="none">
      {/* 行進基準虛線與標籤 */}
      <line
        x1="0"
        y1="-220"
        x2="0"
        y2="205"
        stroke="#C73E3A"
        strokeWidth="1.8"
        strokeDasharray="6 5"
        opacity="0.72"
      />
      <rect
        x="-34"
        y="12"
        width="68"
        height="18"
        rx="2"
        fill="#1C1C1C"
        stroke="#F2E6CE"
        strokeWidth="1"
      />
      <text
        x="0"
        y="24.5"
        textAnchor="middle"
        fontSize="10"
        fill="#F2E6CE"
        className="font-display tracking-widest select-none"
      >
        百鬼夜行
      </text>

      {/* 1. 前導：狐火兩朵 */}
      <g className="anim-wisp-orbit" transform="translate(-44, -22)">
        <path d="M0 -8 C-3 -2 -5 2 -3 6 C0 8 4 6 4 2 C4 -1 1 -4 0 -8 Z" fill="#6FC7B8" stroke="#1C1C1C" strokeWidth="1.2" />
      </g>

      {/* 2. 唐傘小僧（一隻眼、草鞋單足跳） */}
      <g className={animClass} transform="translate(-22, -6)">
        <path
          d="M-16 -22 Q0 -40 16 -22 L12 -18 L6 -21 L0 -17 L-6 -21 L-12 -18 Z"
          fill="#C73E3A"
          stroke="#1C1C1C"
          strokeWidth="1.8"
        />
        <line x1="0" y1="-19" x2="0" y2="2" stroke="#1C1C1C" strokeWidth="2.4" />
        <ellipse cx="-2" cy="-26" rx="3.4" ry="3" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="1" />
        <circle cx="-3" cy="-26" r="1.4" fill="#1C1C1C" />
        <path d="M-4 -20 Q-2 -14 2 -16" fill="#E88B86" stroke="#1C1C1C" strokeWidth="0.9" />
        <rect x="-5" y="1" width="10" height="3.5" fill="#D9A441" stroke="#1C1C1C" strokeWidth="1" />
      </g>

      {/* 3. 提燈お化け（裂口提燈妖） */}
      <g className={animClass} transform="translate(8, -12)">
        <rect x="-5" y="-22" width="10" height="3" fill="#1C1C1C" />
        <ellipse cx="0" cy="-9" rx="10" ry="12" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="1.8" />
        <ellipse cx="-3.5" cy="-14" rx="2.3" ry="1.8" fill="#1C1C1C" />
        <ellipse cx="3.5" cy="-14" rx="2.3" ry="1.8" fill="#1C1C1C" />
        <path d="M-7 -6 Q0 -1 7 -6 Q0 -10 -7 -6 Z" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="1" />
        <rect x="-4.5" y="2" width="9" height="3" fill="#1C1C1C" />
      </g>

      {/* 4. 一反木綿（飄浮白布） */}
      <g className="anim-wisp-orbit" transform="translate(30, -24)">
        <path
          d="M-6 -6 Q4 -12 18 -4 Q26 1 34 -5 L33 4 Q22 9 12 3 Q2 -2 -7 3 Z"
          fill="#F2E6CE"
          stroke="#1C1C1C"
          strokeWidth="1.5"
        />
        <circle cx="-1" cy="-1.5" r="1.3" fill="#1C1C1C" />
      </g>

      {/* 5. 塗壁（壓陣巨牆妖） */}
      <g className={animClass} transform="translate(38, -2)">
        <path
          d="M-11 -26 L10 -28 L12 4 L-10 4 Z"
          fill="#D9CCB4"
          stroke="#1C1C1C"
          strokeWidth="1.8"
        />
        <line x1="-6" y1="-16" x2="-2" y2="-16" stroke="#1C1C1C" strokeWidth="1.8" />
        <line x1="2" y1="-17" x2="6" y2="-17" stroke="#1C1C1C" strokeWidth="1.8" />
        <line x1="-4" y1="-9" x2="4" y2="-9" stroke="#1C1C1C" strokeWidth="1.2" />
      </g>
    </g>
  );
}

/** 歌川國芳《相馬の古内裏》意象：坐在地圖右下邊緣看煙火的巨大骸骨 */
function EdgeGiantSkeleton({ isNight }: { isNight: boolean }) {
  const boneFill = isNight ? '#E2D6BF' : '#F2E6CE';
  const strokeColor = isNight ? '#0B1524' : '#1C1C1C';
  return (
    <g
      transform="translate(1086, 462) scale(0.82)"
      pointerEvents="none"
      aria-hidden="true"
    >
      {/* 肋骨與肩胛輪廓 */}
      <path
        d="M34 62 Q68 58 92 78 L98 142 L10 142 L16 86 Z"
        fill={boneFill}
        stroke={strokeColor}
        strokeWidth="2.4"
      />
      <path d="M26 92 Q54 84 82 95" fill="none" stroke="#1C1C1C" strokeWidth="2.1" />
      <path d="M22 108 Q54 99 86 111" fill="none" stroke="#1C1C1C" strokeWidth="2.1" />
      <path d="M20 124 Q56 116 88 127" fill="none" stroke="#1C1C1C" strokeWidth="2.1" />
      <line x1="54" y1="68" x2="54" y2="140" stroke="#1C1C1C" strokeWidth="2.8" />

      {/* 頭顱微仰望向左上方煙火 */}
      <g transform="rotate(-12 46 38)">
        <path
          d="M16 42 C10 12, 26 -8, 52 -6 C74 -4, 82 14, 76 38 L70 50 L62 64 L32 62 L24 50 Z"
          fill="#F2E6CE"
          stroke="#1C1C1C"
          strokeWidth="2.6"
        />
        {/* 眼窩與鼻腔 */}
        <ellipse cx="34" cy="24" rx="9" ry="10.5" fill="#1C1C1C" />
        <ellipse cx="58" cy="25" rx="8.5" ry="9.5" fill="#1C1C1C" />
        <circle cx="32" cy="22" r="2.2" fill="#6FC7B8" opacity="0.85" />
        <circle cx="56" cy="23" r="2.2" fill="#6FC7B8" opacity="0.85" />
        <path d="M44 33 L49 44 L40 44 Z" fill="#1C1C1C" />
        {/* 牙列 */}
        <path d="M33 52 H60" stroke="#1C1C1C" strokeWidth="2" />
        <line x1="38" y1="48" x2="38" y2="57" stroke="#1C1C1C" strokeWidth="1.6" />
        <line x1="46" y1="48" x2="46" y2="58" stroke="#1C1C1C" strokeWidth="1.6" />
        <line x1="54" y1="48" x2="54" y2="57" stroke="#1C1C1C" strokeWidth="1.6" />
      </g>

      {/* 右手撐在下巴眺望 */}
      <path
        d="M10 132 Q-6 98 14 70 Q24 58 29 66"
        fill="none"
        stroke="#F2E6CE"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M10 132 Q-6 98 14 70 Q24 58 29 66"
        fill="none"
        stroke="#1C1C1C"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="26" cy="64" r="5" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2" />
    </g>
  );
}

/** 木版畫風平塗煙火（菊花紋輻射，無光澤粒子） */
function WoodblockFirework({ burst }: { burst: FireworkBurst }) {
  const [x, y] = projectLonLat(burst.lon, burst.lat);
  const rays = 12;

  return (
    <g
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}
      className="anim-firework"
      pointerEvents="none"
    >
      <circle cx="0" cy="0" r="36" fill="none" stroke={burst.color} strokeWidth="2" strokeDasharray="5 5" />
      <circle cx="0" cy="0" r="22" fill="none" stroke="#F2E6CE" strokeWidth="1.8" />
      {Array.from({ length: rays }).map((_, idx) => {
        const angle = (idx * 360) / rays;
        return (
          <g key={idx} transform={`rotate(${angle})`}>
            <line
              x1="0"
              y1="-8"
              x2="0"
              y2="-34"
              stroke={burst.color}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <circle cx="0" cy="-38" r="3" fill={burst.color} stroke="#1C1C1C" strokeWidth="0.9" />
          </g>
        );
      })}
      <circle cx="0" cy="0" r="6" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="1.4" />
    </g>
  );
}

export function UkiyoMap({
  displayUtcMs,
  targetYear,
  isWorldClockMode,
  isNight,
  selectedZoneId,
  recentStamps,
  fireworks,
  reducedMotion,
  onSelectZone,
}: UkiyoMapProps) {
  // 以 world-atlas 產生真實可辨識的世界陸地 SVG path
  const landPathD = useMemo(() => {
    const topology = worldAtlas as unknown as Topology<{
      land: GeometryCollection;
    }>;
    const landGeo = feature(topology, topology.objects.land);
    const projection = geoEquirectangular()
      .scale(PROJECTION_SCALE)
      .translate([PROJECTION_TX, PROJECTION_TY]);
    const pathGen = geoPath(projection);
    return pathGen(landGeo) || '';
  }, []);

  const hasAnyCountdown = useMemo(() => {
    if (isWorldClockMode) return false;
    return ALL_TIMEZONES.some(
      (z) => getZoneState(z.offsetMinutes, displayUtcMs, targetYear) === 'countdown',
    );
  }, [displayUtcMs, targetYear, isWorldClockMode]);

  const processionLon = useMemo(
    () => getProcessionLongitude(displayUtcMs, targetYear),
    [displayUtcMs, targetYear],
  );

  const [dateLineX] = projectLonLat(180, 0);

  const seaBase = isNight ? '#0C1728' : '#1F3A5F';
  const seaWave = isNight ? '#1E385C' : '#315686';
  const landFill = isNight ? '#243752' : '#F2E6CE';
  const landStroke = isNight ? '#D9C8A6' : '#1C1C1C';
  const landOffsetFill = isNight ? '#070E1A' : '#152A47';

  return (
    <div className="relative w-full overflow-hidden border-[3px] border-[#1C1C1C] bg-[#F2E6CE] p-1.5 transition-colors duration-300 dark:border-[#D9A441] dark:bg-[#17263D] sm:p-2.5">
      <div className="relative w-full overflow-hidden border-2 border-[#1C1C1C] bg-[#1F3A5F] dark:border-[#324A6E] dark:bg-[#0C1728]">
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          role="img"
          aria-label="百鬼越年圖世界時區浮世繪古地圖，含 27 盞大提燈與 11 朵小鬼火"
          className="block h-auto w-full"
        >
          <defs>
            {/* 海面青海波紋圖案 */}
            <pattern id="seigaiha-sea" width="44" height="22" patternUnits="userSpaceOnUse">
              <rect width="44" height="22" fill={seaBase} />
              <circle cx="22" cy="22" r="21" fill="none" stroke={seaWave} strokeWidth="1.2" />
              <circle cx="22" cy="22" r="15" fill="none" stroke={seaWave} strokeWidth="1.1" />
              <circle cx="22" cy="22" r="9" fill="none" stroke={seaWave} strokeWidth="1" />
              <circle cx="0" cy="11" r="21" fill="none" stroke={seaWave} strokeWidth="1.2" />
              <circle cx="0" cy="11" r="15" fill="none" stroke={seaWave} strokeWidth="1.1" />
              <circle cx="0" cy="11" r="9" fill="none" stroke={seaWave} strokeWidth="1" />
              <circle cx="44" cy="11" r="21" fill="none" stroke={seaWave} strokeWidth="1.2" />
              <circle cx="44" cy="11" r="15" fill="none" stroke={seaWave} strokeWidth="1.1" />
              <circle cx="44" cy="11" r="9" fill="none" stroke={seaWave} strokeWidth="1" />
            </pattern>

            {/* ぼかし（Bokashi）頂端普魯士藍漸層 */}
            <linearGradient id="bokashi-night" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#12233B" stopOpacity="0.68" />
              <stop offset="35%" stopColor="#1F3A5F" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#1F3A5F" stopOpacity="0.45" />
            </linearGradient>

            {/* 已跨年：平塗日出暖暈染 */}
            <linearGradient id="bokashi-sunrise" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D97A54" stopOpacity="0.72" />
              <stop offset="48%" stopColor="#E8B578" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#F2E6CE" stopOpacity="0.72" />
            </linearGradient>

            {/* 最後 10 分鐘鬼火聚氣底色 */}
            <linearGradient id="bokashi-countdown" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#152A47" stopOpacity="0.72" />
              <stop offset="52%" stopColor="#6FC7B8" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#1F3A5F" stopOpacity="0.62" />
            </linearGradient>

            {/* 世界地圖裁切範圍 */}
            <clipPath id="map-clip">
              <rect
                x={MAP_LEFT}
                y={MAP_TOP}
                width={MAP_RIGHT - MAP_LEFT}
                height={MAP_BOTTOM - MAP_TOP}
              />
            </clipPath>
          </defs>

          {/* 1. 海面青海波紋底層 */}
          <rect x="0" y="0" width={SVG_W} height={SVG_H} fill="url(#seigaiha-sea)" />

          {/* 2. 27 條時區經度帶（反映尚未跨年／最後十分／已跨年日出） */}
          <g clipPath="url(#map-clip)">
            {MAJOR_TIMEZONES.map((zone) => {
              const { x, width } = getZoneBandBounds(zone);
              const state = isWorldClockMode
                ? 'waiting'
                : getZoneState(zone.offsetMinutes, displayUtcMs, targetYear);
              const fillUrl =
                state === 'celebrated'
                  ? 'url(#bokashi-sunrise)'
                  : state === 'countdown'
                    ? 'url(#bokashi-countdown)'
                    : 'url(#bokashi-night)';

              return (
                <g key={`band-${zone.id}`}>
                  <rect
                    x={x}
                    y={MAP_TOP}
                    width={width}
                    height={MAP_BOTTOM - MAP_TOP}
                    fill={fillUrl}
                    opacity={isWorldClockMode ? 0.35 : 0.92}
                  />
                  <line
                    x1={x}
                    y1={MAP_TOP}
                    x2={x}
                    y2={MAP_BOTTOM}
                    stroke="#1C1C1C"
                    strokeWidth="0.6"
                    strokeDasharray="3 5"
                    opacity="0.32"
                  />
                </g>
              );
            })}
          </g>

          {/* 3. 真實世界陸地（套色偏移 1.5px＋和紙米／夜靛平塗＋墨色粗細輪廓） */}
          <g clipPath="url(#map-clip)">
            {/* 手工套色偏移底影 */}
            <path
              d={landPathD}
              transform="translate(2, 1.5)"
              fill={landOffsetFill}
              opacity={isNight ? 0.55 : 0.38}
            />
            {/* 主陸地平塗 */}
            <path
              d={landPathD}
              fill={landFill}
              stroke={landStroke}
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            {/* 輕微疊印細線強化版畫層次 */}
            <path
              d={landPathD}
              transform="translate(-1, -0.8)"
              fill="none"
              stroke={isNight ? '#6FC7B8' : '#C73E3A'}
              strokeWidth="0.45"
              opacity={isNight ? 0.25 : 0.22}
            />
          </g>

          {/* 4. 緯度線（赤道與回歸線） */}
          <g clipPath="url(#map-clip)" opacity="0.35" pointerEvents="none">
            <line
              x1={MAP_LEFT}
              y1={PROJECTION_TY}
              x2={MAP_RIGHT}
              y2={PROJECTION_TY}
              stroke="#1C1C1C"
              strokeWidth="1"
              strokeDasharray="8 6"
            />
            <text x={MAP_LEFT + 10} y={PROJECTION_TY - 6} fontSize="10" fill="#F2E6CE" className="font-display">
              赤道
            </text>
          </g>

          {/* 5. 國際換日線（右側起點） */}
          <g pointerEvents="none">
            <line
              x1={dateLineX}
              y1={MAP_TOP}
              x2={dateLineX}
              y2={MAP_BOTTOM}
              stroke="#C73E3A"
              strokeWidth="2.4"
              strokeDasharray="6 4"
            />
            <rect
              x={dateLineX - 11}
              y={MAP_TOP + 12}
              width="22"
              height="68"
              fill="#F2E6CE"
              stroke="#1C1C1C"
              strokeWidth="1.4"
            />
            <text
              x={dateLineX}
              y={MAP_TOP + 26}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill="#C73E3A"
              className="font-display"
            >
              <tspan x={dateLineX} dy="0">換</tspan>
              <tspan x={dateLineX} dy="14">日</tspan>
              <tspan x={dateLineX} dy="14">線</tspan>
              <tspan x={dateLineX} dy="14">起</tspan>
            </text>
          </g>

          {/* 6. 地圖四邊木版畫雲紋角落與方位羅盤 */}
          <g transform="translate(312, 512)" pointerEvents="none" opacity="0.92">
            <circle cx="0" cy="0" r="28" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="23" fill="none" stroke="#1C1C1C" strokeWidth="0.9" strokeDasharray="3 2" />
            <polygon points="0,-20 4,0 0,6 -4,0" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="0.9" />
            <polygon points="0,20 4,0 0,-6 -4,0" fill="#1F3A5F" stroke="#1C1C1C" strokeWidth="0.9" />
            <text x="0" y="-32" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="0.6" paintOrder="stroke">北</text>
            <text x="0" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="0.6" paintOrder="stroke">南</text>
            <text x="-38" y="4" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="0.6" paintOrder="stroke">西</text>
            <text x="38" y="4" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="0.6" paintOrder="stroke">東</text>
          </g>

          {/* 7. 百鬼夜行隊伍（僅在非世界時鐘預覽或跨年期間依進度往西推進） */}
          {!isWorldClockMode && (
            <YokaiProcession lon={processionLon} isLookingUp={hasAnyCountdown} />
          )}

          {/* 8. 木版畫煙火層（跨年瞬間綻放，減少動態效果時停用） */}
          {!reducedMotion &&
            fireworks.map((burst) => <WoodblockFirework key={burst.id} burst={burst} />)}

          {/* 9. 11 朵小鬼火（半小時／45 分時區） */}
          {MINOR_TIMEZONES.map((zone) => {
            const state = isWorldClockMode
              ? 'waiting'
              : getZoneState(zone.offsetMinutes, displayUtcMs, targetYear);
            return (
              <MinorWispMarker
                key={zone.id}
                zone={zone}
                state={state}
                isSelected={selectedZoneId === zone.id}
                isWorldClockMode={isWorldClockMode}
                onSelect={() => onSelectZone(zone)}
              />
            );
          })}

          {/* 10. 27 盞大提燈（UTC+14 至 UTC-12 整點時區） */}
          {MAJOR_TIMEZONES.map((zone) => {
            const state = isWorldClockMode
              ? 'waiting'
              : getZoneState(zone.offsetMinutes, displayUtcMs, targetYear);
            const justStamped = Boolean(recentStamps[zone.id]);
            return (
              <ChochinMarker
                key={zone.id}
                zone={zone}
                state={state}
                isSelected={selectedZoneId === zone.id}
                isJustStamped={justStamped}
                isWorldClockMode={isWorldClockMode}
                onSelect={() => onSelectZone(zone)}
              />
            );
          })}

          {/* 11. 巨大骸骨（坐在地圖右下邊緣眺望煙火） */}
          <EdgeGiantSkeleton isNight={isNight} />

          {/* 12. 內框墨線 */}
          <rect
            x={MAP_LEFT}
            y={MAP_TOP}
            width={MAP_RIGHT - MAP_LEFT}
            height={MAP_BOTTOM - MAP_TOP}
            fill="none"
            stroke={isNight ? '#D9A441' : '#1C1C1C'}
            strokeWidth="2.4"
            pointerEvents="none"
          />
        </svg>

        {/* 和紙纖維覆蓋層（極淡平塗質感） */}
        <div
          aria-hidden="true"
          className="washi-fiber pointer-events-none absolute inset-0"
        />
      </div>
    </div>
  );
}
