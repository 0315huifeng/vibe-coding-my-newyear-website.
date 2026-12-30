import { useState, type FormEvent } from 'react';
import { ArrowUp, Sparkles, Trash2 } from 'lucide-react';
import {
  MAX_WISH_COUNT,
  MAX_WISH_LENGTH,
  countWishChars,
  formatWishDate,
  sliceWishChars,
  type WishItem,
} from '../utils/wishes';

interface WishStarSectionProps {
  wishes: WishItem[];
  onAddWish: (text: string) => WishItem | null;
  onDeleteWish: (id: string) => void;
  onGoToSky: (wishId: string) => void;
}

export function WishStarSection({
  wishes,
  onAddWish,
  onDeleteWish,
  onGoToSky,
}: WishStarSectionProps) {
  const [draft, setDraft] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastSubmittedId, setLastSubmittedId] = useState<string | null>(null);

  const charCount = countWishChars(draft);

  const handleChange = (value: string) => {
    const safe = sliceWishChars(value, MAX_WISH_LENGTH);
    setDraft(safe);
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) {
      setErrorMsg('請先寫下新年願望，不能送出空白內容。');
      return;
    }

    const created = onAddWish(trimmed);
    if (!created) {
      setErrorMsg('無法送出願望，請稍後再試。');
      return;
    }

    setDraft('');
    setErrorMsg(null);
    setLastSubmittedId(created.id);
  };

  return (
    <div
      id="wishes"
      aria-label="新年許願星"
      className="mt-5 border-t border-dashed border-[#1C1C1C]/45 pt-5 text-[#1C1C1C] dark:border-[#D9A441]/55 dark:text-[#F2E6CE]"
    >
      {/* 標題與數量 */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center border border-[#1C1C1C] bg-[#C73E3A] px-2 py-0.5 font-sans text-[11px] font-bold tracking-wider text-[#F2E6CE] dark:border-[#D9A441]">
            星祈｜許願
          </span>
          <h4 className="font-brush text-xl font-bold tracking-[0.12em] text-[#1C1C1C] dark:text-[#F2E6CE]">
            新年許願星
          </h4>
        </div>
        <span className="font-sans text-[11px] font-medium text-[#5F5147] tabular-nums dark:text-[#A6B2C2]">
          {wishes.length} / {MAX_WISH_COUNT} 顆
        </span>
      </div>

      <p className="mb-3 font-display text-xs leading-5 text-[#433A33] dark:text-[#D4CBB8]">
        寫下新年願望，它會化成金色星星飛到首頁夜空。
      </p>

      {/* 許願輸入框卡片 */}
      <div className="border-2 border-[#1C1C1C] bg-[#F8F0DF] p-3.5 shadow-[4px_4px_0_#1C1C1C] dark:border-[#D9A441] dark:bg-[#111D30] dark:shadow-[4px_4px_0_#070E1A]">
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
              <label
                htmlFor="wish-star-input"
                className="font-sans text-xs font-bold text-[#1C1C1C] dark:text-[#F2E6CE]"
              >
                寫下新年願望（最多 {MAX_WISH_LENGTH} 字）
              </label>
              <span
                aria-live="polite"
                className={`font-sans text-xs font-semibold tabular-nums ${
                  charCount >= MAX_WISH_LENGTH
                    ? 'text-[#C73E3A] dark:text-[#F6C478]'
                    : 'text-[#5F5147] dark:text-[#A6B2C2]'
                }`}
              >
                {charCount} / {MAX_WISH_LENGTH}
              </span>
            </div>

            <textarea
              id="wish-star-input"
              rows={2}
              value={draft}
              onChange={(e) => handleChange(e.target.value)}
              placeholder="例如：希望今年寫程式少踩雷、平安健康 ✨"
              className="w-full resize-none border-2 border-[#1C1C1C] bg-[#F2E6CE] px-3 py-2 font-display text-sm leading-6 text-[#1C1C1C] placeholder:text-[#7A6B5D] focus-visible:outline-[#C73E3A] dark:border-[#D9A441] dark:bg-[#17263D] dark:text-[#F2E6CE] dark:placeholder:text-[#8495AA]"
            />

            <div className="mt-1.5 space-y-0.5 font-sans text-[11px] leading-4 text-[#5F5147] dark:text-[#A6B2C2]">
              <p>請不要填寫電話、地址等個人資料。</p>
              <p>僅存在此瀏覽器，目前只有自己看得到。</p>
            </div>
          </div>

          {errorMsg && (
            <p
              role="alert"
              className="border-l-4 border-[#C73E3A] bg-[#C73E3A]/10 px-2.5 py-1.5 font-sans text-xs font-semibold text-[#9E2D2A] dark:bg-[#C73E3A]/20 dark:text-[#F8D0C8]"
            >
              {errorMsg}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="submit"
              className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap border-2 border-[#1C1C1C] bg-[#C73E3A] px-4 py-1.5 font-sans text-xs font-bold tracking-wider text-[#F2E6CE] shadow-[2px_2px_0_#1C1C1C] transition-colors hover:bg-[#9E2D2A] dark:border-[#D9A441] dark:shadow-[2px_2px_0_#070E1A]"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>送上夜空</span>
            </button>

            {lastSubmittedId && (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-wrap items-center gap-2"
              >
                <span className="font-sans text-xs font-semibold text-[#1F3A5F] dark:text-[#6FC7B8]">
                  已送上夜空！
                </span>
                <button
                  type="button"
                  onClick={() => onGoToSky(lastSubmittedId)}
                  className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 whitespace-nowrap border-2 border-[#1C1C1C] bg-[#F2E6CE] px-2.5 py-1 font-sans text-[11px] font-bold text-[#1C1C1C] transition-colors hover:bg-[#E6D7BA] dark:border-[#6FC7B8] dark:bg-[#1E314D] dark:text-[#F2E6CE] dark:hover:bg-[#253D61]"
                >
                  <span>回首頁看看</span>
                  <ArrowUp className="h-3 w-3 shrink-0" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </form>
      </div>

      {/* 已送出的許願星清單（可刪除） */}
      <div className="mt-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-ink-border/70 pb-1.5">
          <h5 className="font-sans text-xs font-bold tracking-wider text-[#1C1C1C] dark:text-[#F2E6CE]">
            已飛上夜空的願望（目前只有自己看得到）
          </h5>
          <span className="font-sans text-[11px] text-[#5F5147] dark:text-[#A6B2C2]">
            最多 {MAX_WISH_COUNT} 則
          </span>
        </div>

        {wishes.length === 0 ? (
          <p className="border border-dashed border-ink-border/80 px-3 py-3 text-center font-display text-xs text-[#5F5147] dark:text-[#A6B2C2]">
            夜空還很安靜，寫下今年第一個願望吧。
          </p>
        ) : (
          <ul className="max-h-52 space-y-2 overflow-y-auto pr-1">
            {wishes.map((wish) => (
              <li
                key={wish.id}
                className="flex items-start justify-between gap-2.5 border border-[#1C1C1C] bg-[#F8F0DF] px-3 py-2 shadow-[2px_2px_0_#1C1C1C] dark:border-[#324A6E] dark:bg-[#111D30] dark:shadow-[2px_2px_0_#070E1A]"
              >
                <div className="min-w-0 flex-1">
                  <p className="break-words whitespace-pre-wrap font-display text-xs leading-5 text-[#1C1C1C] dark:text-[#F2E6CE]">
                    <span
                      aria-hidden="true"
                      className="mr-1 inline-block text-[#D9A441]"
                    >
                      ★
                    </span>
                    {wish.text}
                  </p>
                  <p className="mt-0.5 font-sans text-[10px] text-[#5F5147] tabular-nums dark:text-[#A6B2C2]">
                    {formatWishDate(wish.createdAt)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onDeleteWish(wish.id);
                    if (lastSubmittedId === wish.id) setLastSubmittedId(null);
                  }}
                  aria-label={`刪除願望：${wish.text}`}
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-[#1C1C1C]/40 bg-[#F2E6CE] text-[#5F5147] transition-colors hover:border-[#C73E3A] hover:bg-[#C73E3A] hover:text-[#F2E6CE] dark:border-[#F2E6CE]/25 dark:bg-[#1E314D] dark:text-[#D4CBB8] dark:hover:bg-[#C73E3A] dark:hover:text-[#F2E6CE]"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
