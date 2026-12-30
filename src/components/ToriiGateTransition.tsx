/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ToriiPhase = 'idle' | 'appearing' | 'opening';

interface ToriiGateTransitionProps {
  phase: ToriiPhase;
}

/**
 * 切換為暗色模式（逢魔時）專屬轉場：
 * 1. 朱紅鳥居與神門浮現（背景漸轉黃昏暮色）
 * 2. 背後切換為深色模式後，神門向左右敞開、鳥居微放大淡出，迎來百鬼夜行
 */
export function ToriiGateTransition({ phase }: ToriiGateTransitionProps) {
  if (phase === 'idle') return null;

  const isOpening = phase === 'opening';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[60] flex items-center justify-center overflow-hidden transition-opacity duration-500 ease-out ${
        isOpening ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* 兩扇神門（關閉時遮蔽，開啟時向左右分開露出深色世界） */}
      <div className="absolute inset-0 flex">
        <div
          className={`relative h-full w-1/2 border-r-2 border-[#e0a756] bg-[#1b1620] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpening ? '-translate-x-full' : 'translate-x-0'
          }`}
          style={{
            backgroundImage:
              'repeating-linear-gradient(to right, transparent 0px, transparent 58px, rgba(224,167,86,0.14) 58px, rgba(224,167,86,0.14) 60px), repeating-linear-gradient(to bottom, transparent 0px, transparent 88px, rgba(224,167,86,0.1) 88px, rgba(224,167,86,0.1) 90px)',
          }}
        >
          {/* 左門環 */}
          <div className="absolute right-6 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full border-2 border-[#e0a756]/80 bg-[#2a1c1a] shadow-[0_0_16px_rgba(224,167,86,0.28)]" />
        </div>

        <div
          className={`relative h-full w-1/2 border-l-2 border-[#e0a756] bg-[#1b1620] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpening ? 'translate-x-full' : 'translate-x-0'
          }`}
          style={{
            backgroundImage:
              'repeating-linear-gradient(to right, transparent 0px, transparent 58px, rgba(224,167,86,0.14) 58px, rgba(224,167,86,0.14) 60px), repeating-linear-gradient(to bottom, transparent 0px, transparent 88px, rgba(224,167,86,0.1) 88px, rgba(224,167,86,0.1) 90px)',
          }}
        >
          {/* 右門環 */}
          <div className="absolute left-6 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full border-2 border-[#e0a756]/80 bg-[#2a1c1a] shadow-[0_0_16px_rgba(224,167,86,0.28)]" />
        </div>
      </div>

      {/* 門縫透出的金紅暮光 */}
      <div
        className={`absolute inset-y-0 left-1/2 w-24 -translate-x-1/2 transition-opacity duration-500 ${
          isOpening ? 'opacity-0' : 'opacity-90'
        }`}
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(246, 186, 102, 0.55) 0%, rgba(224, 106, 75, 0.25) 45%, transparent 75%)',
        }}
      />

      {/* 朱紅鳥居（隨神門敞開略微放大並淡出，營造穿門而入的感受） */}
      <div
        className={`relative z-10 flex flex-col items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpening ? 'scale-110 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <svg
          viewBox="0 0 360 300"
          className="h-[min(62vh,340px)] w-[min(86vw,420px)] drop-shadow-[0_12px_36px_rgba(0,0,0,0.55)]"
        >
          {/* 上層笠木（微翹屋頂） */}
          <path
            d="M12 36 Q180 62 348 36 L342 52 Q180 76 18 52 Z"
            fill="#1e1718"
          />
          <path
            d="M22 50 Q180 74 338 50 L334 66 Q180 88 26 66 Z"
            fill="#a92f22"
          />

          {/* 額束（中央牌匾） */}
          <rect x="160" y="66" width="40" height="42" rx="2" fill="#1e1718" stroke="#e0a756" strokeWidth="2.5" />
          <text
            x="180"
            y="95"
            textAnchor="middle"
            fill="#f5dfb0"
            fontSize="22"
            fontFamily="'Noto Serif TC', serif"
            fontWeight="600"
          >
            夜
          </text>

          {/* 貫木（下橫樑） */}
          <rect x="44" y="102" width="272" height="16" rx="2" fill="#9b2c20" />
          {/* 契木（兩端黑楔） */}
          <rect x="76" y="99" width="22" height="22" fill="#1e1718" />
          <rect x="262" y="99" width="22" height="22" fill="#1e1718" />

          {/* 左柱與右柱 */}
          <path d="M88 68 L108 68 L102 280 L78 280 Z" fill="#a92f22" />
          <path d="M252 68 L272 68 L282 280 L258 280 Z" fill="#a92f22" />
          {/* 柱礎石座 */}
          <rect x="72" y="272" width="36" height="16" rx="2" fill="#1e1718" />
          <rect x="252" y="272" width="36" height="16" rx="2" fill="#1e1718" />

          {/* 注連繩與紙垂 */}
          <path
            d="M104 118 Q180 142 256 118"
            fill="none"
            stroke="#d8b67b"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d="M138 128 L134 140 L141 142 L137 154 L145 140 L139 138 L143 128 Z" fill="#f7eedc" />
          <path d="M222 128 L218 140 L225 142 L221 154 L229 140 L223 138 L227 128 Z" fill="#f7eedc" />

          {/* 兩團狐火在鳥居旁亮起 */}
          <circle cx="52" cy="186" r="7" fill="#f5c678" opacity="0.9" />
          <circle cx="52" cy="186" r="14" fill="#e06a4b" opacity="0.32" />
          <circle cx="308" cy="176" r="6" fill="#f5c678" opacity="0.9" />
          <circle cx="308" cy="176" r="13" fill="#e06a4b" opacity="0.32" />
        </svg>

        <p className="mt-2 font-display text-base tracking-[0.35em] text-[#f5dfb0] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
          逢魔時刻
        </p>
      </div>
    </div>
  );
}
