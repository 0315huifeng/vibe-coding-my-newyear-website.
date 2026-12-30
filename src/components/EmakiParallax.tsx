/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';

interface EmakiParallaxProps {
  isDark: boolean;
}

/**
 * 橫向捲動百鬼夜行繪卷：
 * 隨頁面垂直捲動產生遠山、江戶街道、妖怪行列三層視差，
 * 白天呈現平靜江戶街道，逢魔時（深色模式）妖怪現身，
 * 捲至結尾處（進度 > 75%）日出升起、妖怪四散。
 */
export function EmakiParallax({ isDark }: EmakiParallaxProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const next = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(next);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // 日出進度（捲動最後 28% 漸入黎明）
  const sunrise = Math.min(1, Math.max(0, (progress - 0.68) / 0.3));
  // 妖怪在深色模式出現；進入日出後四散並淡出
  const yokaiVisibility = isDark ? Math.max(0, 1 - sunrise * 1.15) : Math.max(0, 0.08 - sunrise * 0.08);
  const scatterOffset = sunrise * 140;

  // 三層水平視差位移
  const mountainShift = -progress * 12; // %
  const streetShift = -progress * 32; // %
  const yokaiShift = -progress * 52; // %

  // 日／月軌跡
  const orbY = isDark ? 68 - sunrise * 38 : 34 - progress * 8;
  const orbX = isDark ? 20 + progress * 58 : 76 - progress * 34;

  const skyGradient = isDark
    ? sunrise > 0.05
      ? `linear-gradient(to bottom, #161b2f 0%, rgba(114, 58, 48, ${0.2 + sunrise * 0.65}) ${68 - sunrise * 20}%, rgba(232, 160, 88, ${sunrise * 0.85}) 100%)`
      : 'linear-gradient(to bottom, #101423 0%, #1d2238 62%, #2c2330 100%)'
    : sunrise > 0.05
      ? `linear-gradient(to bottom, #eadbc4 0%, #f5dfc1 55%, rgba(236, 178, 108, ${0.35 + sunrise * 0.45}) 100%)`
      : 'linear-gradient(to bottom, #e9dfd0 0%, #f5ecde 60%, #e5d5bc 100%)';

  return (
    <div
      className="mx-auto max-w-4xl px-6 py-10 md:px-10"
      aria-label="橫向捲動百鬼夜行繪卷"
    >
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 text-xs tracking-wider text-sumi-muted">
        <span>
          繪卷視差 ·{' '}
          {sunrise > 0.45
            ? '拂曉日出，百鬼四散'
            : isDark
              ? '逢魔時刻，妖怪現身'
              : '白晝江戶街道'}
        </span>
        <span className="tabular-nums">捲動進度 {Math.round(progress * 100)}%</span>
      </div>

      <div
        className="woodblock-frame rounded-sm"
      >
        <div
          className="woodblock-frame-inner relative h-52 w-full overflow-hidden rounded-[2px] sm:h-64"
          style={{ background: skyGradient }}
        >
          {/* 天體：太陽／彎月／日出光暈 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
            style={{
              left: `${orbX}%`,
              top: `${orbY}%`,
            }}
          >
            {isDark && sunrise < 0.35 ? (
              <svg viewBox="0 0 60 60" className="h-12 w-12 text-[#f4e4bd]">
                <path
                  d="M36 8a22 22 0 1 0 16 34A18 18 0 0 1 36 8Z"
                  fill="currentColor"
                />
              </svg>
            ) : (
              <div
                className="rounded-full"
                style={{
                  width: `${52 + sunrise * 34}px`,
                  height: `${52 + sunrise * 34}px`,
                  background: isDark
                    ? 'radial-gradient(circle, #ffd89b 0%, #e07a47 58%, rgba(224,122,71,0) 100%)'
                    : 'radial-gradient(circle, #f3d28f 0%, #c85a3b 64%, rgba(200,90,59,0) 100%)',
                  opacity: isDark ? 0.92 : 0.85,
                }}
              />
            )}
          </div>

          {/* 日出放射晨光 */}
          {sunrise > 0.1 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                opacity: sunrise * 0.45,
                background:
                  'radial-gradient(ellipse 90% 65% at 74% 100%, rgba(250, 206, 130, 0.9) 0%, rgba(224, 122, 71, 0.28) 45%, transparent 75%)',
              }}
            />
          )}

          {/* 第 1 層：遠山與雲紋（慢速視差） */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 flex w-[140%] will-change-transform"
            style={{ transform: `translate3d(${mountainShift}%, 0, 0)` }}
          >
            <svg
              viewBox="0 0 1200 260"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              {/* 雲紋 */}
              <path
                d="M60 54h130c18 0 24-14 48-14s28 14 52 14h90"
                fill="none"
                stroke={isDark ? '#8b96b8' : '#8b7b66'}
                strokeWidth="1.5"
                opacity="0.45"
              />
              <path
                d="M680 42h120c20 0 28-12 52-12s30 12 52 12h110"
                fill="none"
                stroke={isDark ? '#a89f8c' : '#9c866a'}
                strokeWidth="1.5"
                opacity="0.4"
              />
              {/* 遠山 */}
              <path
                d="M0 190 Q120 110 250 158 T520 124 T790 156 T1040 118 L1200 165 L1200 260 L0 260 Z"
                fill={isDark ? '#232840' : '#cfc2ae'}
                opacity="0.88"
              />
              {/* 中山 */}
              <path
                d="M0 212 Q180 150 340 185 T680 162 T1010 188 L1200 175 L1200 260 L0 260 Z"
                fill={isDark ? '#1a1f32' : '#bcae97'}
                opacity="0.92"
              />
            </svg>
          </div>

          {/* 第 2 層：江戶街道（中速視差） */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-[160%] will-change-transform sm:h-36"
            style={{ transform: `translate3d(${streetShift}%, 0, 0)` }}
          >
            <svg
              viewBox="0 0 1400 160"
              preserveAspectRatio="xMidYMax slice"
              className="h-full w-full"
            >
              {/* 町家屋簷 */}
              {[40, 210, 410, 620, 860, 1070, 1240].map((x, idx) => {
                const roofH = idx % 2 === 0 ? 64 : 74;
                const width = idx % 3 === 0 ? 140 : 124;
                return (
                  <g key={x} transform={`translate(${x}, ${142 - roofH})`}>
                    <polygon
                      points={`-12,24 ${width / 2},0 ${width + 12},24`}
                      fill={isDark ? '#131521' : '#4a3d33'}
                    />
                    <rect
                      x="0"
                      y="24"
                      width={width}
                      height={roofH - 24}
                      fill={isDark ? '#1f2030' : '#735f4d'}
                    />
                    {/* 格子窗光 */}
                    <rect
                      x="18"
                      y="32"
                      width="32"
                      height="20"
                      fill={isDark ? '#e6a85c' : '#e8d7be'}
                      opacity={isDark ? 0.72 * (1 - sunrise * 0.5) : 0.85}
                    />
                    <rect
                      x={width - 50}
                      y="32"
                      width="32"
                      height="20"
                      fill={isDark ? '#e6a85c' : '#e8d7be'}
                      opacity={isDark ? 0.65 * (1 - sunrise * 0.5) : 0.85}
                    />
                    {/* 門簾 */}
                    <rect
                      x={width / 2 - 14}
                      y="32"
                      width="28"
                      height="22"
                      fill={isDark ? '#7a2b20' : '#9b2c20'}
                      opacity="0.88"
                    />
                    {/* 屋簷提燈 */}
                    <ellipse
                      cx="8"
                      cy="31"
                      rx="4.5"
                      ry="6.5"
                      fill={isDark ? '#f29e52' : '#c84a36'}
                      opacity={isDark ? 0.95 : 0.7}
                    />
                  </g>
                );
              })}

              {/* 鳥居剪影 */}
              <g transform="translate(765, 62)">
                <rect x="0" y="0" width="76" height="8" rx="2" fill={isDark ? '#7c2b20' : '#9b2c20'} />
                <rect x="8" y="16" width="60" height="5" fill={isDark ? '#7c2b20' : '#9b2c20'} />
                <rect x="16" y="8" width="6" height="72" fill={isDark ? '#5a2018' : '#7f231a'} />
                <rect x="54" y="8" width="6" height="72" fill={isDark ? '#5a2018' : '#7f231a'} />
              </g>

              {/* 地面石板路 */}
              <rect
                x="0"
                y="140"
                width="1400"
                height="24"
                fill={isDark ? '#0e1018' : '#5e4c3d'}
              />
            </svg>
          </div>

          {/* 第 3 層：百鬼夜行行列（快速視差 + 逢魔現身 + 日出四散） */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-2 h-28 w-[190%] will-change-transform transition-opacity duration-300"
            style={{
              transform: `translate3d(${yokaiShift}%, 0, 0)`,
              opacity: yokaiVisibility,
            }}
          >
            <svg
              viewBox="0 0 1500 120"
              preserveAspectRatio="xMidYMax slice"
              className="h-full w-full"
            >
              {/* 狐火群 */}
              <g style={{ transform: `translate(${-scatterOffset * 0.4}px, ${-scatterOffset * 0.55}px)` }}>
                <circle cx="170" cy="36" r="6" fill="#f5c678" opacity="0.85" />
                <circle cx="230" cy="24" r="4.5" fill="#e88255" opacity="0.8" />
                <circle cx="710" cy="32" r="5.5" fill="#f5c678" opacity="0.82" />
                <circle cx="960" cy="26" r="6" fill="#e88255" opacity="0.78" />
              </g>

              {/* 妖怪一：提燈行列 */}
              <g transform={`translate(${120 - scatterOffset}, ${42 - scatterOffset * 0.3})`}>
                <ellipse cx="22" cy="34" rx="14" ry="18" fill="#e06a4b" />
                <path d="M12 28h20M12 40h20" stroke="#221712" strokeWidth="1.5" />
                <circle cx="17" cy="25" r="2.2" fill="#fff2cf" />
                <circle cx="27" cy="25" r="2.2" fill="#fff2cf" />
                <path d="M14 38q8 8 16 0" stroke="#181216" strokeWidth="2.5" fill="none" />
              </g>

              {/* 妖怪二：唐傘剪影 */}
              <g transform={`translate(${330 - scatterOffset * 0.6}, ${26 - scatterOffset * 0.4})`}>
                <path d="M0 44 L24 4 L48 44 Z" fill="#181b28" stroke="#f0d7b2" strokeWidth="1.2" />
                <circle cx="24" cy="28" r="5" fill="#f5e6c8" />
                <circle cx="24" cy="28" r="2.2" fill="#181b28" />
                <path d="M24 44 L24 72" stroke="#b57e36" strokeWidth="3" />
                <rect x="18" y="70" width="12" height="5" fill="#9b2c20" />
              </g>

              {/* 妖怪三：狐面旅人 */}
              <g transform={`translate(${540 + scatterOffset * 0.35}, ${22 - scatterOffset * 0.15})`}>
                <path d="M18 16 L24 2 L30 16 L36 28 L24 34 L12 28 Z" fill="#f4e9d6" />
                <path d="M19 22l4 2M29 22l-4 2" stroke="#9b2c20" strokeWidth="1.8" />
                <path d="M12 34 L36 34 L42 78 L6 78 Z" fill="#2c2432" />
                <circle cx="48" cy="48" r="7" fill="#f0b868" opacity="0.9" />
              </g>

              {/* 妖怪四：小鬼與鬼面 */}
              <g transform={`translate(${760 + scatterOffset * 0.75}, ${36 - scatterOffset * 0.35})`}>
                <circle cx="24" cy="26" r="14" fill="#3a2326" />
                <path d="M15 15 L12 4 L21 12 Z M33 15 L36 4 L27 12 Z" fill="#f0d7b2" />
                <circle cx="19" cy="25" r="2" fill="#f6c478" />
                <circle cx="29" cy="25" r="2" fill="#f6c478" />
                <rect x="12" y="40" width="24" height="32" rx="6" fill="#241a24" />
              </g>

              {/* 妖怪五：飄浮幽魂 */}
              <g transform={`translate(${990 + scatterOffset * 0.9}, ${24 - scatterOffset * 0.5})`}>
                <path
                  d="M22 8 C34 8 38 22 34 38 C32 48 24 62 18 70 C18 56 10 48 10 34 C10 18 14 8 22 8 Z"
                  fill="#dce5f2"
                  opacity="0.8"
                />
                <circle cx="19" cy="24" r="2" fill="#181c2b" />
                <circle cx="27" cy="24" r="2" fill="#181c2b" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
