export type ZoneKind = 'major' | 'minor';

export type ZoneState = 'waiting' | 'countdown' | 'celebrated';

export interface TimezoneNode {
  id: string;
  kind: ZoneKind;
  offsetMinutes: number; // e.g., +840 for UTC+14, -720 for UTC-12, +330 for UTC+5:30
  offsetLabel: string; // e.g., "UTC+14", "UTC+5:30"
  shortLabel: string; // e.g., "+14", "+5.5"
  mapLabel: string; // 地圖提燈上顯示的精簡兩字地名／地區
  city: string; // Traditional Chinese representative city
  region: string;
  iana: string; // Best-effort IANA timezone for standard date display (fixed-offset math used for NYE accuracy)
  lon: number; // Real longitude (or extended east > 180 for Date Line clarity on our right-to-left map)
  lat: number; // Staggered display latitude so all lanterns remain cleanly separated & clickable
  stationName: string; // Tokaido-inspired station label for timeline tooltip
}

/**
 * 27 個整點時區（UTC+14 至 UTC-12）— 以「大提燈」呈現。
 * 地圖採本初子午線置中（0°），由右（國際換日線 +14）往左（-12）推進，符合傳統繪卷閱讀方向。
 * lat 經過適度錯位編排，確保 27 盞大提燈在寬螢幕與平板皆互不遮擋且位置貼近代表城市。
 */
export const MAJOR_TIMEZONES: TimezoneNode[] = [
  { id: 'utc+14', kind: 'major', offsetMinutes: 840, offsetLabel: 'UTC+14', shortLabel: '+14', mapLabel: '吉里', city: '基里蒂馬蒂', region: '吉里巴斯・萊恩群島', iana: 'Pacific/Kiritimati', lon: 184, lat: 8, stationName: '一・換日始' },
  { id: 'utc+13', kind: 'major', offsetMinutes: 780, offsetLabel: 'UTC+13', shortLabel: '+13', mapLabel: '薩摩', city: '阿皮亞', region: '薩摩亞・東加', iana: 'Pacific/Apia', lon: 179, lat: -18, stationName: '二・南溟' },
  { id: 'utc+12', kind: 'major', offsetMinutes: 720, offsetLabel: 'UTC+12', shortLabel: '+12', mapLabel: '紐西', city: '奧克蘭', region: '紐西蘭・斐濟', iana: 'Pacific/Auckland', lon: 171, lat: -35, stationName: '三・長雲' },
  { id: 'utc+11', kind: 'major', offsetMinutes: 660, offsetLabel: 'UTC+11', shortLabel: '+11', mapLabel: '索羅', city: '努美阿', region: '新喀里多尼亞・索羅門', iana: 'Pacific/Noumea', lon: 162, lat: -12, stationName: '四・珊海' },
  { id: 'utc+10', kind: 'major', offsetMinutes: 600, offsetLabel: 'UTC+10', shortLabel: '+10', mapLabel: '雪梨', city: '雪梨', region: '澳洲東部・關島', iana: 'Australia/Sydney', lon: 150, lat: -36, stationName: '五・南斗' },
  { id: 'utc+9', kind: 'major', offsetMinutes: 540, offsetLabel: 'UTC+9', shortLabel: '+9', mapLabel: '東京', city: '東京', region: '日本・韓國', iana: 'Asia/Tokyo', lon: 139, lat: 36, stationName: '六・江戶' },
  { id: 'utc+8', kind: 'major', offsetMinutes: 480, offsetLabel: 'UTC+8', shortLabel: '+8', mapLabel: '臺北', city: '臺北', region: '臺灣・新加坡・香港', iana: 'Asia/Taipei', lon: 121, lat: 21, stationName: '七・蓬萊' },
  { id: 'utc+7', kind: 'major', offsetMinutes: 420, offsetLabel: 'UTC+7', shortLabel: '+7', mapLabel: '曼谷', city: '曼谷', region: '泰國・越南・雅加達', iana: 'Asia/Bangkok', lon: 103, lat: 10, stationName: '八・湄南' },
  { id: 'utc+6', kind: 'major', offsetMinutes: 360, offsetLabel: 'UTC+6', shortLabel: '+6', mapLabel: '達卡', city: '達卡', region: '孟加拉・阿拉木圖', iana: 'Asia/Dhaka', lon: 89, lat: 27, stationName: '九・恆河' },
  { id: 'utc+5', kind: 'major', offsetMinutes: 300, offsetLabel: 'UTC+5', shortLabel: '+5', mapLabel: '巴基', city: '喀拉蚩', region: '巴基斯坦・烏茲別克', iana: 'Asia/Karachi', lon: 70, lat: 33, stationName: '十・西域' },
  { id: 'utc+4', kind: 'major', offsetMinutes: 240, offsetLabel: 'UTC+4', shortLabel: '+4', mapLabel: '杜拜', city: '杜拜', region: '阿聯酋・巴庫', iana: 'Asia/Dubai', lon: 55, lat: 21, stationName: '十一・沙海' },
  { id: 'utc+3', kind: 'major', offsetMinutes: 180, offsetLabel: 'UTC+3', shortLabel: '+3', mapLabel: '土耳', city: '伊斯坦堡', region: '土耳其・奈洛比・莫斯科', iana: 'Europe/Istanbul', lon: 39, lat: 39, stationName: '十二・金角' },
  { id: 'utc+2', kind: 'major', offsetMinutes: 120, offsetLabel: 'UTC+2', shortLabel: '+2', mapLabel: '開羅', city: '開羅', region: '埃及・雅典・南非', iana: 'Africa/Cairo', lon: 29, lat: 16, stationName: '十三・尼羅' },
  { id: 'utc+1', kind: 'major', offsetMinutes: 60, offsetLabel: 'UTC+1', shortLabel: '+1', mapLabel: '巴黎', city: '巴黎', region: '法・德・義・中歐', iana: 'Europe/Paris', lon: 11, lat: 46, stationName: '十四・花都' },
  { id: 'utc+0', kind: 'major', offsetMinutes: 0, offsetLabel: 'UTC+0', shortLabel: '±0', mapLabel: '倫敦', city: '倫敦', region: '英國・葡萄牙・冰島', iana: 'Europe/London', lon: -2, lat: 52, stationName: '十五・子午' },
  { id: 'utc-1', kind: 'major', offsetMinutes: -60, offsetLabel: 'UTC−1', shortLabel: '−1', mapLabel: '亞速', city: '亞速爾群島', region: '維德角・大西洋東岸', iana: 'Atlantic/Azores', lon: -21, lat: 31, stationName: '十六・蒼濤' },
  { id: 'utc-2', kind: 'major', offsetMinutes: -120, offsetLabel: 'UTC−2', shortLabel: '−2', mapLabel: '南大', city: '費爾南多島', region: '南大西洋', iana: 'America/Noronha', lon: -33, lat: -8, stationName: '十七・南濤' },
  { id: 'utc-3', kind: 'major', offsetMinutes: -180, offsetLabel: 'UTC−3', shortLabel: '−3', mapLabel: '阿根', city: '布宜諾斯艾利斯', region: '阿根廷・巴西東部', iana: 'America/Argentina/Buenos_Aires', lon: -50, lat: -30, stationName: '十八・銀川' },
  { id: 'utc-4', kind: 'major', offsetMinutes: -240, offsetLabel: 'UTC−4', shortLabel: '−4', mapLabel: '智利', city: '聖地牙哥', region: '智利・加勒比東部', iana: 'America/Santiago', lon: -65, lat: -10, stationName: '十九・安地' },
  { id: 'utc-5', kind: 'major', offsetMinutes: -300, offsetLabel: 'UTC−5', shortLabel: '−5', mapLabel: '紐約', city: '紐約', region: '美東・多倫多・波哥大', iana: 'America/New_York', lon: -75, lat: 39, stationName: '二十・哈德' },
  { id: 'utc-6', kind: 'major', offsetMinutes: -360, offsetLabel: 'UTC−6', shortLabel: '−6', mapLabel: '墨西', city: '墨西哥城', region: '美中・中美洲', iana: 'America/Mexico_City', lon: -95, lat: 21, stationName: '廿一・太陽' },
  { id: 'utc-7', kind: 'major', offsetMinutes: -420, offsetLabel: 'UTC−7', shortLabel: '−7', mapLabel: '丹佛', city: '丹佛', region: '美國山區・亞利桑那', iana: 'America/Denver', lon: -108, lat: 41, stationName: '廿二・落磯' },
  { id: 'utc-8', kind: 'major', offsetMinutes: -480, offsetLabel: 'UTC−8', shortLabel: '−8', mapLabel: '洛城', city: '洛杉磯', region: '美西・溫哥華', iana: 'America/Los_Angeles', lon: -121, lat: 31, stationName: '廿三・金門' },
  { id: 'utc-9', kind: 'major', offsetMinutes: -540, offsetLabel: 'UTC−9', shortLabel: '−9', mapLabel: '阿拉', city: '安克拉治', region: '阿拉斯加', iana: 'America/Anchorage', lon: -140, lat: 57, stationName: '廿四・極北' },
  { id: 'utc-10', kind: 'major', offsetMinutes: -600, offsetLabel: 'UTC−10', shortLabel: '−10', mapLabel: '夏威', city: '檀香山', region: '夏威夷・大溪地', iana: 'Pacific/Honolulu', lon: -155, lat: 18, stationName: '廿五・火山' },
  { id: 'utc-11', kind: 'major', offsetMinutes: -660, offsetLabel: 'UTC−11', shortLabel: '−11', mapLabel: '東薩', city: '帕果帕果', region: '美屬薩摩亞・紐埃', iana: 'Pacific/Pago_Pago', lon: -168, lat: -14, stationName: '廿六・孤礁' },
  { id: 'utc-12', kind: 'major', offsetMinutes: -720, offsetLabel: 'UTC−12', shortLabel: '−12', mapLabel: '貝克', city: '貝克島', region: '國際換日線西側', iana: 'Etc/GMT+12', lon: -179, lat: 1, stationName: '廿七・終幕' },
];

/**
 * 11 個半小時或 45 分鐘偏移時區 — 以「小鬼火」(#6FC7B8) 呈現。
 */
export const MINOR_TIMEZONES: TimezoneNode[] = [
  { id: 'utc+1245', kind: 'minor', offsetMinutes: 765, offsetLabel: 'UTC+12:45', shortLabel: '+12:45', mapLabel: '查塔姆', city: '查塔姆群島', region: '紐西蘭離島', iana: 'Pacific/Chatham', lon: 184, lat: -32, stationName: '查塔姆' },
  { id: 'utc+1030', kind: 'minor', offsetMinutes: 630, offsetLabel: 'UTC+10:30', shortLabel: '+10:30', mapLabel: '豪勳爵', city: '豪勳爵島', region: '澳洲塔斯曼海', iana: 'Australia/Lord_Howe', lon: 158, lat: -30, stationName: '豪勳爵' },
  { id: 'utc+930', kind: 'minor', offsetMinutes: 570, offsetLabel: 'UTC+9:30', shortLabel: '+9:30', mapLabel: '南澳', city: '阿得雷德', region: '南澳・北領地', iana: 'Australia/Adelaide', lon: 138, lat: -33, stationName: '阿得雷德' },
  { id: 'utc+845', kind: 'minor', offsetMinutes: 525, offsetLabel: 'UTC+8:45', shortLabel: '+8:45', mapLabel: '尤克拉', city: '尤克拉', region: '西澳邊境', iana: 'Australia/Eucla', lon: 129, lat: -31, stationName: '尤克拉' },
  { id: 'utc+630', kind: 'minor', offsetMinutes: 390, offsetLabel: 'UTC+6:30', shortLabel: '+6:30', mapLabel: '仰光', city: '仰光', region: '緬甸・科科斯群島', iana: 'Asia/Yangon', lon: 96, lat: 16, stationName: '仰光' },
  { id: 'utc+545', kind: 'minor', offsetMinutes: 345, offsetLabel: 'UTC+5:45', shortLabel: '+5:45', mapLabel: '尼泊爾', city: '加德滿都', region: '尼泊爾', iana: 'Asia/Kathmandu', lon: 85, lat: 28, stationName: '加德滿都' },
  { id: 'utc+530', kind: 'minor', offsetMinutes: 330, offsetLabel: 'UTC+5:30', shortLabel: '+5:30', mapLabel: '印度', city: '新德里', region: '印度・斯里蘭卡', iana: 'Asia/Kolkata', lon: 77, lat: 18, stationName: '新德里' },
  { id: 'utc+430', kind: 'minor', offsetMinutes: 270, offsetLabel: 'UTC+4:30', shortLabel: '+4:30', mapLabel: '阿富汗', city: '喀布爾', region: '阿富汗', iana: 'Asia/Kabul', lon: 69, lat: 35, stationName: '喀布爾' },
  { id: 'utc+330', kind: 'minor', offsetMinutes: 210, offsetLabel: 'UTC+3:30', shortLabel: '+3:30', mapLabel: '伊朗', city: '德黑蘭', region: '伊朗', iana: 'Asia/Tehran', lon: 51, lat: 36, stationName: '德黑蘭' },
  { id: 'utc-330', kind: 'minor', offsetMinutes: -210, offsetLabel: 'UTC−3:30', shortLabel: '−3:30', mapLabel: '紐芬蘭', city: '聖約翰斯', region: '加拿大紐芬蘭', iana: 'America/St_Johns', lon: -53, lat: 48, stationName: '聖約翰斯' },
  { id: 'utc-930', kind: 'minor', offsetMinutes: -570, offsetLabel: 'UTC−9:30', shortLabel: '−9:30', mapLabel: '馬克薩斯', city: '馬克薩斯群島', region: '法屬玻里尼西亞', iana: 'Pacific/Marquesas', lon: -139, lat: -10, stationName: '馬克薩斯' },
];

export const ALL_TIMEZONES: TimezoneNode[] = [...MAJOR_TIMEZONES, ...MINOR_TIMEZONES].sort(
  (a, b) => b.offsetMinutes - a.offsetMinutes,
);

/**
 * 取得本次「跨年巡禮」的目標新年年份：
 * - 若今天是 1 月 1 日 15:00 UTC 之前，目標年為今年（仍在跨年尾聲）
 * - 否則目標年為明年
 */
export function getTargetNewYear(nowMs: number): number {
  const d = new Date(nowMs);
  const year = d.getUTCFullYear();
  const jan1Cutoff = Date.UTC(year, 0, 1, 15, 0, 0);
  if (nowMs <= jan1Cutoff) {
    return year;
  }
  return year + 1;
}

/**
 * 跨年視窗（UTC 毫秒）：
 * - 開始：目標年前一年 12/31 09:00 UTC（UTC+14 跨年 10:00 UTC 的前 1 小時）
 * - 結束：目標年 01/01 13:00 UTC（UTC-12 跨年 12:00 UTC 的後 1 小時）
 * 總長 28 小時，完整涵蓋 27 個整點與所有半小時、45 分時區。
 */
export function getNewYearWindow(targetYear: number): { startMs: number; endMs: number } {
  return {
    startMs: Date.UTC(targetYear - 1, 11, 31, 9, 0, 0),
    endMs: Date.UTC(targetYear, 0, 1, 13, 0, 0),
  };
}

/** 判斷目前真實時間是否處於全球跨年期間（Dec 31 09:00 UTC ~ Jan 1 13:00 UTC） */
export function isWithinNewYearWindow(nowMs: number): boolean {
  const targetYear = getTargetNewYear(nowMs);
  const { startMs, endMs } = getNewYearWindow(targetYear);
  return nowMs >= startMs && nowMs <= endMs;
}

/** 計算某時區進入目標新年 00:00:00 的 UTC 毫秒時間戳 */
export function getZoneMidnightUtcMs(offsetMinutes: number, targetYear: number): number {
  return Date.UTC(targetYear, 0, 1, 0, 0, 0) - offsetMinutes * 60_000;
}

/** 取得該時區於指定 UTC 毫秒時的狀態 */
export function getZoneState(
  offsetMinutes: number,
  displayUtcMs: number,
  targetYear: number,
): ZoneState {
  const midnightMs = getZoneMidnightUtcMs(offsetMinutes, targetYear);
  const diff = midnightMs - displayUtcMs;
  if (diff <= 0) return 'celebrated';
  if (diff <= 10 * 60_000) return 'countdown';
  return 'waiting';
}

/** 狀態文字與無色盲輔助符號 */
export function getZoneStateMeta(state: ZoneState): {
  label: string;
  shortLabel: string;
  symbol: string;
} {
  if (state === 'celebrated') {
    return { label: '已跨年・迎春', shortLabel: '迎春', symbol: '印' };
  }
  if (state === 'countdown') {
    return { label: '最後十分鐘', shortLabel: '倒數十分', symbol: '▲' };
  }
  return { label: '尚未跨年', shortLabel: '未至', symbol: '●' };
}

/** 依固定偏移計算當地日期與時間字串（避免受裝置時區或 DST 錯亂影響） */
export function formatOffsetDateTime(utcMs: number, offsetMinutes: number): {
  dateText: string;
  timeText: string;
  fullText: string;
  year: number;
} {
  const local = new Date(utcMs + offsetMinutes * 60_000);
  const year = local.getUTCFullYear();
  const month = String(local.getUTCMonth() + 1).padStart(2, '0');
  const day = String(local.getUTCDate()).padStart(2, '0');
  const hours = String(local.getUTCHours()).padStart(2, '0');
  const minutes = String(local.getUTCMinutes()).padStart(2, '0');
  const seconds = String(local.getUTCSeconds()).padStart(2, '0');
  return {
    year,
    dateText: `${year} 年 ${month} 月 ${day} 日`,
    timeText: `${hours}:${minutes}:${seconds}`,
    fullText: `${year}/${month}/${day} ${hours}:${minutes}:${seconds}`,
  };
}

/** 格式化倒數或已跨年經過的時間 */
export function formatDurationParts(diffMs: number): {
  days: number;
  hours: string;
  minutes: string;
  seconds: string;
  compact: string;
  human: string;
} {
  const abs = Math.max(0, Math.abs(diffMs));
  const totalSec = Math.floor(abs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hoursNum = Math.floor((totalSec % 86400) / 3600);
  const minutesNum = Math.floor((totalSec % 3600) / 60);
  const secondsNum = totalSec % 60;
  const hours = String(hoursNum).padStart(2, '0');
  const minutes = String(minutesNum).padStart(2, '0');
  const seconds = String(secondsNum).padStart(2, '0');

  return {
    days,
    hours,
    minutes,
    seconds,
    compact: days > 0 ? `${days} 天 ${hours}:${minutes}:${seconds}` : `${hours}:${minutes}:${seconds}`,
    human:
      days > 0
        ? `${days} 天 ${hoursNum} 小時 ${minutesNum} 分`
        : hoursNum > 0
          ? `${hoursNum} 小時 ${minutesNum} 分 ${secondsNum} 秒`
          : `${minutesNum} 分 ${secondsNum} 秒`,
  };
}

/**
 * 計算當前 displayUtcMs 下「太陽午夜／百鬼夜行前導隊伍」對應的地圖經度。
 * 當 displayUtcMs = 12/31 10:00 UTC → UTC+14 (+184°)，
 * 當 displayUtcMs = 01/01 12:00 UTC → UTC-12 (-179°)。
 */
export function getProcessionLongitude(displayUtcMs: number, targetYear: number): number {
  const midnightStart = Date.UTC(targetYear - 1, 11, 31, 10, 0, 0); // UTC+14
  const midnightEnd = Date.UTC(targetYear, 0, 1, 12, 0, 0); // UTC-12
  if (displayUtcMs <= midnightStart) return 184;
  if (displayUtcMs >= midnightEnd) return -179;
  const ratio = (displayUtcMs - midnightStart) / (midnightEnd - midnightStart);
  return 184 - ratio * (184 - -179);
}

/**
 * 將使用者真實裝置時區轉換為偏移分鐘數（東正西負）
 */
export function getUserOffsetMinutes(date: Date = new Date()): number {
  return -date.getTimezoneOffset();
}

export function formatOffsetMinutesLabel(offsetMinutes: number): string {
  const sign = offsetMinutes >= 0 ? '+' : '−';
  const abs = Math.abs(offsetMinutes);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return m === 0 ? `UTC${sign}${h}` : `UTC${sign}${h}:${String(m).padStart(2, '0')}`;
}
