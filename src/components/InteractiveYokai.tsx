/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';

/**
 * 互動妖怪展示：
 * 1. 唐傘小僧：滑過或點擊會眨眼並吐出紅舌頭。
 * 2. 提燈妖：滑過或點擊會張大嘴巴，燈火更明亮。
 */
export function InteractiveYokai() {
  const [kasaActive, setKasaActive] = useState(false);
  const [lanternActive, setLanternActive] = useState(false);

  return (
    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
      {/* 唐傘小僧 */}
      <button
        type="button"
        onMouseEnter={() => setKasaActive(true)}
        onMouseLeave={() => setKasaActive(false)}
        onFocus={() => setKasaActive(true)}
        onBlur={() => setKasaActive(false)}
        onClick={() => setKasaActive((prev) => !prev)}
        aria-pressed={kasaActive}
        aria-label="唐傘小僧，滑過或點擊會眨眼吐舌"
        className="group flex flex-col items-center gap-3 rounded-sm border border-ink-border bg-washi-soft/80 px-6 py-6 text-center transition-colors duration-200 hover:border-vermilion focus-visible:border-vermilion"
      >
        <div
          className={`transition-transform duration-200 ${
            kasaActive ? '-translate-y-1.5' : 'translate-y-0'
          }`}
        >
          <svg
            viewBox="0 0 120 120"
            className="h-28 w-28"
            aria-hidden="true"
          >
            {/* 地面影子 */}
            <ellipse
              cx="60"
              cy="108"
              rx={kasaActive ? '16' : '22'}
              ry="4"
              fill="currentColor"
              className="text-sumi/15 transition-all duration-200"
            />
            {/* 獨腳木屐 */}
            <rect x="57" y="72" width="6" height="26" rx="2" fill="#b57e36" />
            <rect x="47" y="96" width="26" height="6" rx="2" fill="#9b2c20" />
            <rect x="52" y="102" width="4" height="5" fill="#4a372a" />
            <rect x="64" y="102" width="4" height="5" fill="#4a372a" />

            {/* 傘頂木頭 */}
            <rect x="55" y="12" width="10" height="8" rx="2" fill="#4a372a" />
            {/* 傘身 */}
            <path
              d="M60 18 L18 72 Q39 64 60 72 Q81 64 102 72 Z"
              fill="#9b2c20"
              stroke="#2a1d17"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* 傘骨紋路 */}
            <path
              d="M60 18 L39 68 M60 18 L60 72 M60 18 L81 68"
              stroke="#f3e5cd"
              strokeWidth="1.5"
              opacity="0.7"
            />

            {/* 獨眼：滑過時眨眼 */}
            <g className="transition-transform duration-150">
              {kasaActive ? (
                <path
                  d="M47 46 Q60 36 73 46"
                  fill="none"
                  stroke="#f8eedc"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              ) : (
                <>
                  <circle cx="60" cy="46" r="11" fill="#f8eedc" stroke="#221b17" strokeWidth="2" />
                  <circle cx="60" cy="46" r="5" fill="#221b17" />
                  <circle cx="63" cy="43" r="1.8" fill="#f8eedc" />
                </>
              )}
            </g>

            {/* 嘴巴與伸出的長舌 */}
            <path
              d="M49 60 Q60 66 71 60"
              fill="none"
              stroke="#221b17"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d={
                kasaActive
                  ? 'M55 62 C52 78 62 94 74 84 C78 80 72 72 65 76 L64 62 Z'
                  : 'M57 62 L63 62 L62 65 L58 65 Z'
              }
              fill="#e3564c"
              stroke="#221b17"
              strokeWidth="1.8"
              strokeLinejoin="round"
              className="transition-all duration-200"
            />
          </svg>
        </div>

        <div>
          <p className="font-display text-lg font-medium tracking-wider text-sumi">
            唐傘小僧
          </p>
          <p className="mt-1 text-xs text-sumi-muted">
            {kasaActive ? '眨眼吐舌中！' : '滑過或點擊看看'}
          </p>
        </div>
      </button>

      {/* 提燈妖 */}
      <button
        type="button"
        onMouseEnter={() => setLanternActive(true)}
        onMouseLeave={() => setLanternActive(false)}
        onFocus={() => setLanternActive(true)}
        onBlur={() => setLanternActive(false)}
        onClick={() => setLanternActive((prev) => !prev)}
        aria-pressed={lanternActive}
        aria-label="提燈妖，滑過或點擊會張大嘴巴"
        className="group flex flex-col items-center gap-3 rounded-sm border border-ink-border bg-washi-soft/80 px-6 py-6 text-center transition-colors duration-200 hover:border-vermilion focus-visible:border-vermilion"
      >
        <div
          className={`transition-transform duration-200 ${
            lanternActive ? 'scale-105 -rotate-3' : 'scale-100 rotate-0'
          }`}
        >
          <svg
            viewBox="0 0 120 120"
            className="h-28 w-28"
            aria-hidden="true"
          >
            {/* 提把繩 */}
            <path d="M60 6 V18" stroke="#b57e36" strokeWidth="2.5" />
            {/* 暖光外暈 */}
            <circle
              cx="60"
              cy="60"
              r="42"
              fill="#f0a852"
              opacity={lanternActive ? '0.28' : '0.1'}
              className="transition-opacity duration-200"
            />
            {/* 上下黑漆蓋 */}
            <rect x="40" y="18" width="40" height="8" rx="2" fill="#271d18" />
            <rect x="42" y="96" width="36" height="8" rx="2" fill="#271d18" />
            {/* 提燈主體 */}
            <ellipse
              cx="60"
              cy="60"
              rx="32"
              ry="38"
              fill={lanternActive ? '#f4c77b' : '#ecd0a0'}
              stroke="#4a3122"
              strokeWidth="2.5"
              className="transition-colors duration-200"
            />
            {/* 竹骨線條 */}
            <path
              d="M32 42 Q60 36 88 42 M30 78 Q60 84 90 78"
              fill="none"
              stroke="#7b573b"
              strokeWidth="1.4"
              opacity="0.55"
            />

            {/* 眼睛 */}
            <circle cx="48" cy="40" r="4.5" fill="#221b17" />
            <circle cx="72" cy="40" r="4.5" fill="#221b17" />
            <circle cx="49.5" cy="38.5" r="1.5" fill="#fff4df" />
            <circle cx="73.5" cy="38.5" r="1.5" fill="#fff4df" />

            {/* 張大嘴的裂縫動畫 */}
            {lanternActive ? (
              <g>
                <path
                  d="M31 58 Q60 48 89 58 Q86 80 60 84 Q34 80 31 58 Z"
                  fill="#401815"
                  stroke="#221b17"
                  strokeWidth="2"
                />
                {/* 上排小牙 */}
                <path
                  d="M42 56 L46 62 L50 55 M56 54 L60 60 L64 54 M70 55 L74 62 L78 56"
                  fill="#f8eedc"
                />
                {/* 紅舌頭 */}
                <path
                  d="M44 74 Q60 66 76 74 Q68 83 60 83 Q52 83 44 74 Z"
                  fill="#df5b4c"
                />
              </g>
            ) : (
              <path
                d="M35 61 Q60 66 85 61"
                fill="none"
                stroke="#4a3122"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            )}
          </svg>
        </div>

        <div>
          <p className="font-display text-lg font-medium tracking-wider text-sumi">
            提燈妖
          </p>
          <p className="mt-1 text-xs text-sumi-muted">
            {lanternActive ? '張大嘴巴哈囉！' : '滑過或點擊看看'}
          </p>
        </div>
      </button>
    </div>
  );
}
