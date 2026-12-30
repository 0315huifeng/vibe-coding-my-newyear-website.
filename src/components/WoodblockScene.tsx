/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface WoodblockSceneProps {
  /** 印刷階段：0=空白和紙, 1=墨線, 2=藍版, 3=紅版, 4=黃版, 5=完成（含印章與名字） */
  stage: number;
  isNight: boolean;
  /** 燈籠光圈位置（桌面游標 / 手機觸控） */
  pointer: { x: number; y: number; active: boolean };
}

/**
 * 滿版浮世繪木版畫場景：
 * 主要元素僅限四項：
 * 1. 遠景紅富士與「ぼかし」暈染天空
 * 2. 中央朱紅鳥居、參道與可逐盞點亮的石燈籠
 * 3. 鳥居後方隱藏的巨大骸骨（入夜後現身）
 * 4. 前景北齋風格妖怪手爪巨浪
 * 色塊與墨線刻意錯開 1～2px 模擬手工套色。
 */
export function WoodblockScene({
  stage,
  isNight,
  pointer,
}: WoodblockSceneProps) {
  const showInk = stage >= 1;
  const showBlue = stage >= 2;
  const showRed = stage >= 3;
  const showYellow = stage >= 4;

  const stoneLanterns = [
    { x: 525, y: 492, s: 0.56, delay: '120ms' },
    { x: 675, y: 492, s: 0.56, delay: '220ms' },
    { x: 486, y: 540, s: 0.72, delay: '340ms' },
    { x: 714, y: 540, s: 0.72, delay: '460ms' },
    { x: 432, y: 604, s: 0.92, delay: '580ms' },
    { x: 768, y: 604, s: 0.92, delay: '700ms' },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F2E6CE]">
      {/* 主木版畫 SVG */}
      <svg
        viewBox="0 0 1200 760"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full block"
        role="img"
        aria-label="浮世繪木版畫：遠景紅富士與暈染天空、中央朱紅鳥居與參道、後方隱藏骸骨、前景北齋風格妖怪手爪巨浪"
      >
        <defs>
          {/* 天空「ぼかし」暈染（黃昏） */}
          <linearGradient id="skyBokashiDay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1F3A5F" />
            <stop offset="28%" stopColor="#35557A" />
            <stop offset="58%" stopColor="#D9A441" stopOpacity="0.45" />
            <stop offset="82%" stopColor="#F2E6CE" />
            <stop offset="100%" stopColor="#F2E6CE" />
          </linearGradient>

          {/* 天空「ぼかし」暈染（黑夜） */}
          <linearGradient id="skyBokashiNight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0C1728" />
            <stop offset="36%" stopColor="#1F3A5F" />
            <stop offset="76%" stopColor="#263B52" />
            <stop offset="100%" stopColor="#18273B" />
          </linearGradient>

          {/* 水面「ぼかし」暈染 */}
          <linearGradient id="waterBokashiDay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F2E6CE" />
            <stop offset="35%" stopColor="#2A4C78" />
            <stop offset="100%" stopColor="#1F3A5F" />
          </linearGradient>

          <linearGradient id="waterBokashiNight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B304D" />
            <stop offset="50%" stopColor="#112138" />
            <stop offset="100%" stopColor="#0A1526" />
          </linearGradient>

          {/* 淡淡和紙纖維濾鏡 */}
          <filter id="washiNoise" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.72"
              numOctaves="3"
              seed="7"
              result="noise"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.22  0 0 0 0 0.16  0 0 0 0 0.10  0 0 0 0.08 0"
              in="noise"
              result="coloredNoise"
            />
          </filter>
        </defs>

        {/* 和紙底色 */}
        <rect x="0" y="0" width="1200" height="760" fill="#F2E6CE" />

        {/* ===== 藍色套版：暈染天空、水面、富士陰影、巨浪底色 ===== */}
        <g
          className="transition-opacity duration-300"
          style={{
            opacity: showBlue ? 1 : 0,
            transitionTimingFunction: 'steps(2, end)',
          }}
        >
          {/* 天空暈染（錯位 1.5px 模擬手工套色） */}
          <rect
            x="-2"
            y="-1"
            width="1204"
            height="530"
            fill={isNight ? 'url(#skyBokashiNight)' : 'url(#skyBokashiDay)'}
            style={{ transition: 'fill 700ms ease' }}
          />

          {/* 黑夜彎月 */}
          {isNight && (
            <path
              d="M270 118 A40 40 0 1 0 318 178 A32 32 0 0 1 270 118 Z"
              fill="#F2E6CE"
            />
          )}

          {/* 雲霞帶（慢速飄動） */}
          <g className="anim-cloud-left" opacity={isNight ? 0.52 : 0.72}>
            <path
              d="M-40 168 L220 168 C255 168 258 148 292 148 L390 148 C410 148 415 166 392 174 L-40 174 Z"
              fill={isNight ? '#2B456B' : '#F2E6CE'}
            />
            <path
              d="M20 228 L175 228 C198 228 202 214 226 214 L298 214 C312 214 316 226 296 232 L20 232 Z"
              fill={isNight ? '#203758' : '#1F3A5F'}
              opacity={isNight ? 0.65 : 0.25}
            />
          </g>

          <g className="anim-cloud-right" opacity={isNight ? 0.48 : 0.68}>
            <path
              d="M780 128 L1240 128 L1240 142 L830 142 C806 142 800 156 774 156 L720 156 C700 156 702 134 736 134 Z"
              fill={isNight ? '#2E496E' : '#F2E6CE'}
            />
          </g>

          {/* 遠山水平水面暈染 */}
          <rect
            x="0"
            y="500"
            width="1200"
            height="260"
            fill={isNight ? 'url(#waterBokashiNight)' : 'url(#waterBokashiDay)'}
          />
        </g>

        {/* ===== 黃色套版：黃昏日輪暖帶、山麓、參道石面 ===== */}
        <g
          style={{
            opacity: showYellow ? 1 : 0,
            transform: 'translate(1.5px, 1px)',
          }}
        >
          {/* 黃昏斜陽帶 */}
          {!isNight && (
            <ellipse
              cx="600"
              cy="472"
              rx="420"
              ry="70"
              fill="#D9A441"
              opacity="0.34"
            />
          )}

          {/* 紅富士雪冠下緣赭黃帶 */}
          <path
            d="M460 462 L566 286 L600 296 L634 286 L740 462 Z"
            fill="#D9A441"
            opacity={isNight ? 0.16 : 0.24}
          />

          {/* 參道石板平塗底色 */}
          <path
            d="M558 468 L642 468 L792 760 L408 760 Z"
            fill={isNight ? '#263344' : '#E3D1AE'}
          />
        </g>

        {/* ===== 紅色套版：紅富士、朱紅鳥居 ===== */}
        <g
          style={{
            opacity: showRed ? 1 : 0,
            transform: 'translate(-1.5px, 1px)',
          }}
        >
          {/* 遠景紅富士（赤富士） */}
          <path
            d="M270 502 C376 462 486 382 548 278 L652 278 C714 382 824 462 930 502 Z"
            fill={isNight ? '#4F2429' : '#C73E3A'}
            style={{ transition: 'fill 700ms ease' }}
          />
          {/* 富士山頂殘雪（和紙米色） */}
          <path
            d="M548 278 C565 272 635 272 652 278 L674 316 L644 308 L628 328 L600 310 L574 330 L552 308 L526 318 Z"
            fill={isNight ? '#9FAAC0' : '#F2E6CE'}
          />
        </g>

        {/* ===== 入夜專屬：鳥居後方的巨大骸骨（がしゃどくろ） ===== */}
        <g
          className="transition-opacity duration-700"
          style={{ opacity: showInk && isNight ? 1 : 0 }}
          aria-hidden="true"
        >
          {/* 骸骨頭骨 */}
          <path
            d="M500 288 C500 184 700 184 700 288 C700 342 670 366 658 386 L652 430 L548 430 L542 386 C530 366 500 342 500 288 Z"
            fill="#E7DEC8"
            opacity="0.88"
            stroke="#1C1C1C"
            strokeWidth="4"
          />
          {/* 眼窩與鬼火瞳光 */}
          <ellipse cx="556" cy="298" rx="30" ry="26" fill="#1C1C1C" />
          <ellipse cx="644" cy="298" rx="30" ry="26" fill="#1C1C1C" />
          <circle cx="556" cy="300" r="7" fill="#6FC7B8" />
          <circle cx="644" cy="300" r="7" fill="#6FC7B8" />
          {/* 鼻孔 */}
          <path d="M600 326 L584 358 L616 358 Z" fill="#1C1C1C" />
          {/* 牙齒裂縫 */}
          <g stroke="#1C1C1C" strokeWidth="3.5">
            <line x1="556" y1="392" x2="644" y2="392" />
            <line x1="572" y1="392" x2="572" y2="428" />
            <line x1="590" y1="392" x2="590" y2="428" />
            <line x1="610" y1="392" x2="610" y2="428" />
            <line x1="628" y1="392" x2="628" y2="428" />
          </g>
          {/* 巨大雙手攀住鳥居左右柱 */}
          <g fill="#E7DEC8" stroke="#1C1C1C" strokeWidth="3.5" opacity="0.84">
            {/* 左骨手 */}
            <path d="M382 346 L422 332 L428 360 L460 368 L452 390 L414 396 L380 382 Z" />
            <path d="M420 338 L466 334 L468 348 L424 352 Z" />
            <path d="M424 354 L472 356 L470 370 L424 366 Z" />
            {/* 右骨手 */}
            <path d="M818 346 L778 332 L772 360 L740 368 L748 390 L786 396 L820 382 Z" />
            <path d="M780 338 L734 334 L732 348 L776 352 Z" />
            <path d="M776 354 L728 356 L730 370 L776 366 Z" />
          </g>
        </g>

        {/* ===== 遠景與紅富士墨線 ===== */}
        <g style={{ opacity: showInk ? 1 : 0 }}>
          <path
            d="M270 502 C376 462 486 382 548 278 L652 278 C714 382 824 462 930 502"
            fill="none"
            stroke="#1C1C1C"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M526 318 L552 308 L574 330 L600 310 L628 328 L644 308 L674 316"
            fill="none"
            stroke="#1C1C1C"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* 參道石階墨線 */}
          <path
            d="M558 468 L408 760 M642 468 L792 760"
            fill="none"
            stroke="#1C1C1C"
            strokeWidth="3"
          />
          {[504, 536, 574, 616, 666, 720].map((y) => {
            const t = (y - 468) / 292;
            const half = 42 + t * 150;
            return (
              <line
                key={y}
                x1={600 - half}
                y1={y}
                x2={600 + half}
                y2={y}
                stroke="#1C1C1C"
                strokeWidth={1.6 + t * 1.4}
              />
            );
          })}
        </g>

        {/* ===== 中央朱紅鳥居（套色錯開 1.5px） ===== */}
        <g>
          {/* 朱紅平塗色塊 */}
          <g
            style={{
              opacity: showRed ? 1 : 0,
              transform: 'translate(1.5px, -1px)',
            }}
          >
            {/* 笠木 */}
            <path
              d="M362 296 Q600 330 838 296 L830 322 Q600 352 370 322 Z"
              fill="#C73E3A"
            />
            {/* 貫木 */}
            <rect x="412" y="364" width="376" height="22" fill="#C73E3A" />
            {/* 雙柱 */}
            <path d="M466 322 L496 322 L486 556 L450 556 Z" fill="#C73E3A" />
            <path d="M704 322 L734 322 L750 556 L714 556 Z" fill="#C73E3A" />
          </g>

          {/* 粗細不一的墨黑輪廓線 */}
          <g style={{ opacity: showInk ? 1 : 0 }}>
            {/* 笠木頂端黑漆蓋 */}
            <path
              d="M352 280 Q600 318 848 280 L838 300 Q600 334 362 300 Z"
              fill="#1C1C1C"
            />
            {/* 笠木輪廓 */}
            <path
              d="M362 298 Q600 332 838 298 L830 324 Q600 354 370 324 Z"
              fill="none"
              stroke="#1C1C1C"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* 中央額束 */}
            <rect
              x="574"
              y="324"
              width="52"
              height="52"
              fill="#1C1C1C"
              stroke="#D9A441"
              strokeWidth="2.5"
            />
            {/* 貫木輪廓 */}
            <rect
              x="412"
              y="364"
              width="376"
              height="22"
              fill="none"
              stroke="#1C1C1C"
              strokeWidth="3.5"
            />
            {/* 柱子輪廓 */}
            <path
              d="M466 322 L496 322 L486 556 L450 556 Z"
              fill="none"
              stroke="#1C1C1C"
              strokeWidth="4"
            />
            <path
              d="M704 322 L734 322 L750 556 L714 556 Z"
              fill="none"
              stroke="#1C1C1C"
              strokeWidth="4"
            />
            {/* 柱礎石座 */}
            <rect x="442" y="544" width="52" height="22" fill="#1C1C1C" />
            <rect x="706" y="544" width="52" height="22" fill="#1C1C1C" />
            {/* 注連繩與紙垂 */}
            <path
              d="M492 386 Q600 416 708 386"
              fill="none"
              stroke="#D9A441"
              strokeWidth="7"
              strokeLinecap="round"
              style={{ opacity: showYellow ? 1 : 0 }}
            />
            <path
              d="M492 386 Q600 416 708 386"
              fill="none"
              stroke="#1C1C1C"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {[536, 664].map((x) => (
              <path
                key={x}
                d={`M${x} 398 L${x - 6} 414 L${x + 2} 418 L${x - 4} 434 L${x + 8} 416 L${x} 412 L${x + 6} 398 Z`}
                fill="#F2E6CE"
                stroke="#1C1C1C"
                strokeWidth="1.8"
              />
            ))}
          </g>
        </g>

        {/* ===== 參道石燈籠（入夜逐盞點亮） ===== */}
        <g style={{ opacity: showInk ? 1 : 0 }}>
          {stoneLanterns.map((l, idx) => (
            <g
              key={idx}
              transform={`translate(${l.x}, ${l.y}) scale(${l.s})`}
            >
              {/* 燈籠石柱 */}
              <polygon points="-14,0 14,0 10,-32 -10,-32" fill={isNight ? '#354354' : '#8A8478'} stroke="#1C1C1C" strokeWidth="2.5" />
              {/* 火袋（點亮區） */}
              <rect
                x="-13"
                y="-54"
                width="26"
                height="22"
                fill={isNight ? '#D9A441' : '#C8C0B2'}
                stroke="#1C1C1C"
                strokeWidth="2.5"
                style={{
                  transition: 'fill 280ms steps(2, end)',
                  transitionDelay: isNight ? l.delay : '0ms',
                }}
              />
              {/* 燈光外暈（平塗鬼火/燈光色塊，不用模糊光澤） */}
              {isNight && (
                <circle
                  cx="0"
                  cy="-43"
                  r="24"
                  fill="#6FC7B8"
                  opacity="0.24"
                  style={{
                    transition: 'opacity 320ms steps(2, end)',
                    transitionDelay: l.delay,
                  }}
                />
              )}
              {/* 笠頂 */}
              <polygon
                points="-24,-54 0,-70 24,-54"
                fill={isNight ? '#243040' : '#6A655C'}
                stroke="#1C1C1C"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </g>
          ))}
        </g>

        {/* ===== 鬼火（入夜飄出 #6FC7B8） ===== */}
        {isNight && showBlue && (
          <g aria-hidden="true">
            <g className="anim-ghost" style={{ animationDelay: '0s' }}>
              <path
                d="M362 410 C346 382 356 356 372 342 C370 362 390 374 386 402 C384 418 370 424 362 410 Z"
                fill="#6FC7B8"
                stroke="#1C1C1C"
                strokeWidth="2"
              />
            </g>
            <g className="anim-ghost" style={{ animationDelay: '-1.8s' }}>
              <path
                d="M838 390 C826 368 836 348 848 338 C846 354 862 364 858 386 C856 398 844 402 838 390 Z"
                fill="#6FC7B8"
                stroke="#1C1C1C"
                strokeWidth="2"
              />
            </g>
            <g className="anim-ghost" style={{ animationDelay: '-3.1s' }}>
              <path
                d="M582 204 C572 186 580 172 590 162 C588 176 600 184 598 200 C596 210 586 212 582 204 Z"
                fill="#6FC7B8"
                stroke="#1C1C1C"
                strokeWidth="1.8"
              />
            </g>
            <g className="anim-ghost" style={{ animationDelay: '-0.9s' }}>
              <path
                d="M726 488 C718 474 724 462 732 454 C730 464 740 470 738 484 C736 492 730 494 726 488 Z"
                fill="#6FC7B8"
                stroke="#1C1C1C"
                strokeWidth="1.6"
              />
            </g>
          </g>
        )}

        {/* ===== 前景：北齋風格妖怪手爪巨浪 ===== */}
        <g className="anim-wave-sub">
          <g
            style={{
              opacity: showBlue ? 1 : 0,
              transform: 'translate(-2px, 1px)',
            }}
          >
            {/* 右側巨浪 */}
            <path
              d="M1230 770 L1230 438 C1150 420 1072 442 1030 496 C1060 476 1106 472 1134 494 C1070 500 988 564 904 614 C820 664 724 688 640 708 L640 770 Z"
              fill={isNight ? '#132742' : '#1F3A5F'}
            />
            {/* 右浪爪形白浪花 */}
            <path
              d="M1030 496 C1012 468 1036 436 1072 436 C1054 446 1052 460 1068 462 C1084 442 1118 430 1152 444 C1126 452 1122 466 1136 470 C1154 454 1184 450 1212 468 L1134 494 C1106 472 1060 476 1030 496 Z"
              fill="#F2E6CE"
            />
          </g>
          <g style={{ opacity: showInk ? 1 : 0 }}>
            <path
              d="M1230 438 C1150 420 1072 442 1030 496 C1060 476 1106 472 1134 494 C1070 500 988 564 904 614 C820 664 724 688 640 708"
              fill="none"
              stroke="#1C1C1C"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M1030 496 C1012 468 1036 436 1072 436 C1054 446 1052 460 1068 462 C1084 442 1118 430 1152 444 C1126 452 1122 466 1136 470 C1154 454 1184 450 1212 468"
              fill="none"
              stroke="#1C1C1C"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
          </g>
        </g>

        <g className="anim-wave-main">
          <g
            style={{
              opacity: showBlue ? 1 : 0,
              transform: 'translate(2px, -1px)',
            }}
          >
            {/* 左側北齋巨浪（主浪） */}
            <path
              d="M-30 770 L-30 370 C92 346 218 378 276 456 C234 422 170 424 138 466 C210 494 274 568 380 612 C482 654 574 680 668 704 L668 770 Z"
              fill="#1F3A5F"
            />
            {/* 浪肚分層弧線（淺普魯士藍） */}
            <path
              d="M-30 560 C110 538 220 594 344 656 C444 706 544 726 648 738 L648 770 L-30 770 Z"
              fill={isNight ? '#0E1C30' : '#2C517D'}
            />
            {/* 妖怪手爪型浪花尖峰 */}
            <path
              d="M276 456 C308 424 294 380 250 368 C264 384 256 398 238 396 C226 368 188 342 142 350 C166 364 164 378 148 380 C124 358 84 350 48 366 C74 378 74 394 56 396 C26 382 -8 390 -30 414 L138 466 C170 424 234 422 276 456 Z"
              fill="#F2E6CE"
            />
          </g>
          <g style={{ opacity: showInk ? 1 : 0 }}>
            <path
              d="M-30 370 C92 346 218 378 276 456 C234 422 170 424 138 466 C210 494 274 568 380 612 C482 654 574 680 668 704"
              fill="none"
              stroke="#1C1C1C"
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <path
              d="M276 456 C308 424 294 380 250 368 C264 384 256 398 238 396 C226 368 188 342 142 350 C166 364 164 378 148 380 C124 358 84 350 48 366 C74 378 74 394 56 396 C26 382 -8 390 -30 414"
              fill="none"
              stroke="#1C1C1C"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d="M-30 560 C110 538 220 594 344 656 C444 706 544 726 648 738"
              fill="none"
              stroke="#1C1C1C"
              strokeWidth="2.8"
            />
          </g>
        </g>

        {/* 最外層淡淡和紙纖維紋理 */}
        <rect
          x="0"
          y="0"
          width="1200"
          height="760"
          filter="url(#washiNoise)"
          pointerEvents="none"
        />
      </svg>

      {/* CSS 輔助和紙纖維 */}
      <div
        aria-hidden="true"
        className="washi-fiber-overlay pointer-events-none absolute inset-0"
      />

      {/* ===== 入夜專屬：燈籠游標／觸控照明與躲藏的妖怪 ===== */}
      {isNight && stage >= 5 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20"
        >
          {/* 柔和夜幕：只照亮燈籠周圍 */}
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              background: pointer.active
                ? `radial-gradient(circle 165px at ${pointer.x}px ${pointer.y}px, rgba(217, 164, 65, 0.12) 0%, rgba(12, 23, 40, 0.16) 58%, rgba(10, 18, 30, 0.56) 100%)`
                : 'rgba(10, 18, 30, 0.24)',
            }}
          />

          {/* 隱藏的妖怪剪影：僅在燈籠照到處顯現 */}
          {pointer.active && (
            <div
              className="absolute inset-0"
              style={{
                maskImage: `radial-gradient(circle 155px at ${pointer.x}px ${pointer.y}px, black 0%, rgba(0,0,0,0.85) 55%, transparent 100%)`,
                WebkitMaskImage: `radial-gradient(circle 155px at ${pointer.x}px ${pointer.y}px, black 0%, rgba(0,0,0,0.85) 55%, transparent 100%)`,
              }}
            >
              {/* 躲在左浪裡的傘妖 */}
              <svg
                viewBox="0 0 80 80"
                className="absolute bottom-[22%] left-[18%] h-16 w-16"
              >
                <path d="M40 10 L10 50 Q40 42 70 50 Z" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="2.5" />
                <circle cx="40" cy="34" r="6" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2" />
                <circle cx="40" cy="34" r="2.5" fill="#1C1C1C" />
                <path d="M40 48 V68" stroke="#D9A441" strokeWidth="3" />
              </svg>

              {/* 躲在右雲下的狐面小妖 */}
              <svg
                viewBox="0 0 80 80"
                className="absolute right-[26%] top-[28%] h-14 w-14"
              >
                <path d="M20 34 L28 10 L38 28 L42 28 L52 10 L60 34 L50 58 L40 66 L30 58 Z" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2.5" />
                <path d="M28 40 L36 44 M52 40 L44 44" stroke="#C73E3A" strokeWidth="2.5" />
                <circle cx="40" cy="54" r="2.2" fill="#6FC7B8" />
              </svg>

              {/* 躲在右浪角的獨眼小妖 */}
              <svg
                viewBox="0 0 80 80"
                className="absolute bottom-[18%] right-[20%] h-14 w-14"
              >
                <ellipse cx="40" cy="44" rx="22" ry="20" fill="#1F3A5F" stroke="#F2E6CE" strokeWidth="2" />
                <circle cx="40" cy="40" r="8" fill="#6FC7B8" stroke="#1C1C1C" strokeWidth="2" />
                <circle cx="40" cy="40" r="3" fill="#1C1C1C" />
              </svg>
            </div>
          )}

          {/* 跟著游標／觸控點的平塗手提燈籠 */}
          {pointer.active && (
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${pointer.x}px`,
                top: `${pointer.y}px`,
              }}
            >
              <svg viewBox="0 0 32 36" className="h-8 w-8">
                <rect x="11" y="3" width="10" height="3.5" fill="#1C1C1C" />
                <rect x="11" y="29" width="10" height="3.5" fill="#1C1C1C" />
                <ellipse
                  cx="16"
                  cy="18"
                  rx="10"
                  ry="12"
                  fill="#D9A441"
                  stroke="#1C1C1C"
                  strokeWidth="2.2"
                />
                <line x1="7" y1="14" x2="25" y2="14" stroke="#C73E3A" strokeWidth="1.5" />
                <line x1="7" y1="22" x2="25" y2="22" stroke="#C73E3A" strokeWidth="1.5" />
              </svg>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
