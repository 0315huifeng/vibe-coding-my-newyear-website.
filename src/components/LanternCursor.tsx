import { useEffect, useRef, useState } from 'react';

interface LanternCursorProps {
  isNight: boolean;
}

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, select, textarea, summary, label, .torii-gate-btn';

export function LanternCursor({ isNight }: LanternCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const lanternRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const vignetteRef = useRef<HTMLDivElement>(null);

  const targetPos = useRef({ x: -200, y: -200 });
  const currentPos = useRef({ x: -200, y: -200 });
  const visibleRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  // 僅在支援精細指標（滑鼠）的裝置啟用燈籠游標，避免影響觸控操作
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('lantern-cursor-active');
      return;
    }

    const reducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyPositions = (x: number, y: number, tilt: number) => {
      if (lanternRef.current) {
        lanternRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt.toFixed(2)}deg)`;
      }
      if (lightRef.current) {
        lightRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      if (vignetteRef.current) {
        vignetteRef.current.style.setProperty('--lx', `${x}px`);
        vignetteRef.current.style.setProperty('--ly', `${y}px`);
      }
    };

    const tick = () => {
      const tx = targetPos.current.x;
      const ty = targetPos.current.y;
      const cx = currentPos.current.x;
      const cy = currentPos.current.y;

      if (reducedMotion) {
        currentPos.current.x = tx;
        currentPos.current.y = ty;
        applyPositions(tx, ty, 0);
      } else {
        const dx = tx - cx;
        const dy = ty - cy;
        currentPos.current.x = cx + dx * 0.28;
        currentPos.current.y = cy + dy * 0.28;
        // 移動時提燈自然輕微擺動
        const tilt = Math.max(-18, Math.min(18, dx * -0.55));
        applyPositions(currentPos.current.x, currentPos.current.y, tilt);
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const firstShow = !visibleRef.current;
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;

      if (firstShow) {
        currentPos.current.x = e.clientX;
        currentPos.current.y = e.clientY;
        applyPositions(e.clientX, e.clientY, 0);
        visibleRef.current = true;
        setVisible(true);
        document.documentElement.classList.add('lantern-cursor-active');
      }

      const el = e.target as HTMLElement | null;
      setHovering(Boolean(el?.closest(INTERACTIVE_SELECTOR)));
    };

    const handleMouseDown = () => setPressed(true);
    const handleMouseUp = () => setPressed(false);

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
      setPressed(false);
      document.documentElement.classList.remove('lantern-cursor-active');
    };

    const handleMouseEnter = (e: MouseEvent) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
      currentPos.current.x = e.clientX;
      currentPos.current.y = e.clientY;
      visibleRef.current = true;
      setVisible(true);
      document.documentElement.classList.add('lantern-cursor-active');
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('blur', handleMouseLeave);

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('blur', handleMouseLeave);
      document.documentElement.classList.remove('lantern-cursor-active');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* 暗色模式：輕微夜霧暗角，並於燈籠周圍照出明亮視野 */}
      <div
        ref={vignetteRef}
        aria-hidden="true"
        className={`lantern-vignette pointer-events-none fixed inset-0 z-[9990] transition-opacity duration-300 ${
          isNight && visible ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* 暗色模式：提燈暖光暈照亮周圍 */}
      <div
        ref={lightRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9991] transition-opacity duration-300 ${
          isNight && visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`-translate-x-1/2 -translate-y-[calc(50%-20px)] rounded-full transition-transform duration-200 ${
            hovering ? 'scale-115' : pressed ? 'scale-95' : 'scale-100'
          }`}
          style={{
            width: '440px',
            height: '440px',
            background:
              'radial-gradient(circle, rgba(255, 228, 168, 0.24) 0%, rgba(246, 186, 102, 0.14) 26%, rgba(224, 114, 62, 0.06) 52%, rgba(224, 114, 62, 0) 74%)',
            mixBlendMode: 'screen',
          }}
        />
      </div>

      {/* 手持迷你提燈游標本體（掛環尖端精準對齊實際點擊座標） */}
      <div
        ref={lanternRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9999] origin-top transition-opacity duration-150 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`-ml-[15px] -mt-[3px] transition-transform duration-150 ${
            hovering ? 'scale-110' : pressed ? 'scale-95' : 'scale-100'
          }`}
        >
          <svg
            viewBox="0 0 36 56"
            className="h-[46px] w-[30px] drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]"
          >
            {/* 頂部提點（對應滑鼠熱點） */}
            <circle
              cx="18"
              cy="4"
              r="2.4"
              fill={isNight ? '#F6C478' : '#C73E3A'}
              stroke="#1C1C1C"
              strokeWidth="1.4"
            />
            <line x1="18" y1="6.4" x2="18" y2="11" stroke="#1C1C1C" strokeWidth="1.8" />

            {/* 上黑木蓋 */}
            <rect
              x="12"
              y="10.5"
              width="12"
              height="4"
              rx="1"
              fill="#1C1C1C"
              stroke={isNight ? '#D9A441' : '#1C1C1C'}
              strokeWidth="0.9"
            />

            {/* 燈籠和紙燈身 */}
            <rect
              x="7"
              y="14.5"
              width="22"
              height="25"
              rx="9"
              fill={isNight ? '#F8DF9B' : '#F2E6CE'}
              stroke="#1C1C1C"
              strokeWidth="2"
            />

            {/* 內部暖色火光 */}
            {isNight ? (
              <>
                <ellipse cx="18" cy="27" rx="8.5" ry="10.5" fill="#FFECC0" opacity="0.95" />
                <ellipse cx="18" cy="27" rx="4.2" ry="6" fill="#F29B38" opacity="0.82" />
                <circle cx="18" cy="27" r="2.2" fill="#FFF9E6" />
              </>
            ) : (
              <>
                <ellipse cx="18" cy="27" rx="6.5" ry="9" fill="#C73E3A" opacity="0.85" />
                <circle cx="18" cy="27" r="2.4" fill="#F6C478" />
              </>
            )}

            {/* 傳統橫向竹骨紋 */}
            <line x1="8" y1="21" x2="28" y2="21" stroke="#1C1C1C" strokeWidth="0.9" opacity="0.42" />
            <line x1="7.5" y1="27" x2="28.5" y2="27" stroke="#1C1C1C" strokeWidth="0.9" opacity="0.42" />
            <line x1="8" y1="33" x2="28" y2="33" stroke="#1C1C1C" strokeWidth="0.9" opacity="0.42" />

            {/* 下黑木座與朱紅流蘇 */}
            <rect
              x="13"
              y="39.5"
              width="10"
              height="3.8"
              rx="1"
              fill="#1C1C1C"
              stroke={isNight ? '#D9A441' : '#1C1C1C'}
              strokeWidth="0.9"
            />
            <line x1="18" y1="43.3" x2="18" y2="51.5" stroke="#C73E3A" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="18" cy="45" r="1.8" fill={isNight ? '#F6C478' : '#C73E3A'} stroke="#1C1C1C" strokeWidth="0.8" />
          </svg>
        </div>
      </div>
    </>
  );
}
