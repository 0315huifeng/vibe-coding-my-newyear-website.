/**
 * 百鬼新年籤 — 原創江戶浮世繪平塗 SVG 插圖集
 * 不沿用現代動漫角色，採粗細不一墨線＋平塗色塊。
 */

export function FoxKeeperSvg({ mood = 'neutral' }: { mood?: 'neutral' | 'happy' | 'laugh' | 'dim' }) {
  return (
    <svg
      viewBox="0 0 110 110"
      className="h-20 w-20 shrink-0 sm:h-24 sm:w-24"
      role="img"
      aria-label="狐狸籤守"
    >
      {/* 淡背景圓 */}
      <circle
        cx="55"
        cy="56"
        r="46"
        fill={mood === 'happy' ? '#6FC7B8' : mood === 'dim' ? '#1F3A5F' : '#E6D7BA'}
        opacity={mood === 'dim' ? '0.55' : '0.42'}
      />

      {/* 雙耳（朱紅耳內） */}
      <path d="M32 46 L26 14 L46 34 Z" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M33 41 L30 22 L42 35 Z" fill="#C73E3A" />
      <path d="M78 46 L84 14 L64 34 Z" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M77 41 L80 22 L68 35 Z" fill="#C73E3A" />

      {/* 狐狸頭型 */}
      <path
        d="M24 54 Q26 32 55 32 Q84 32 86 54 Q84 72 55 82 Q26 72 24 54 Z"
        fill="#F2E6CE"
        stroke="#1C1C1C"
        strokeWidth="2.4"
      />

      {/* 朱紅隈取眼紋 */}
      <path d="M30 50 L42 54" stroke="#C73E3A" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M80 50 L68 54" stroke="#C73E3A" strokeWidth="2.2" strokeLinecap="round" />

      {/* 表情變化 */}
      {mood === 'laugh' ? (
        <>
          <path d="M37 54 Q42 48 47 54" fill="none" stroke="#1C1C1C" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M63 54 Q68 48 73 54" fill="none" stroke="#1C1C1C" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M47 68 Q55 76 63 68" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="1.6" />
        </>
      ) : mood === 'happy' ? (
        <>
          <path d="M37 55 Q42 50 47 55" fill="none" stroke="#1C1C1C" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M63 55 Q68 50 73 55" fill="none" stroke="#1C1C1C" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M48 69 Q55 73 62 69" fill="none" stroke="#1C1C1C" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="42" cy="54" r="3" fill="#1C1C1C" />
          <circle cx="68" cy="54" r="3" fill="#1C1C1C" />
          <path d="M49 69 Q55 71 61 69" fill="none" stroke="#1C1C1C" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {/* 小鼻頭 */}
      <circle cx="55" cy="64" r="2.8" fill="#1C1C1C" />

      {/* 神社朱紅圍兜與紙垂領 */}
      <path d="M34 80 Q55 96 76 80 L80 98 Q55 106 30 98 Z" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="2.2" />
      <circle cx="55" cy="86" r="5" fill="#D9A441" stroke="#1C1C1C" strokeWidth="1.6" />
    </svg>
  );
}

/** 繪馬四類別代表妖怪 & 籤紙守護妖怪小插圖 */
export function YokaiBadgeSvg({ id, className = 'h-14 w-14' }: { id: string; className?: string }) {
  switch (id) {
    case 'study':
    case 'brush':
      // 筆妖
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect x="33" y="14" width="14" height="36" rx="3" fill="#D9A441" stroke="#1C1C1C" strokeWidth="2.2" />
          <path d="M32 48 L48 48 L40 70 Z" fill="#1F3A5F" stroke="#1C1C1C" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M37 60 L40 70 L43 60 Z" fill="#C73E3A" />
          <circle cx="37" cy="28" r="2.2" fill="#1C1C1C" />
          <circle cx="43" cy="28" r="2.2" fill="#1C1C1C" />
          <path d="M37 36 Q40 39 43 36" fill="none" stroke="#1C1C1C" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M22 22 L33 28 M58 22 L47 28" stroke="#1C1C1C" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'love':
    case 'fox':
      // 狐狸
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M22 34 L18 12 L34 26 Z" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2.2" />
          <path d="M58 34 L62 12 L46 26 Z" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2.2" />
          <path d="M18 42 Q20 24 40 24 Q60 24 62 42 Q58 58 40 66 Q22 58 18 42 Z" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2.4" />
          <path d="M24 38 L32 41 M56 38 L48 41" stroke="#C73E3A" strokeWidth="2" strokeLinecap="round" />
          <circle cx="31" cy="43" r="2.2" fill="#1C1C1C" />
          <circle cx="49" cy="43" r="2.2" fill="#1C1C1C" />
          <circle cx="40" cy="52" r="2.4" fill="#1C1C1C" />
        </svg>
      );
    case 'health':
    case 'kappa':
      // 河童
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <ellipse cx="40" cy="22" rx="16" ry="6" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2" />
          <ellipse cx="40" cy="22" rx="10" ry="3.2" fill="#6FC7B8" />
          <path d="M18 46 Q18 24 40 24 Q62 24 62 46 Q62 66 40 66 Q18 66 18 46 Z" fill="#6FC7B8" stroke="#1C1C1C" strokeWidth="2.4" />
          <circle cx="31" cy="43" r="2.8" fill="#1C1C1C" />
          <circle cx="49" cy="43" r="2.8" fill="#1C1C1C" />
          <path d="M33 52 L40 58 L47 52 Z" fill="#D9A441" stroke="#1C1C1C" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case 'guitar':
      // 六弦付喪神
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect x="46" y="10" width="8" height="32" rx="1" fill="#1F3A5F" stroke="#1C1C1C" strokeWidth="2" transform="rotate(24 50 26)" />
          <path
            d="M24 38 C16 44, 14 60, 26 68 C38 76, 56 68, 56 54 C56 44, 48 38, 42 36 C38 30, 29 31, 24 38 Z"
            fill="#D9A441"
            stroke="#1C1C1C"
            strokeWidth="2.4"
          />
          <circle cx="37" cy="54" r="6.5" fill="#1C1C1C" />
          <circle cx="35" cy="46" r="2.2" fill="#1C1C1C" />
          <circle cx="43" cy="47" r="2.2" fill="#1C1C1C" />
        </svg>
      );
    case 'kasa':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M12 42 Q40 8 68 42 L58 46 L48 42 L40 48 L32 42 L22 46 Z" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="2.2" />
          <line x1="40" y1="45" x2="40" y2="68" stroke="#1C1C1C" strokeWidth="3.2" />
          <ellipse cx="40" cy="30" rx="6" ry="5" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="1.6" />
          <circle cx="40" cy="30" r="2.4" fill="#1C1C1C" />
          <rect x="31" y="67" width="18" height="5" fill="#D9A441" stroke="#1C1C1C" strokeWidth="1.6" />
        </svg>
      );
    case 'chochin':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect x="28" y="14" width="24" height="6" fill="#1C1C1C" />
          <ellipse cx="40" cy="42" rx="22" ry="24" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2.4" />
          <circle cx="32" cy="34" r="3" fill="#1C1C1C" />
          <circle cx="48" cy="34" r="3" fill="#1C1C1C" />
          <path d="M26 48 Q40 58 54 48 Q40 40 26 48 Z" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="1.8" />
          <rect x="30" y="62" width="20" height="5" fill="#1C1C1C" />
        </svg>
      );
    case 'abacus':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect x="16" y="22" width="48" height="38" rx="3" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2.4" />
          <line x1="16" y1="35" x2="64" y2="35" stroke="#1C1C1C" strokeWidth="2" />
          <ellipse cx="28" cy="29" rx="4.5" ry="3" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="1.2" />
          <ellipse cx="52" cy="29" rx="4.5" ry="3" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="1.2" />
          <circle cx="30" cy="46" r="2.8" fill="#1C1C1C" />
          <circle cx="50" cy="46" r="2.8" fill="#1C1C1C" />
          <path d="M36 53 Q40 56 44 53" fill="none" stroke="#1C1C1C" strokeWidth="1.8" />
        </svg>
      );
    case 'drum':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <ellipse cx="40" cy="42" rx="24" ry="20" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="2.4" />
          <ellipse cx="40" cy="42" rx="16" ry="13" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2" />
          <circle cx="34" cy="40" r="2.4" fill="#1C1C1C" />
          <circle cx="46" cy="40" r="2.4" fill="#1C1C1C" />
          <path d="M36 47 Q40 51 44 47" fill="none" stroke="#1C1C1C" strokeWidth="1.8" />
        </svg>
      );
    case 'pot':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M18 36 H62 L58 60 Q40 68 22 60 Z" fill="#1F3A5F" stroke="#1C1C1C" strokeWidth="2.4" />
          <path d="M16 36 Q40 22 64 36 Z" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="2.2" />
          <circle cx="32" cy="48" r="2.5" fill="#F2E6CE" />
          <circle cx="48" cy="48" r="2.5" fill="#F2E6CE" />
          <path d="M36 55 Q40 58 44 55" fill="none" stroke="#F2E6CE" strokeWidth="1.8" />
        </svg>
      );
    case 'momen':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M14 48 Q28 24 44 38 Q56 48 68 24 L66 40 Q52 60 36 46 Q24 38 14 58 Z" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2.2" />
          <circle cx="28" cy="40" r="2.2" fill="#1C1C1C" />
          <circle cx="35" cy="42" r="2.2" fill="#1C1C1C" />
        </svg>
      );
    case 'nurikabe':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <path d="M22 18 L58 16 L60 66 L20 66 Z" fill="#D9CCB4" stroke="#1C1C1C" strokeWidth="2.4" />
          <line x1="30" y1="34" x2="36" y2="34" stroke="#1C1C1C" strokeWidth="2.6" />
          <line x1="44" y1="33" x2="50" y2="33" stroke="#1C1C1C" strokeWidth="2.6" />
          <line x1="35" y1="46" x2="45" y2="46" stroke="#1C1C1C" strokeWidth="2" />
        </svg>
      );
    default:
      // 絡繰機巧怪
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <circle cx="40" cy="42" r="20" fill="#6FC7B8" stroke="#1C1C1C" strokeWidth="2.4" />
          <rect x="36" y="13" width="8" height="10" fill="#D9A441" stroke="#1C1C1C" strokeWidth="1.8" />
          <rect x="36" y="61" width="8" height="10" fill="#D9A441" stroke="#1C1C1C" strokeWidth="1.8" />
          <circle cx="40" cy="42" r="11" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2" />
          <circle cx="35" cy="40" r="2.2" fill="#1C1C1C" />
          <circle cx="45" cy="40" r="2.2" fill="#1C1C1C" />
          <path d="M36 47 H44" stroke="#C73E3A" strokeWidth="2" />
        </svg>
      );
  }
}

/** 木製籤筒付喪神 SVG（有眼睛與嘴巴，口中會吐出籤棒） */
export function CylinderYokaiSvg({
  progress,
  stickPopped,
  offsetX,
}: {
  progress: number;
  stickPopped: boolean;
  offsetX: number;
}) {
  const tilt = Math.max(-20, Math.min(20, offsetX * 0.4));
  const wispCount = progress >= 75 ? 4 : progress >= 45 ? 3 : progress >= 20 ? 2 : 1;

  return (
    <svg
      viewBox="0 0 220 220"
      className="mx-auto block h-52 w-52 select-none touch-none"
      role="img"
      aria-label="有眼睛和嘴巴的木製籤筒付喪神"
    >
      {/* 鬼火隨著搖晃進度漸漸聚集 */}
      {[
        { cx: 42, cy: 138, show: wispCount >= 1 },
        { cx: 178, cy: 126, show: wispCount >= 2 },
        { cx: 56, cy: 66, show: wispCount >= 3 },
        { cx: 168, cy: 68, show: wispCount >= 4 },
      ].map((w, i) =>
        w.show ? (
          <g key={i} transform={`translate(${w.cx}, ${w.cy})`}>
            <g className="anim-wisp-orbit">
              <path
                d="M0 -14 C-4 -6 -10 2 -6 10 C-2 15 4 15 7 9 C11 2 4 -6 0 -14 Z"
                fill="#6FC7B8"
                stroke="#1C1C1C"
                strokeWidth="1.6"
              />
              <circle cx="0" cy="4" r="2.6" fill="#F2E6CE" />
            </g>
          </g>
        ) : null,
      )}

      {/* 籤筒本體（隨拖曳左右傾斜） */}
      <g transform={`translate(${110 + offsetX * 0.45}, 122) rotate(${tilt})`}>
        {/* 跳出的一支籤 */}
        {stickPopped && (
          <g transform="translate(0, -68)">
            <g className="anim-stick-pop">
              <rect x="-6" y="-44" width="12" height="58" rx="1" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2.2" />
              <rect x="-6" y="-44" width="12" height="12" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="1.4" />
              <line x1="0" y1="-26" x2="0" y2="-4" stroke="#1C1C1C" strokeWidth="1.2" strokeDasharray="3 3" />
            </g>
          </g>
        )}

        {/* 六角木筒蓋頂 */}
        <polygon points="-40,-58 40,-58 46,-46 -46,-46" fill="#8C5E3C" stroke="#1C1C1C" strokeWidth="2.6" />
        <ellipse cx="0" cy="-58" rx="9" ry="4" fill="#1C1C1C" />

        {/* 木筒主體 */}
        <rect x="-46" y="-46" width="92" height="114" rx="4" fill="#C89B6E" stroke="#1C1C1C" strokeWidth="2.6" />
        {/* 木紋邊面 */}
        <line x1="-22" y1="-46" x2="-22" y2="68" stroke="#1C1C1C" strokeWidth="1.5" opacity="0.45" />
        <line x1="22" y1="-46" x2="22" y2="68" stroke="#1C1C1C" strokeWidth="1.5" opacity="0.45" />

        {/* 朱紅箍帶 */}
        <rect x="-46" y="42" width="92" height="12" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="2" />

        {/* 付喪神雙眼 */}
        <ellipse cx="-16" cy="-10" rx="8.5" ry="9" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2" />
        <ellipse cx="16" cy="-10" rx="8.5" ry="9" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2" />
        <circle cx={-16 + tilt * 0.12} cy="-10" r="3.6" fill="#1C1C1C" />
        <circle cx={16 + tilt * 0.12} cy="-10" r="3.6" fill="#1C1C1C" />

        {/* 張大的嘴巴 */}
        <path
          d={
            stickPopped
              ? 'M-16 14 Q0 32 16 14 Q0 8 -16 14 Z'
              : 'M-14 16 Q0 28 14 16 Q0 12 -14 16 Z'
          }
          fill="#1C1C1C"
          stroke="#1C1C1C"
          strokeWidth="1.8"
        />
        <rect x="-10" y="15" width="20" height="4" fill="#F2E6CE" opacity="0.85" />

        {/* 底座 */}
        <rect x="-50" y="64" width="100" height="10" rx="2" fill="#8C5E3C" stroke="#1C1C1C" strokeWidth="2.4" />
      </g>
    </svg>
  );
}

/** 單枚朱紅筊杯（清楚區分平面 vs 凸面） */
export function JiaobeiBlockSvg({
  face,
  label,
}: {
  face: 'flat' | 'convex';
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <svg
        viewBox="0 0 110 64"
        className="h-16 w-28"
        role="img"
        aria-label={`筊杯：${label}`}
      >
        {face === 'flat' ? (
          // 平面：米白平坦木芯＋朱紅外緣
          <g>
            <path
              d="M12 42 Q55 6 98 42 Q55 58 12 42 Z"
              fill="#C73E3A"
              stroke="#1C1C1C"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <path
              d="M18 41 Q55 13 92 41 Q55 52 18 41 Z"
              fill="#F2E6CE"
              stroke="#1C1C1C"
              strokeWidth="1.6"
            />
            {/* 木紋線條表示平坦切面 */}
            <line x1="34" y1="38" x2="76" y2="38" stroke="#1C1C1C" strokeWidth="1" opacity="0.35" />
            <text
              x="55"
              y="40"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#1C1C1C"
              className="font-sans"
            >
              平
            </text>
          </g>
        ) : (
          // 凸面：全朱紅拱起背面＋弧紋
          <g>
            <path
              d="M12 42 Q55 4 98 42 Q55 60 12 42 Z"
              fill="#C73E3A"
              stroke="#1C1C1C"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M26 35 Q55 15 84 35"
              fill="none"
              stroke="#F2E6CE"
              strokeWidth="2"
              strokeDasharray="4 3"
              opacity="0.7"
            />
            <text
              x="55"
              y="43"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#F2E6CE"
              className="font-sans"
            >
              凸
            </text>
          </g>
        )}
      </svg>
      <span className="font-sans text-xs font-bold text-[#F2E6CE]">{label}</span>
    </div>
  );
}
