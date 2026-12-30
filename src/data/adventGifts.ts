export type AdventGiftKind = 'snow' | 'tangyuan' | 'bell' | 'placeholder';

export interface AdventGift {
  /** 唯一識別碼，格式為 MMDD，例如 '1221' */
  id: string;
  month: number;
  day: number;
  /** 禮盒上顯示的日期文字 */
  dateLabel: string;
  /** 禮物名稱 */
  title: string;
  /** 簡短副標 */
  subtitle: string;
  /** 對應互動類型；新增禮物時可加入新類型或改寫 placeholder */
  kind: AdventGiftKind;
  /** 禮盒主色（平塗浮世繪配色） */
  boxColor: string;
  /** 緞帶配色 */
  ribbonColor: string;
  /** 禮盒圖章單字 */
  sealKanji: string;
  /** 介紹文字（未完成禮物亦可使用） */
  description: string;
}

/**
 * 12 月 21 日 ～ 12 月 31 日 跨年倒數日曆禮物清單
 *
 * 之後要加入其他日期的禮物，只要：
 * 1. 在下方對應日期的物件裡修改 title、subtitle、description，並把 kind 改成新的類型名稱。
 * 2. 若需專屬互動元件，在 AdventGiftGames.tsx 新增一個元件並於 CountdownAdventSection.tsx 的彈窗 switch 掛上。
 */
export const ADVENT_GIFTS: AdventGift[] = [
  {
    id: '1221',
    month: 12,
    day: 21,
    dateLabel: '12 / 21',
    title: '夜空飄雪',
    subtitle: '冬至・初雪降臨',
    kind: 'snow',
    boxColor: '#1F3A5F',
    ribbonColor: '#6FC7B8',
    sealKanji: '雪',
    description: '為首頁夜空披上靜謐的初雪，可隨時在這裡或首頁左下角自由開啟與關閉。',
  },
  {
    id: '1222',
    month: 12,
    day: 22,
    dateLabel: '12 / 22',
    title: '煮湯圓',
    subtitle: '冬至小食・暖心時刻',
    kind: 'tangyuan',
    boxColor: '#C73E3A',
    ribbonColor: '#D9A441',
    sealKanji: '圓',
    description: '鍋裡的湯圓慢慢滾熟了！等湯圓浮上水面時點選它，把它撈進陶碗裡吧。',
  },
  {
    id: '1223',
    month: 12,
    day: 23,
    dateLabel: '12 / 23',
    title: '禮物準備中',
    subtitle: '妖怪工坊趕製中',
    kind: 'placeholder',
    boxColor: '#2E507D',
    ribbonColor: '#E6D7BA',
    sealKanji: '待',
    description: '這份禮物正在妖怪工坊細心包裝中，敬請期待之後揭曉！',
  },
  {
    id: '1224',
    month: 12,
    day: 24,
    dateLabel: '12 / 24',
    title: '禮物準備中',
    subtitle: '平安夜・紙鶴封緘',
    kind: 'placeholder',
    boxColor: '#4A3A59',
    ribbonColor: '#D9A441',
    sealKanji: '待',
    description: '這份禮物正在妖怪工坊細心包裝中，敬請期待之後揭曉！',
  },
  {
    id: '1225',
    month: 12,
    day: 25,
    dateLabel: '12 / 25',
    title: '禮物準備中',
    subtitle: '冬日小札籌備中',
    kind: 'placeholder',
    boxColor: '#2F6F65',
    ribbonColor: '#F2E6CE',
    sealKanji: '待',
    description: '這份禮物正在妖怪工坊細心包裝中，敬請期待之後揭曉！',
  },
  {
    id: '1226',
    month: 12,
    day: 26,
    dateLabel: '12 / 26',
    title: '禮物準備中',
    subtitle: '木版雕琢中',
    kind: 'placeholder',
    boxColor: '#7A4A2E',
    ribbonColor: '#6FC7B8',
    sealKanji: '待',
    description: '這份禮物正在妖怪工坊細心包裝中，敬請期待之後揭曉！',
  },
  {
    id: '1227',
    month: 12,
    day: 27,
    dateLabel: '12 / 27',
    title: '禮物準備中',
    subtitle: '墨色調配中',
    kind: 'placeholder',
    boxColor: '#1F3A5F',
    ribbonColor: '#D9A441',
    sealKanji: '待',
    description: '這份禮物正在妖怪工坊細心包裝中，敬請期待之後揭曉！',
  },
  {
    id: '1228',
    month: 12,
    day: 28,
    dateLabel: '12 / 28',
    title: '禮物準備中',
    subtitle: '歲末大掃除',
    kind: 'placeholder',
    boxColor: '#8E3531',
    ribbonColor: '#F2E6CE',
    sealKanji: '待',
    description: '這份禮物正在妖怪工坊細心包裝中，敬請期待之後揭曉！',
  },
  {
    id: '1229',
    month: 12,
    day: 29,
    dateLabel: '12 / 29',
    title: '禮物準備中',
    subtitle: '燈籠糊紙中',
    kind: 'placeholder',
    boxColor: '#2E507D',
    ribbonColor: '#D9A441',
    sealKanji: '待',
    description: '這份禮物正在妖怪工坊細心包裝中，敬請期待之後揭曉！',
  },
  {
    id: '1230',
    month: 12,
    day: 30,
    dateLabel: '12 / 30',
    title: '禮物準備中',
    subtitle: '前夜整裝中',
    kind: 'placeholder',
    boxColor: '#3B4C5E',
    ribbonColor: '#6FC7B8',
    sealKanji: '待',
    description: '這份禮物正在妖怪工坊細心包裝中，敬請期待之後揭曉！',
  },
  {
    id: '1231',
    month: 12,
    day: 31,
    dateLabel: '12 / 31',
    title: '除夜之鐘',
    subtitle: '歲末壓軸・敲響新年',
    kind: 'bell',
    boxColor: '#C73E3A',
    ribbonColor: '#F6C478',
    sealKanji: '鐘',
    description: '敲下 9 響除夜之鐘，每一下送走一件今年的煩惱，迎來清朗的新年祝福。',
  },
];

export interface TangyuanSpec {
  id: number;
  label: string;
  fill: string;
  blush: string;
  /** 鍋內水平位置（百分比） */
  potX: number;
  /** 上浮週期秒數 */
  cycleSec: number;
  /** 上浮相位偏移（秒） */
  phaseSec: number;
}

export const TANGYUAN_SPECS: TangyuanSpec[] = [
  { id: 1, label: '白玉芝麻湯圓', fill: '#F8F0DF', blush: '#E6D5B8', potX: 18, cycleSec: 5.2, phaseSec: 0.4 },
  { id: 2, label: '紅麴花生湯圓', fill: '#F3B4A8', blush: '#E28A7B', potX: 34, cycleSec: 4.6, phaseSec: 1.8 },
  { id: 3, label: '抹茶清香湯圓', fill: '#A8D2C5', blush: '#6FC7B8', potX: 50, cycleSec: 5.8, phaseSec: 0.9 },
  { id: 4, label: '白玉甜豆湯圓', fill: '#FAF4E8', blush: '#E2D2B8', potX: 66, cycleSec: 4.9, phaseSec: 2.5 },
  { id: 5, label: '琥珀薑汁湯圓', fill: '#F2CC86', blush: '#D9A441', potX: 80, cycleSec: 5.5, phaseSec: 1.2 },
  { id: 6, label: '朱櫻小湯圓', fill: '#E89B93', blush: '#C73E3A', potX: 42, cycleSec: 4.4, phaseSec: 3.1 },
];

export const JOYA_WORRIES: string[] = [
  '熬夜追進度與解不完的 Bug',
  '還沒讀完的書單與拖延症',
  '偶爾冒出來的自我懷疑',
  '錯過末班車與忘帶雨傘的慌張',
  '總是讓人糾結的午餐選擇題',
  '不小心打結的耳機線與雜念',
  '太在意別人的目光與過度比較',
  '沒說出口的遺憾與小誤會',
  '這一年累積的所有疲憊與不安',
];

export const OPENED_GIFTS_STORAGE_KEY = 'hyakki_advent_opened_v1';
export const HERO_SNOW_STORAGE_KEY = 'hyakki_hero_snow_v1';

export interface EffectiveDateInfo {
  month: number;
  day: number;
  isTestMode: boolean;
  /** 測試模式顯示文字，例如 '12 月 31 日' */
  displayLabel: string;
  /** 1 月 1 日以後（1～11 月）全部禮盒皆可拆 */
  allUnlocked: boolean;
}

export type GiftAvailability = 'locked' | 'today' | 'missed' | 'unlocked-after-ny';

/** 解析網址 ?day=MMDD 參數（支援 0101～1231） */
export function parseTestDayParam(search: string): { month: number; day: number } | null {
  try {
    const params = new URLSearchParams(search);
    const raw = params.get('day')?.trim();
    if (!raw || !/^\d{4}$/.test(raw)) return null;
    const month = Number.parseInt(raw.slice(0, 2), 10);
    const day = Number.parseInt(raw.slice(2, 4), 10);
    if (month < 1 || month > 12) return null;
    const maxDays = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
    if (day < 1 || day > maxDays) return null;
    return { month, day };
  } catch {
    return null;
  }
}

export function getEffectiveCalendarDate(search: string): EffectiveDateInfo {
  const test = parseTestDayParam(search);
  if (test) {
    return {
      month: test.month,
      day: test.day,
      isTestMode: true,
      displayLabel: `${test.month} 月 ${test.day} 日`,
      allUnlocked: test.month !== 12,
    };
  }

  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  return {
    month,
    day,
    isTestMode: false,
    displayLabel: `${month} 月 ${day} 日`,
    allUnlocked: month !== 12,
  };
}

export function getGiftAvailability(
  gift: AdventGift,
  dateInfo: EffectiveDateInfo,
): GiftAvailability {
  if (dateInfo.allUnlocked) return 'unlocked-after-ny';
  if (dateInfo.month === 12) {
    if (dateInfo.day === gift.day) return 'today';
    if (dateInfo.day > gift.day) return 'missed';
  }
  return 'locked';
}

export function loadOpenedGifts(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(OPENED_GIFTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(ADVENT_GIFTS.map((g) => g.id));
    return parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id));
  } catch {
    return [];
  }
}

export function saveOpenedGifts(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(OPENED_GIFTS_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // 忽略儲存空間或隱私模式限制
  }
}

export function loadSnowPref(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(HERO_SNOW_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveSnowPref(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(HERO_SNOW_STORAGE_KEY, enabled ? '1' : '0');
  } catch {
    // 忽略儲存限制
  }
}
