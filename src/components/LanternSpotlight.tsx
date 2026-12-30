/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';

interface LanternSpotlightProps {
  isDark: boolean;
}

/**
 * 逢魔時（深色模式）提燈游標照明層：
 * - 游標化作柔和暖黃燈籠，只照亮周圍
 * - 暗處藏著多隻妖怪剪影與眼睛，僅在燈籠照到處顯現
 * - 全層 pointer-events: none，不影響任何按鈕與文字操作
 */
export function LanternSpotlight({ isDark }: LanternSpotlightProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let rafId = 0;
    let x = window.innerWidth * 0.62;
    let y = window.innerHeight * 0.42;

    const apply = () => {
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
    };

    const handleMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
    };
  }, []);

  if (!isDark) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden overflow-hidden md:block"
      style={
        {
          '--mx': '62vw',
          '--my': '42vh',
        } as React.CSSProperties
      }
    >
      {/* 柔和暗幕：僅在燈籠周圍明亮透徹 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle 190px at var(--mx) var(--my), rgba(246, 186, 102, 0.08) 0%, rgba(10, 12, 20, 0.16) 55%, rgba(8, 10, 18, 0.44) 100%)',
        }}
      />

      {/* 暗處藏著的妖怪：只被燈籠光圈遮罩顯現 */}
      <div
        className="absolute inset-0"
        style={{
          maskImage:
            'radial-gradient(circle 175px at var(--mx) var(--my), black 0%, rgba(0,0,0,0.8) 55%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(circle 175px at var(--mx) var(--my), black 0%, rgba(0,0,0,0.8) 55%, transparent 100%)',
        }}
      >
        {/* 藏在右上方的狐面妖怪 */}
        <svg
          viewBox="0 0 80 80"
          className="absolute right-[8%] top-[18%] h-16 w-16 text-[#f5c678]/85"
        >
          <path d="M18 32 L26 8 L36 28 L44 28 L54 8 L62 32 L54 58 L40 68 L26 58 Z" fill="currentColor" opacity="0.24" stroke="currentColor" strokeWidth="2" />
          <path d="M27 40l8 4M53 40l-8 4" stroke="#e06a4b" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="40" cy="54" r="2.2" fill="#e06a4b" />
        </svg>

        {/* 藏在右下角的偷看小妖 */}
        <svg
          viewBox="0 0 80 80"
          className="absolute bottom-[14%] right-[12%] h-16 w-16 text-[#f3ead8]/80"
        >
          <circle cx="40" cy="40" r="20" fill="currentColor" opacity="0.2" stroke="currentColor" strokeWidth="2" />
          <circle cx="33" cy="36" r="3" fill="#f6c478" />
          <circle cx="47" cy="36" r="3" fill="#f6c478" />
          <path d="M32 50q8 6 16 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>

        {/* 藏在中偏左暗處的唐傘剪影 */}
        <svg
          viewBox="0 0 80 80"
          className="absolute left-[31%] top-[56%] h-16 w-16 text-[#f0b868]/80"
        >
          <path d="M40 12 L10 54 Q40 46 70 54 Z" fill="currentColor" opacity="0.22" stroke="currentColor" strokeWidth="2" />
          <circle cx="40" cy="37" r="5" fill="#f6ece2" />
          <circle cx="40" cy="37" r="2" fill="#12151f" />
          <path d="M40 52 V70" stroke="currentColor" strokeWidth="2.5" />
        </svg>

        {/* 藏在中上方漂浮的狐火精靈 */}
        <svg
          viewBox="0 0 60 60"
          className="absolute left-[54%] top-[24%] h-12 w-12 text-[#f6c478]/85"
        >
          <path d="M30 8 C42 20 46 32 38 44 C32 52 22 50 18 40 C14 30 22 18 30 8 Z" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="26" cy="32" r="2" fill="#fff3d6" />
          <circle cx="35" cy="32" r="2" fill="#fff3d6" />
        </svg>
      </div>

      {/* 跟隨游標的小提燈標記 */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{
          left: 'var(--mx)',
          top: 'var(--my)',
        }}
      >
        <svg
          viewBox="0 0 28 32"
          className="h-7 w-7 drop-shadow-[0_0_10px_rgba(246,186,102,0.85)]"
        >
          <rect x="10" y="3" width="8" height="3" rx="1" fill="#2a1d17" />
          <rect x="10" y="25" width="8" height="3" rx="1" fill="#2a1d17" />
          <ellipse cx="14" cy="15.5" rx="8.5" ry="10.5" fill="#f5b864" stroke="#9b2c20" strokeWidth="1.4" />
          <path d="M7 12h14M7 19h14" stroke="#9b2c20" strokeWidth="1" opacity="0.6" />
        </svg>
      </div>
    </div>
  );
}
