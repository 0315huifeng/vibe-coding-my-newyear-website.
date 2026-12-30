/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface FusumaTransitionProps {
  phase: 'idle' | 'closing' | 'opening';
}

/**
 * 換頁拉門（襖繪／木格拉門）開合與煙霧、狐火過場效果。
 */
export function FusumaTransition({ phase }: FusumaTransitionProps) {
  if (phase === 'idle') return null;

  const isClosed = phase === 'closing';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 flex overflow-hidden"
    >
      {/* 左拉門 */}
      <div
        className={`fusuma-door relative h-full w-1/2 border-r-2 border-lantern-gold transition-transform duration-300 ease-out ${
          isClosed ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="absolute right-4 top-1/2 h-16 w-4 -translate-y-1/2 rounded-sm border border-lantern-gold bg-washi-soft/80" />
      </div>

      {/* 右拉門 */}
      <div
        className={`fusuma-door relative h-full w-1/2 border-l-2 border-lantern-gold transition-transform duration-300 ease-out ${
          isClosed ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="absolute left-4 top-1/2 h-16 w-4 -translate-y-1/2 rounded-sm border border-lantern-gold bg-washi-soft/80" />
      </div>

      {/* 煙霧與狐火 */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
          isClosed ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="relative h-48 w-48">
          <div className="kitsunebi-wisp absolute left-6 top-10 h-6 w-6 rounded-full bg-[#f5c678] blur-[3px]" />
          <div className="kitsunebi-wisp absolute bottom-10 right-8 h-5 w-5 rounded-full bg-[#e06a4b] blur-[3px]" />
          <div className="kitsunebi-wisp absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-washi/30 blur-xl" />
        </div>
      </div>
    </div>
  );
}
