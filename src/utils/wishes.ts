export interface WishItem {
  id: string;
  text: string;
  createdAt: number;
  slotIndex: number;
}

export const WISH_STORAGE_KEY = 'hyakki_new_year_wishes_v1';
export const MAX_WISH_LENGTH = 40;
export const MAX_WISH_COUNT = 20;

export interface StarSlot {
  left: number; // percentage inside hero canvas
  top: number;  // percentage inside hero canvas
  size: number; // px
}

/**
 * 桌機版 20 顆許願星安全座標（全部位於開闊的普魯士藍夜空，
 * 絕不遮擋左側骸骨、右上直書標題「小捲毛」、紅富士、巨浪與左下按鈕）
 */
export const SAFE_DESKTOP_STAR_SLOTS: StarSlot[] = [
  // 中右廣闊夜空（skull 右緣 39% ～ 標題左緣 81%，top 5% ～ 29%，完全避開下方紅富士）
  { left: 46, top: 8, size: 22 },
  { left: 55, top: 13, size: 20 },
  { left: 64, top: 7, size: 23 },
  { left: 73, top: 12, size: 19 },
  { left: 43, top: 18, size: 19 },
  { left: 51, top: 22, size: 21 },
  { left: 60, top: 20, size: 20 },
  { left: 69, top: 21, size: 20 },
  { left: 77, top: 19, size: 18 },
  { left: 48, top: 28, size: 18 },
  { left: 57, top: 27, size: 19 },
  { left: 66, top: 28, size: 18 },
  { left: 42, top: 9, size: 18 },
  { left: 59, top: 6, size: 19 },
  { left: 70, top: 6, size: 18 },
  { left: 79, top: 7, size: 18 },
  // 左上角乾淨夜空（遠離骸骨）
  { left: 5, top: 9, size: 20 },
  { left: 12, top: 14, size: 18 },
  { left: 6, top: 22, size: 19 },
  { left: 14, top: 26, size: 18 },
];

/** 手機版 20 顆許願星安全座標（避開右上標題與副標、下方放大紅富士與骸骨） */
export const SAFE_MOBILE_STAR_SLOTS: StarSlot[] = [
  { left: 10, top: 5, size: 19 },
  { left: 24, top: 6, size: 17 },
  { left: 38, top: 5, size: 20 },
  { left: 52, top: 6, size: 18 },
  { left: 64, top: 5, size: 18 },
  { left: 68, top: 13, size: 17 },
  { left: 70, top: 20, size: 17 },
  { left: 66, top: 26, size: 16 },
  { left: 72, top: 31, size: 16 },
  { left: 60, top: 13, size: 16 },
  { left: 16, top: 10, size: 16 },
  { left: 32, top: 10, size: 16 },
  { left: 48, top: 10, size: 16 },
  { left: 82, top: 36, size: 16 },
  { left: 91, top: 39, size: 15 },
  { left: 6, top: 14, size: 16 },
  { left: 8, top: 23, size: 16 },
  { left: 7, top: 32, size: 15 },
  { left: 59, top: 20, size: 15 },
  { left: 56, top: 8, size: 15 },
];

function getGraphemes(text: string): string[] {
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    const seg = new Intl.Segmenter('zh-Hant', { granularity: 'grapheme' });
    return Array.from(seg.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

/** 正確計算繁體中文與 emoji 的可視字數 */
export function countWishChars(text: string): number {
  return getGraphemes(text).length;
}

/** 安全截斷字串，不拆裂多字節 emoji */
export function sliceWishChars(text: string, max = MAX_WISH_LENGTH): string {
  const parts = getGraphemes(text);
  if (parts.length <= max) return text;
  return parts.slice(0, max).join('');
}

/** 為新願望挑選未使用的安全夜空星位 */
export function pickNextSlotIndex(existing: WishItem[]): number {
  const used = new Set(existing.map((w) => w.slotIndex));
  for (let i = 0; i < MAX_WISH_COUNT; i += 1) {
    if (!used.has(i)) return i;
  }
  return existing.length % MAX_WISH_COUNT;
}

export function loadWishes(): WishItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(WISH_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is WishItem =>
          item !== null &&
          typeof item === 'object' &&
          typeof item.id === 'string' &&
          typeof item.text === 'string' &&
          item.text.trim().length > 0 &&
          typeof item.createdAt === 'number' &&
          typeof item.slotIndex === 'number',
      )
      .slice(0, MAX_WISH_COUNT)
      .map((item) => ({
        ...item,
        text: sliceWishChars(item.text, MAX_WISH_LENGTH),
        slotIndex: Math.abs(Math.floor(item.slotIndex)) % MAX_WISH_COUNT,
      }));
  } catch {
    return [];
  }
}

export function saveWishes(wishes: WishItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      WISH_STORAGE_KEY,
      JSON.stringify(wishes.slice(0, MAX_WISH_COUNT)),
    );
  } catch {
    // 忽略隱私模式或儲存空間不足例外
  }
}

export function formatWishDate(ts: number): string {
  try {
    return new Intl.DateTimeFormat('zh-Hant-TW', {
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date(ts));
  } catch {
    return '';
  }
}
