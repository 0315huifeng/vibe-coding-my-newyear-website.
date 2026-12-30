import { useEffect, useState } from 'react';
import { Snowflake, Trash2, X } from 'lucide-react';
import {
  SAFE_DESKTOP_STAR_SLOTS,
  SAFE_MOBILE_STAR_SLOTS,
  formatWishDate,
  type WishItem,
} from '../utils/wishes';

const HERO_SNOWFLAKES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: ((i * 37) % 98) + 1,
  top: (i * 19) % 92,
  size: 4 + (i % 4) * 2,
  dur: 8 + (i % 6) * 1.8,
  delay: -(i * 0.85),
  drift: `${(i % 2 === 0 ? 1 : -1) * (10 + (i % 5) * 6)}px`,
  op: 0.52 + (i % 4) * 0.12,
}));

interface HyakkiHeroSceneProps {
  wishes: WishItem[];
  recentWishId: string | null;
  onDeleteWish: (id: string) => void;
  snowEnabled: boolean;
  onToggleSnow: (next: boolean) => void;
}

/** 寫實解剖頭骨（3/4 側面、微低頭；顴骨從眼窩下緣自然弧形延伸至耳側） */
function RealisticSkull({ prefix }: { prefix: string }) {
  return (
    <g>
      {/* 枕骨至頸椎暗底 */}
      <g fill="#8E969E" stroke="#1C1C1C" strokeLinejoin="round">
        <path
          d="M170 248 Q176 280 186 308 L216 302 Q204 274 202 242 Z"
          strokeWidth="2.8"
        />
        <path d="M178 266 Q192 262 204 258" fill="none" strokeWidth="1.6" />
        <path d="M182 284 Q198 280 210 276" fill="none" strokeWidth="1.6" />
        <path
          d="M112 184 Q124 236 168 258 L206 244 Q182 212 162 174 Z"
          fill="#6C7D91"
          strokeWidth="2.6"
        />
      </g>

      {/* 套色微偏移底層（木版畫 1.5px 註冊偏移感） */}
      <path
        transform="translate(-1.5, 1.5)"
        d="M92 152 C88 78, 146 22, 224 22 C288 22, 336 62, 344 126 C348 148, 354 166, 360 182 C356 196, 346 204, 342 214 L348 242 C346 254, 338 262, 326 266 L328 286 C318 296, 296 300, 272 298 L256 296 C236 302, 214 294, 194 278 C178 266, 166 252, 152 242 C116 226, 94 198, 92 152 Z"
        fill="#7E8FA2"
        opacity="0.3"
      />

      {/* 主頭顱骨（頂骨、額骨、融合面骨一體輪廓） */}
      <path
        d="M92 152 C88 78, 146 22, 224 22 C288 22, 336 62, 344 126 C348 148, 354 166, 360 182 C356 196, 346 204, 342 214 L348 242 C346 254, 338 262, 326 266 L328 286 C318 296, 296 300, 272 298 L256 296 C236 302, 214 294, 194 278 C178 266, 166 252, 152 242 C116 226, 94 198, 92 152 Z"
        fill="#EDE1C8"
        stroke="#1C1C1C"
        strokeWidth="3.6"
        strokeLinejoin="round"
      />

      {/* 平塗灰藍體積暗面（頂骨左側、顳窩深凹、額角陰影） */}
      <path
        d="M94 152 C92 86, 142 32, 210 25 C172 48, 144 92, 146 142 C148 176, 164 206, 192 228 L174 246 C126 228, 96 196, 94 152 Z"
        fill="#8394A6"
        opacity="0.62"
      />
      {/* 顳窩（Temple Fossa，位於顴弓上方自然凹入） */}
      <path
        d="M170 144 C188 122, 220 120, 238 142 C232 168, 216 188, 186 194 C172 182, 164 164, 170 144 Z"
        fill="#5D6F82"
        opacity="0.68"
      />
      {/* 眉骨下方陰影帶 */}
      <path
        d="M232 144 C264 134, 314 138, 346 154 L344 166 C308 152, 266 150, 232 162 Z"
        fill="#4D5F73"
        opacity="0.72"
      />

      {/* 骨面融合式弧形顴骨與顴弓（從眼窩下緣流暢延伸至耳側，非直棍） */}
      <path
        d="M164 198 C184 188, 210 190, 234 198 C256 206, 282 212, 302 204 C308 214, 304 228, 290 236 C272 246, 250 242, 228 232 C206 222, 182 216, 162 218 Z"
        fill="#E9DEC6"
        stroke="#1C1C1C"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* 顴骨下緣弧形凹陷暗面（自然銜接臉頰與上顎） */}
      <path
        d="M164 218 C188 216, 212 224, 234 236 C256 248, 276 248, 292 238 L280 264 C258 272, 234 266, 214 252 C196 240, 178 232, 164 228 Z"
        fill="#6A7C8F"
        opacity="0.72"
      />
      {/* 顴弓內孔微陰影（耳側弧線轉折，與頭顱融合） */}
      <path
        d="M180 202 C196 196, 214 198, 228 206 C214 212, 196 212, 180 208 Z"
        fill="#2E3D52"
        opacity="0.58"
      />
      {/* 顴骨受光細弧線 */}
      <path
        d="M236 204 C258 214, 280 218, 296 210"
        fill="none"
        stroke="#F7F0DF"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.82"
      />

      {/* 骨縫與裂紋細節（細墨線） */}
      <g fill="none" stroke="#1C1C1C" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M188 26 L194 38 L187 50 L195 62 L189 75 L196 88 L191 104"
          strokeWidth="1.35"
          opacity="0.72"
        />
        <path d="M242 36 L236 52 L244 66 L238 78" strokeWidth="1.15" opacity="0.62" />
        <path d="M132 108 L146 118 L141 132 L154 140" strokeWidth="1.2" opacity="0.65" />
        <path d="M276 86 L282 100 L277 110" strokeWidth="1.05" opacity="0.55" />
        <path d="M198 112 Q216 106 232 114" strokeWidth="1.1" opacity="0.55" />
      </g>

      {/* 木版畫平行刻痕 */}
      <g stroke="#1C1C1C" strokeWidth="1" opacity="0.44" strokeLinecap="round">
        <line x1="108" y1="126" x2="128" y2="118" />
        <line x1="106" y1="138" x2="130" y2="128" />
        <line x1="108" y1="150" x2="134" y2="139" />
        <line x1="112" y1="162" x2="140" y2="150" />
        <line x1="118" y1="174" x2="146" y2="162" />
        <line x1="126" y1="186" x2="152" y2="174" />
        <line x1="182" y1="152" x2="210" y2="140" />
        <line x1="180" y1="164" x2="216" y2="148" />
        <line x1="184" y1="176" x2="218" y2="160" />
        <line x1="226" y1="244" x2="256" y2="236" />
        <line x1="234" y1="254" x2="266" y2="246" />
      </g>

      {/* 左眼窩（近側深陷不對稱，內藏微弱青色鬼火） */}
      <g>
        <path
          d="M242 162 C254 148, 286 146, 300 162 C304 176, 300 198, 286 206 C268 214, 244 206, 238 190 C235 178, 236 168, 242 162 Z"
          fill="#101824"
          stroke="#1C1C1C"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M242 162 C256 150, 282 150, 294 162 C278 160, 258 164, 246 184 Z"
          fill="#22324A"
        />
        <path
          d="M272 192 C267 186, 266 178, 271 171 C274 176, 279 181, 277 189 C276 193, 273 194, 272 192 Z"
          fill="#6FC7B8"
          opacity="0.78"
          className="anim-wisp-orbit"
        />
        <circle cx="272" cy="186" r="2.2" fill="#E8FBF6" opacity="0.88" />
      </g>

      {/* 右眼窩（遠側透視收窄，深陷黑暗） */}
      <g>
        <path
          d="M320 158 C330 148, 344 150, 349 164 C351 178, 348 196, 338 202 C328 204, 318 196, 316 182 C315 172, 316 164, 320 158 Z"
          fill="#0E1520"
          stroke="#1C1C1C"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M332 190 C329 185, 329 179, 333 174 C335 178, 338 182, 336 188 Z"
          fill="#6FC7B8"
          opacity="0.62"
          className="anim-wisp-orbit"
          style={{ animationDelay: '-1.4s' }}
        />
      </g>

      {/* 額骨眉脊重墨轉折 */}
      <path
        d="M230 148 C262 134, 304 136, 346 146"
        fill="none"
        stroke="#1C1C1C"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* 梨狀鼻腔（含鼻中隔） */}
      <g>
        <path
          d="M308 188 C312 186, 316 196, 322 214 C326 226, 320 236, 310 236 C300 236, 294 226, 298 214 C302 200, 305 190, 308 188 Z"
          fill="#101824"
          stroke="#1C1C1C"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <line x1="309" y1="196" x2="310" y2="235" stroke="#B7A990" strokeWidth="1.8" />
        <path d="M304 166 L310 188" fill="none" stroke="#1C1C1C" strokeWidth="2.1" strokeLinecap="round" />
      </g>

      {/* 微張下顎骨與黑暗口腔 */}
      <g>
        <path
          d="M250 284 C278 294, 318 294, 338 282 L334 320 C310 330, 274 328, 248 312 Z"
          fill="#0D1420"
        />
        <path
          d="M174 220 L204 224 L214 282 C222 302, 246 318, 286 322 C314 324, 334 316, 342 302 L346 324 C344 342, 330 356, 306 360 C272 364, 232 356, 200 334 C182 320, 174 300, 172 276 Z"
          fill="#DFD2B7"
          stroke="#1C1C1C"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M176 226 L202 228 L210 288 C218 312, 242 332, 278 340 L264 358 C226 352, 194 334, 180 306 Z"
          fill="#7B8B9D"
          opacity="0.62"
        />
        <g fill="#F4ECDA" stroke="#1C1C1C" strokeWidth="1.5">
          <rect x="260" y="308" width="11" height="14" rx="2" />
          <rect x="272" y="310" width="11" height="15" rx="2" />
          <rect x="284" y="311" width="11" height="15" rx="2" />
          <rect x="296" y="310" width="11" height="15" rx="2" />
          <rect x="308" y="308" width="10" height="14" rx="2" />
          <rect x="319" y="305" width="9" height="14" rx="2" />
          <rect x="329" y="301" width="7" height="13" rx="2" />
        </g>
        <path d="M278 348 Q306 352 330 342" fill="none" stroke="#1C1C1C" strokeWidth="1.5" opacity="0.55" />
      </g>

      {/* 上顎牙齒列 */}
      <g fill="#F4ECDA" stroke="#1C1C1C" strokeWidth="1.6">
        <path d="M250 264 L261 266 L260 286 L249 283 Z" />
        <path d="M262 266 L274 268 L273 289 L261 287 Z" />
        <path d="M275 268 L287 269 L286 291 L274 290 Z" />
        <path d="M288 269 L300 269 L299 292 L287 291 Z" />
        <path d="M301 269 L312 268 L311 290 L300 292 Z" />
        <path d="M313 268 L322 266 L321 287 L312 289 Z" />
        <path d="M323 266 L331 263 L330 284 L322 286 Z" />
        <path d="M332 263 L338 259 L337 280 L331 283 Z" />
      </g>
      <path
        d="M248 261 C278 270, 316 268, 340 256"
        fill="none"
        stroke="#1C1C1C"
        strokeWidth="1.6"
        opacity="0.7"
      />
      <path
        d="M222 32 C258 32, 294 50, 314 82 C292 60, 260 46, 224 46 C206 46, 194 42, 222 32 Z"
        fill="#F6EEDB"
        opacity="0.72"
      />
      <title id={`${prefix}-skull-title`}>骸骨頭顱</title>
    </g>
  );
}

/** 寫實骨架右前臂＋腕骨＋掌骨＋五指（起點 (-68, 28) 精準銜接右肘關節） */
function ReachingBoneHand() {
  return (
    <g>
      {/* 前臂雙骨：橈骨與尺骨 */}
      <path
        d="M-68 18 L58 68 L52 84 L-76 38 Z"
        fill="#DDD0B5"
        stroke="#1C1C1C"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M-62 36 L48 84 L42 96 L-68 52 Z"
        fill="#8A99A8"
        stroke="#1C1C1C"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* 腕骨群 */}
      <g fill="#E6DAC2" stroke="#1C1C1C" strokeWidth="2.2">
        <ellipse cx="64" cy="74" rx="14" ry="11" />
        <ellipse cx="78" cy="84" rx="12" ry="9" />
      </g>

      {/* 手背掌骨 */}
      <g stroke="#1C1C1C" strokeWidth="2.6" strokeLinejoin="round">
        <path d="M72 80 L134 106 L124 148 L64 114 Z" fill="#182230" stroke="none" />
        <path d="M84 70 L144 76 L142 90 L80 84 Z" fill="#EFE4CC" />
        <path d="M82 82 L148 96 L144 110 L78 96 Z" fill="#E8DBC2" />
        <path d="M78 94 L138 118 L133 130 L72 106 Z" fill="#DACCB2" />
        <path d="M72 104 L124 134 L118 145 L66 114 Z" fill="#CFC0A5" />
      </g>

      {/* 拇指 */}
      <g fill="#EDE2CA" stroke="#1C1C1C" strokeWidth="2.6" strokeLinejoin="round">
        <path d="M78 104 L98 134 L88 142 L66 114 Z" />
        <path d="M96 134 L106 164 L94 168 L84 138 Z" fill="#D5C6AA" />
        <path d="M104 162 L94 186 L86 180 L94 160 Z" fill="#C4B59A" />
        <circle cx="93" cy="138" r="5" fill="#F2E6CE" strokeWidth="1.8" />
        <circle cx="100" cy="164" r="4.4" fill="#E2D5BB" strokeWidth="1.8" />
      </g>

      {/* 食指 */}
      <g fill="#F0E5CE" stroke="#1C1C1C" strokeWidth="2.6" strokeLinejoin="round">
        <path d="M144 76 L192 84 L190 96 L142 90 Z" />
        <path d="M192 85 L226 114 L216 124 L184 96 Z" fill="#E2D5BA" />
        <path d="M224 114 L236 146 L224 148 L214 120 Z" fill="#C7B99F" />
        <circle cx="144" cy="83" r="6.2" fill="#F5ECD8" strokeWidth="2" />
        <circle cx="190" cy="91" r="5.2" fill="#EDE1C8" strokeWidth="1.9" />
        <circle cx="221" cy="118" r="4.4" fill="#DCD0B6" strokeWidth="1.8" />
      </g>

      {/* 中指 */}
      <g fill="#EDE2CA" stroke="#1C1C1C" strokeWidth="2.6" strokeLinejoin="round">
        <path d="M147 97 L200 112 L196 126 L143 111 Z" />
        <path d="M199 114 L228 150 L216 158 L189 124 Z" fill="#DFD1B5" />
        <path d="M226 150 L232 184 L220 184 L214 156 Z" fill="#C2B49A" />
        <circle cx="147" cy="104" r="6.5" fill="#F2E6CE" strokeWidth="2" />
        <circle cx="196" cy="120" r="5.5" fill="#EAE0C8" strokeWidth="1.9" />
        <circle cx="222" cy="154" r="4.5" fill="#D5C8AE" strokeWidth="1.8" />
      </g>

      {/* 無名指 */}
      <g fill="#E3D6BC" stroke="#1C1C1C" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M136 118 L184 140 L178 152 L130 130 Z" />
        <path d="M182 142 L202 176 L190 182 L172 150 Z" fill="#D3C4A8" />
        <path d="M200 176 L198 204 L188 202 L189 180 Z" fill="#B8AA92" />
        <circle cx="136" cy="124" r="6" fill="#EDE1C8" strokeWidth="1.9" />
        <circle cx="179" cy="147" r="5" fill="#DDD0B6" strokeWidth="1.8" />
        <circle cx="196" cy="179" r="4.2" fill="#C9BCA4" strokeWidth="1.7" />
      </g>

      {/* 小指 */}
      <g fill="#D7C9AE" stroke="#1C1C1C" strokeWidth="2.4" strokeLinejoin="round">
        <path d="M122 134 L160 160 L153 171 L116 144 Z" />
        <path d="M158 162 L166 190 L155 193 L148 168 Z" fill="#C3B59B" />
        <path d="M164 190 L156 212 L148 208 L155 190 Z" fill="#A99D86" />
        <circle cx="122" cy="139" r="5.2" fill="#E3D6BC" strokeWidth="1.8" />
        <circle cx="155" cy="166" r="4.4" fill="#CFC1A6" strokeWidth="1.7" />
      </g>
    </g>
  );
}

/** 傳統石燈籠 */
function StoneLantern({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <polygon
        points="-14,0 14,0 0,-12"
        fill="#596472"
        stroke="#1C1C1C"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="0" cy="-14" r="3" fill="#6F7B88" stroke="#1C1C1C" strokeWidth="1.6" />
      <rect x="-8" y="0" width="16" height="14" fill="#3D4652" stroke="#1C1C1C" strokeWidth="2" />
      <rect x="-4.5" y="3" width="9" height="8" fill="#F2D28B" />
      <circle cx="0" cy="7" r="2.2" fill="#C73E3A" opacity="0.6" />
      <rect x="-11" y="14" width="22" height="5" fill="#525D6B" stroke="#1C1C1C" strokeWidth="1.8" />
      <rect x="-5" y="19" width="10" height="22" fill="#46515E" stroke="#1C1C1C" strokeWidth="1.9" />
      <polygon
        points="-12,41 12,41 15,48 -15,48"
        fill="#39434F"
        stroke="#1C1C1C"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** 明神式朱紅鳥居（清晰朱紅輪廓，無文字扁額） */
function SmallTorii({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g transform="translate(-1.5, 1.5)" opacity="0.38">
        <rect x="-36" y="-82" width="12" height="106" fill="#1C1C1C" />
        <rect x="24" y="-82" width="12" height="106" fill="#1C1C1C" />
      </g>
      <polygon
        points="-34,-82 -22,-82 -28,26 -42,26"
        fill="#C73E3A"
        stroke="#1C1C1C"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <polygon
        points="22,-82 34,-82 42,26 28,26"
        fill="#C73E3A"
        stroke="#1C1C1C"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <rect x="-45" y="18" width="20" height="12" fill="#2A3038" stroke="#1C1C1C" strokeWidth="2.2" />
      <rect x="25" y="18" width="20" height="12" fill="#2A3038" stroke="#1C1C1C" strokeWidth="2.2" />
      <rect
        x="-54"
        y="-62"
        width="108"
        height="11"
        fill="#C73E3A"
        stroke="#1C1C1C"
        strokeWidth="2.6"
      />
      <rect
        x="-9"
        y="-80"
        width="18"
        height="21"
        fill="#1C1C1C"
        stroke="#C73E3A"
        strokeWidth="2"
      />
      <path
        d="M-66 -88 Q0 -76 66 -88 L62 -76 Q0 -66 -62 -76 Z"
        fill="#C73E3A"
        stroke="#1C1C1C"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M-74 -97 Q0 -83 74 -97 L69 -86 Q0 -74 -69 -86 Z"
        fill="#1C1C1C"
        stroke="#1C1C1C"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** 放大清楚的紅富士（上半部完整露出，山腳配橫過雲霞） */
function RedFuji({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        d="M-182 146 Q-92 84 -28 4 L24 4 Q86 86 186 146 Z"
        fill="#C73E3A"
        stroke="#1C1C1C"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M-182 146 Q-92 84 -28 4 L-6 4 Q-52 86 -118 146 Z"
        fill="#8E2B2A"
        opacity="0.72"
      />
      <path
        d="M-28 4 L24 4 Q38 22 52 38 L34 31 L20 46 L4 32 L-12 48 L-26 30 L-46 39 Q-35 22 -28 4 Z"
        fill="#F2E6CE"
        stroke="#1C1C1C"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* 橫過山腳的浮世繪雲霞 */}
      <g className="anim-cloud-right">
        <path
          d="M-228 124 C-178 108, -118 118, -62 110 C-14 104, 48 118, 126 112 C180 108, 218 120, 238 132 L232 152 C164 142, 88 154, 10 144 C-82 136, -162 150, -230 144 Z"
          fill="#E5D7BC"
          stroke="#1C1C1C"
          strokeWidth="1.7"
          opacity="0.92"
        />
      </g>
    </g>
  );
}

/** 北齋風向左捲曲巨浪：尖銳爪狀碎浪花＋飛沫＋多層順水勢藍色流線（非手套狀） */
function HokusaiClawWave() {
  return (
    <g>
      {/* 巨浪深藍主浪壁（向右／向下超出畫面邊緣） */}
      <path
        d="M1330 740 L1330 340 C1232 324, 1132 340, 1054 388 C992 426, 944 416, 908 386 C890 370, 868 370, 852 388 C880 398, 904 420, 916 452 C928 484, 916 522, 886 554 C842 600, 772 634, 692 666 L640 740 Z"
        fill="#1B3558"
        stroke="#1C1C1C"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* 多層順水勢的靛青與灰藍流線色帶 */}
      <path
        d="M1324 386 C1222 372, 1126 392, 1044 446 C996 478, 956 526, 908 588 C966 550, 1020 508, 1084 468 C1158 422, 1236 410, 1324 424 Z"
        fill="#2E537D"
        opacity="0.92"
      />
      <path
        d="M1324 452 C1216 442, 1122 470, 1038 534 C978 580, 922 638, 864 720 L972 720 C1026 648, 1084 590, 1148 544 C1210 500, 1266 486, 1324 494 Z"
        fill="#12243C"
      />
      <path
        d="M1324 532 C1232 526, 1146 560, 1072 628 C1044 654, 1018 684, 994 720 L1082 720 C1126 658, 1184 612, 1254 584 C1280 574, 1304 568, 1324 566 Z"
        fill="#224268"
        opacity="0.88"
      />
      {/* 細白流線筋脈（順著浪體捲曲） */}
      <g fill="none" stroke="#EDE2CC" strokeWidth="2.4" strokeLinecap="round" opacity="0.78">
        <path d="M1298 362 C1202 350, 1112 372, 1030 426 C980 458, 942 448, 912 420" />
        <path d="M1308 408 C1208 398, 1118 424, 1038 480 C988 516, 946 558, 902 606" />
        <path d="M1306 462 C1204 456, 1114 492, 1036 558" />
        <path d="M1310 518 C1218 514, 1136 554, 1064 622" />
      </g>

      {/* 浪峰邊緣：許多大小不一的銳利爪狀小浪花（向左捲曲，不蓋住骸骨手） */}
      <g fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2.1" strokeLinejoin="round">
        {/* 主浪峰白色細長浪鉤 */}
        <path d="M1054 388 C1018 352, 974 338, 926 344 C942 352, 954 362, 958 372 C924 358, 888 358, 856 376 C878 378, 892 384, 900 396 C872 390, 846 398, 828 416 C848 410, 866 412, 878 422 C856 426, 838 442, 830 462 C850 448, 868 444, 886 448 C876 460, 874 474, 882 486 C892 464, 910 448, 932 440 C930 456, 934 470, 944 478 C948 456, 962 436, 986 424 C1010 412, 1036 404, 1062 406 Z" />
        {/* 左上散出尖爪浪尖 */}
        <path d="M926 344 C908 326, 886 318, 866 322 C880 330, 888 338, 892 348 C904 344, 916 342, 926 344 Z" />
        <path d="M884 374 C862 362, 840 364, 824 378 C840 376, 854 380, 864 388 Z" />
        {/* 浪脊第二排碎浪爪 */}
        <path d="M1118 356 C1094 334, 1064 328, 1034 336 C1050 342, 1060 350, 1066 360 C1046 354, 1024 358, 1008 370 C1034 366, 1062 368, 1088 380 Z" />
      </g>

      {/* 浪花內細墨線刻畫水勢 */}
      <g fill="none" stroke="#1C1C1C" strokeWidth="1.25" strokeLinecap="round" opacity="0.62">
        <path d="M968 356 C944 358, 920 368, 898 382" />
        <path d="M998 376 C970 378, 944 392, 920 412" />
        <path d="M920 416 C894 420, 872 434, 856 452" />
      </g>

      {/* 大小不一的飛沫水滴 */}
      <g fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="1.2">
        <circle cx="848" cy="340" r="4.2" />
        <circle cx="826" cy="356" r="2.8" />
        <circle cx="812" cy="392" r="3.4" />
        <circle cx="804" cy="436" r="2.5" />
        <circle cx="822" cy="480" r="3" />
        <circle cx="878" cy="306" r="3.6" />
        <circle cx="912" cy="312" r="2.4" />
        <circle cx="956" cy="318" r="3.2" />
        <circle cx="998" cy="312" r="2.2" />
        <circle cx="1018" cy="336" r="2.8" />
        <circle cx="860" cy="498" r="2.4" />
      </g>
    </g>
  );
}

/** 桌機版完整浮世繪版畫（1280×720） */
function DesktopWoodblockSvg() {
  return (
    <svg
      viewBox="0 0 1280 720"
      preserveAspectRatio="xMidYMid slice"
      className="hidden h-full w-full md:block"
      role="img"
      aria-label="江戶浮世繪木版畫：巨大骸骨從雲霧山影後探出，左右雙臂與骨架完整相連，遠景有紅富士與雲霞，下方清晰朱紅鳥居，右側北齋風爪狀巨浪向左捲起"
    >
      <defs>
        {/* 上方深藍夜空，接近海面處暈染成米色與暗橘色 */}
        <linearGradient id="d-sky-bokashi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0D1B30" />
          <stop offset="36%" stopColor="#1F3A5F" />
          <stop offset="56%" stopColor="#355275" />
          <stop offset="68%" stopColor="#C8B190" />
          <stop offset="80%" stopColor="#A6603F" />
          <stop offset="100%" stopColor="#5B3832" />
        </linearGradient>
        <linearGradient id="d-sea-bokashi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1F3A5F" />
          <stop offset="48%" stopColor="#142845" />
          <stop offset="100%" stopColor="#0B1626" />
        </linearGradient>
        <pattern id="d-woodgrain" width="160" height="16" patternUnits="userSpaceOnUse">
          <path
            d="M0 4 Q40 2 80 5 T160 4 M0 12 Q50 10 100 13 T160 12"
            fill="none"
            stroke="#1C1C1C"
            strokeWidth="0.6"
            opacity="0.08"
          />
        </pattern>
      </defs>

      {/* === 圖層 1：sky（深藍暈染至地平線米色／暗橘，加上 2 條浮世繪雲霞） === */}
      <g id="sky">
        <rect x="0" y="0" width="1280" height="720" fill="url(#d-sky-bokashi)" />
        {/* 浮世繪雲霞 1：左側中空 */}
        <g className="anim-cloud-left" opacity="0.72">
          <path
            d="M-30 198 C56 178, 134 188, 212 178 C258 172, 294 184, 318 194 C248 202, 168 208, 86 206 C38 206, 2 212, -30 214 Z"
            fill="#E3D2B6"
          />
        </g>
        {/* 浮世繪雲霞 2：右中遠方水平霞帶（位於名字下方、富士山腰際） */}
        <g className="anim-cloud-right" opacity="0.62">
          <path
            d="M520 356 C618 338, 728 348, 822 338 C908 328, 996 346, 1084 338 C1150 332, 1218 344, 1296 356 L1296 374 C1198 364, 1088 376, 976 368 C864 360, 742 372, 624 366 C580 364, 548 368, 520 370 Z"
            fill="#F2E6CE"
          />
        </g>
        <rect x="0" y="0" width="1280" height="720" fill="url(#d-woodgrain)" />
      </g>

      {/* === 圖層 2：fuji（往左移並放大，上半部完整露出不被巨浪遮住） === */}
      <g id="fuji">
        <RedFuji x={838} y={248} scale={1.08} />
      </g>

      {/* === 圖層 3：sea（遠海水平波紋） === */}
      <g id="sea">
        <rect x="0" y="424" width="1280" height="296" fill="url(#d-sea-bokashi)" />
        <g fill="none" stroke="#4D7198" strokeWidth="1.6" opacity="0.58">
          <path d="M0 448 Q190 438 380 450 T780 446 T1280 452" />
          <path d="M0 478 Q220 466 440 482 T900 476 T1280 484" />
          <path d="M0 514 Q260 500 520 516 T1040 508 T1280 518" />
        </g>
      </g>

      {/* === 圖層 4：skeleton（移除生硬直邊，改為山稜線與雲霧；完整左右雙臂與肋骨鎖骨） === */}
      <g id="skeleton">
        {/* 柔和起伏的遠山暗影與雲霧，襯托骸骨與鳥居朱紅輪廓，絕無垂直硬邊 */}
        <path
          d="M-30 296 C64 252, 168 274, 266 322 C354 366, 444 378, 532 418 C596 446, 652 468, 718 504 C778 538, 834 576, 892 646 L940 730 L-30 730 Z"
          fill="#0B1628"
          opacity="0.9"
        />
        <path
          d="M-20 484 C92 456, 206 472, 312 458 C416 446, 518 468, 622 496 C698 518, 764 560, 824 624 L824 720 L-20 720 Z"
          fill="#091220"
          opacity="0.82"
        />

        {/* 胸腔深暗背景 */}
        <path
          d="M126 426 Q268 400 402 424 L388 594 Q256 624 124 590 Z"
          fill="#08101C"
        />

        {/* 上段頸椎（順勢銜接頭顱底部 (288,311) → 胸椎） */}
        <g fill="#7C8996" stroke="#1C1C1C" strokeWidth="2.2">
          <rect x="272" y="314" width="28" height="19" rx="4" transform="rotate(-12 286 324)" />
          <rect x="262" y="334" width="30" height="19" rx="4" transform="rotate(-8 277 344)" />
          <rect x="254" y="354" width="30" height="19" rx="4" transform="rotate(-4 269 364)" />
          <rect x="248" y="374" width="32" height="19" rx="4" />
          <rect x="246" y="394" width="32" height="19" rx="4" />
          <rect x="246" y="416" width="32" height="19" rx="4" />
          <rect x="246" y="438" width="32" height="19" rx="4" />
          <rect x="246" y="460" width="32" height="19" rx="4" />
          <rect x="246" y="482" width="32" height="19" rx="4" />
        </g>

        {/* 左臂完整鏈條：左肩 → 左上臂 → 左肘關節 → 左前臂雙骨自然延伸至畫面外 */}
        <g>
          {/* 左肩球關節 */}
          <circle cx="118" cy="424" r="20" fill="#C9C0B0" stroke="#1C1C1C" strokeWidth="3" />
          {/* 左上臂（Humerus） */}
          <path
            d="M108 430 L34 528 L58 544 L132 442 Z"
            fill="#A9B0B6"
            stroke="#1C1C1C"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* 左肘關節 */}
          <circle cx="46" cy="536" r="16" fill="#C4C0B5" stroke="#1C1C1C" strokeWidth="2.8" />
          {/* 左前臂（橈骨＋尺骨延伸至畫面左側／下方邊界外） */}
          <path
            d="M36 528 L-52 622 L-38 634 L48 542 Z"
            fill="#CFC3AC"
            stroke="#1C1C1C"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M46 540 L-36 638 L-22 648 L58 552 Z"
            fill="#8E9BA8"
            stroke="#1C1C1C"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </g>

        {/* 右臂上段：右肩 → 右上臂 → 右肘關節（位置遠離下巴，順接 #hands 前臂） */}
        <g>
          <circle cx="418" cy="422" r="20" fill="#E3D6BC" stroke="#1C1C1C" strokeWidth="3" />
          <path
            d="M424 410 L542 460 L530 486 L410 434 Z"
            fill="#D8CBB1"
            stroke="#1C1C1C"
            strokeWidth="3.1"
            strokeLinejoin="round"
          />
          {/* 右肘關節（精準銜接 #hands 前臂起點） */}
          <circle cx="534" cy="472" r="16" fill="#E3D6BC" stroke="#1C1C1C" strokeWidth="2.9" />
        </g>

        {/* 左右鎖骨（對稱合理 3/4 透視弧線，直達雙肩關節） */}
        <path
          d="M118 418 C164 398, 206 406, 250 398 L250 412 C206 420, 166 412, 120 434 Z"
          fill="#DFD2B8"
          stroke="#1C1C1C"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M280 398 C326 392, 372 396, 418 414 L414 428 C368 412, 326 406, 280 412 Z"
          fill="#EFE3CC"
          stroke="#1C1C1C"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />

        {/* 胸骨（Manubrium + Sternum，略向右轉呈現 3/4 透視） */}
        <path
          d="M250 396 L286 394 L290 428 L282 528 L266 542 L254 528 L248 428 Z"
          fill="#E8DBC2"
          stroke="#1C1C1C"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <line x1="250" y1="428" x2="288" y2="428" stroke="#1C1C1C" strokeWidth="2" />

        {/* 左側肋骨群（完整 7 根自然彎曲） */}
        <g fill="#D5C8AE" stroke="#1C1C1C" strokeWidth="2.5" strokeLinejoin="round">
          <path d="M132 440 C166 424, 206 424, 250 432 L250 444 C208 438, 168 438, 136 454 Z" />
          <path d="M122 468 C158 450, 204 448, 250 456 L250 468 C206 462, 162 464, 128 482 Z" />
          <path d="M116 496 C154 476, 202 474, 252 482 L252 494 C204 488, 158 492, 124 510 Z" />
          <path d="M116 524 C154 504, 202 500, 252 508 L250 520 C202 514, 158 518, 124 538 Z" />
          <path d="M120 552 C156 534, 202 528, 246 536 L242 548 C200 542, 158 548, 128 564 Z" />
          <path d="M130 578 C162 562, 198 558, 232 564 L228 576 C196 572, 162 576, 138 590 Z" />
          <path d="M144 602 C170 590, 198 588, 222 592 L218 602 C194 600, 170 602, 152 612 Z" />
        </g>

        {/* 右側肋骨群（補齊完整 7 根，近側受光面較寬且符合 3/4 透視） */}
        <g fill="#EAE0C8" stroke="#1C1C1C" strokeWidth="2.5" strokeLinejoin="round">
          <path d="M286 428 C332 418, 376 422, 408 438 L400 452 C370 436, 330 432, 286 442 Z" />
          <path d="M286 454 C338 442, 384 448, 418 468 L410 482 C378 462, 336 456, 284 468 Z" />
          <path d="M286 482 C340 468, 388 476, 424 498 L414 512 C382 490, 336 482, 284 496 Z" />
          <path d="M284 510 C338 496, 386 504, 422 528 L412 542 C380 518, 334 510, 282 524 Z" />
          <path d="M282 538 C334 526, 378 534, 410 556 L400 568 C370 548, 330 540, 280 550 Z" />
          <path d="M286 566 C332 554, 370 562, 396 582 L386 594 C362 576, 328 568, 284 578 Z" />
          <path d="M296 592 C332 584, 360 588, 380 604 L372 614 C354 600, 328 596, 294 602 Z" />
        </g>
      </g>

      {/* === 圖層 5：skull（顴骨已修正為弧形骨面，下巴遠高於鳥居） === */}
      <g id="skull" transform="translate(96, 10) rotate(9 240 190) scale(1.06)">
        <RealisticSkull prefix="desktop" />
      </g>

      {/* === 圖層 6：torii（往下移並放大約 1.5 倍，背後深暗背景使朱紅輪廓清楚可見） === */}
      <g id="torii">
        {/* 參道暗底與石階 */}
        <path
          d="M238 720 C276 688, 298 666, 316 644 L420 644 C444 668, 476 692, 538 720 Z"
          fill="#28303D"
          stroke="#1C1C1C"
          strokeWidth="2.6"
        />
        <g stroke="#1C1C1C" strokeWidth="1.5" opacity="0.72">
          <line x1="306" y1="660" x2="432" y2="660" />
          <line x1="286" y1="680" x2="462" y2="680" />
          <line x1="262" y1="702" x2="500" y2="702" />
        </g>
        {/* 放大約 1.5 倍的朱紅鳥居（不與下巴重疊） */}
        <SmallTorii x={368} y={628} scale={1.16} />
      </g>

      {/* === 圖層 7：lanterns（兩側石燈籠依遠近縮小） === */}
      <g id="lanterns">
        <StoneLantern x={294} y={608} scale={0.44} />
        <StoneLantern x={442} y={608} scale={0.44} />
        <StoneLantern x={256} y={644} scale={0.72} />
        <StoneLantern x={486} y={646} scale={0.72} />
      </g>

      {/* === 圖層 8：wave-right（移動中的北齋風爪狀巨浪，位於右手掌右方絕不遮住手） === */}
      <g id="wave-right" className="anim-wave-main">
        <HokusaiClawWave />
      </g>

      {/* === 圖層 9：hands（放在巨浪上層，確保骸骨手掌與手指絕不被浪花遮住） === */}
      <g id="hands" transform="translate(584, 438) rotate(-14) scale(0.78)">
        <ReachingBoneHand />
      </g>

      {/* === 圖層 10：wave-front（底緣深色前景浪潮移動，供右下按鈕襯托） === */}
      <g id="wave-front" className="anim-wave-sub">
        <path
          d="M-30 676 C62 652, 146 668, 224 698 C294 676, 368 684, 438 706 C532 668, 636 658, 742 686 C836 644, 944 630, 1056 656 C1146 618, 1236 614, 1330 640 L1330 740 L-30 740 Z"
          fill="#0F2036"
          stroke="#1C1C1C"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M620 684 C716 646, 824 634, 926 662 C844 654, 750 664, 666 698 Z"
          fill="#F2E6CE"
          opacity="0.72"
        />
        <path
          d="M1018 660 C1114 622, 1218 618, 1316 646 C1222 634, 1124 644, 1044 678 Z"
          fill="#E5D9C0"
          opacity="0.76"
        />
      </g>

      {/* === 圖層 11：onibi（少量青色鬼火，外層定位避免 CSS transform 覆蓋） === */}
      <g id="onibi">
        <g transform="translate(198, 520)">
          <g className="anim-ghost">
            <path
              d="M0 -13 C-4 -6 -8 2 -5 9 C-1 13 5 13 7 8 C10 2 4 -6 0 -13 Z"
              fill="#6FC7B8"
              stroke="#1C1C1C"
              strokeWidth="1.4"
              opacity="0.82"
            />
            <circle cx="0" cy="3" r="2" fill="#F2E6CE" />
          </g>
        </g>
        <g transform="translate(508, 528)">
          <g className="anim-ghost" style={{ animationDelay: '-2.1s' }}>
            <path
              d="M0 -10 C-3 -4 -7 2 -4 7 C-1 10 4 10 6 6 C8 2 3 -4 0 -10 Z"
              fill="#6FC7B8"
              stroke="#1C1C1C"
              strokeWidth="1.2"
              opacity="0.78"
            />
            <circle cx="0" cy="2" r="1.7" fill="#F2E6CE" />
          </g>
        </g>
      </g>
    </svg>
  );
}

/** 手機版專屬直式重新構圖（430×640） */
function MobileWoodblockSvg() {
  return (
    <svg
      viewBox="0 0 430 640"
      preserveAspectRatio="xMidYMid slice"
      className="block h-full w-full md:hidden"
      role="img"
      aria-label="江戶浮世繪木版畫手機版：骸骨俯瞰放大鳥居與紅富士，右下爪狀巨浪不遮住骨架手掌"
    >
      <defs>
        <linearGradient id="m-sky-bokashi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0D1B30" />
          <stop offset="40%" stopColor="#1F3A5F" />
          <stop offset="60%" stopColor="#C8B190" />
          <stop offset="76%" stopColor="#A6603F" />
          <stop offset="100%" stopColor="#5B3832" />
        </linearGradient>
      </defs>

      <g data-layer="sky">
        <rect x="0" y="0" width="430" height="640" fill="url(#m-sky-bokashi)" />
        <g className="anim-cloud-left" opacity="0.65">
          <path
            d="M-20 120 C36 106, 94 114, 146 106 C108 122, 46 130, -20 132 Z"
            fill="#E3D2B6"
          />
        </g>
      </g>

      {/* 手機版紅富士：左移放大，上半部完整清晰 */}
      <g data-layer="fuji">
        <RedFuji x={324} y={248} scale={0.6} />
      </g>

      <g data-layer="sea">
        <rect x="0" y="346" width="430" height="294" fill="#142845" />
      </g>

      <g data-layer="skeleton">
        {/* 柔和山影雲霧（無生硬直邊） */}
        <path
          d="M-20 264 C66 238, 168 264, 246 318 C298 354, 330 402, 356 468 L374 640 L-20 640 Z"
          fill="#0B1628"
          opacity="0.92"
        />
        {/* 頸椎銜接 */}
        <g fill="#7C8996" stroke="#1C1C1C" strokeWidth="2">
          <rect x="116" y="316" width="24" height="16" rx="3" transform="rotate(-12 128 324)" />
          <rect x="108" y="336" width="26" height="16" rx="3" transform="rotate(-6 121 344)" />
          <rect x="104" y="356" width="26" height="16" rx="3" />
        </g>
        {/* 左肩＋左臂延伸至畫面外 */}
        <circle cx="44" cy="378" r="14" fill="#C9C0B0" stroke="#1C1C1C" strokeWidth="2.4" />
        <path d="M36 382 L-24 468 L-8 480 L52 392 Z" fill="#A9B0B6" stroke="#1C1C1C" strokeWidth="2.4" />
        {/* 鎖骨＋胸骨＋肋骨 */}
        <path d="M44 374 C76 360, 102 366, 128 362 L128 374 C102 378, 76 372, 46 386 Z" fill="#DFD2B8" stroke="#1C1C1C" strokeWidth="2.2" />
        <path d="M138 362 C168 358, 198 362, 224 376 L218 388 C194 374, 166 370, 138 374 Z" fill="#EFE3CC" stroke="#1C1C1C" strokeWidth="2.2" />
        <circle cx="226" cy="382" r="14" fill="#E3D6BC" stroke="#1C1C1C" strokeWidth="2.4" />
        <path d="M228 376 L278 394 L272 412 L222 392 Z" fill="#D8CBB1" stroke="#1C1C1C" strokeWidth="2.4" />
        <circle cx="276" cy="404" r="12" fill="#E3D6BC" stroke="#1C1C1C" strokeWidth="2.2" />
        <g fill="#E5D9C0" stroke="#1C1C1C" strokeWidth="2.1">
          <path d="M52 398 C86 386, 126 386, 162 394 L160 406 C126 398, 88 398, 56 410 Z" />
          <path d="M46 426 C86 412, 132 412, 174 422 L170 434 C130 426, 86 426, 52 438 Z" />
          <path d="M48 454 C88 440, 134 442, 176 452 L172 464 C132 456, 88 454, 54 466 Z" />
        </g>
      </g>

      {/* 手機版焦點：寫實骸骨頭顱 */}
      <g data-layer="skull" transform="translate(-54, 48) rotate(10 210 175) scale(0.84)">
        <RealisticSkull prefix="mobile" />
      </g>

      {/* 放大下移的朱紅鳥居（不碰下巴） */}
      <g data-layer="torii">
        <path
          d="M92 640 C124 590, 146 562, 160 538 L226 538 C242 562, 268 592, 314 640 Z"
          fill="#28303D"
          stroke="#1C1C1C"
          strokeWidth="2.2"
        />
        <SmallTorii x={194} y={536} scale={0.94} />
      </g>

      <g data-layer="lanterns">
        <StoneLantern x={136} y={528} scale={0.38} />
        <StoneLantern x={252} y={528} scale={0.38} />
        <StoneLantern x={102} y={562} scale={0.62} />
        <StoneLantern x={286} y={564} scale={0.62} />
      </g>

      {/* 手機版巨浪（左下／右緣向左捲起，保留右側底部深海給按鈕） */}
      <g data-layer="wave-right" className="anim-wave-main">
        <g transform="translate(88, 170) scale(0.36)">
          <HokusaiClawWave />
        </g>
      </g>

      {/* 手機版右手臂＋巨手（在巨浪上層，精準從右肘 (276, 404) 伸出，不被浪遮） */}
      <g data-layer="hands" transform="translate(296, 378) rotate(-18) scale(0.46)">
        <ReachingBoneHand />
      </g>

      <g data-layer="wave-front" className="anim-wave-sub">
        <path
          d="M-20 598 C48 574, 122 590, 184 614 C264 584, 348 576, 450 606 L450 656 L-20 656 Z"
          fill="#0F2036"
          stroke="#1C1C1C"
          strokeWidth="2.4"
        />
        <path
          d="M254 606 C318 580, 384 578, 444 604 C384 594, 320 600, 270 622 Z"
          fill="#F2E6CE"
          opacity="0.72"
        />
      </g>

      <g data-layer="onibi">
        <g transform="translate(74, 480)">
          <g className="anim-ghost">
            <path
              d="M0 -11 C-3 -5 -7 2 -4 7 C-1 11 4 11 6 6 C8 2 3 -5 0 -11 Z"
              fill="#6FC7B8"
              stroke="#1C1C1C"
              strokeWidth="1.2"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}

/** 浮世繪風格金色許願星 */
function GoldenStarSvg({ size, active }: { size: number; active: boolean }) {
  return (
    <svg
      viewBox="0 0 28 28"
      width={size}
      height={size}
      aria-hidden="true"
      className={`block transition-transform duration-150 ${
        active ? 'scale-125' : ''
      }`}
    >
      <path
        d="M14 1.8 L17.3 10.1 L26.2 10.8 L19.4 16.6 L21.5 25.3 L14 20.6 L6.5 25.3 L8.6 16.6 L1.8 10.8 L10.7 10.1 Z"
        fill={active ? '#FFF0B8' : '#F6C478'}
        stroke="#1C1C1C"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="14" r="2.2" fill="#FFF9E6" opacity="0.9" />
    </svg>
  );
}

export function HyakkiHeroScene({
  wishes,
  recentWishId,
  onDeleteWish,
  snowEnabled,
  onToggleSnow,
}: HyakkiHeroSceneProps) {
  const [hoveredWishId, setHoveredWishId] = useState<string | null>(null);
  const [pinnedWishId, setPinnedWishId] = useState<string | null>(null);

  const activeWishId = pinnedWishId ?? hoveredWishId;
  const activeWish = wishes.find((w) => w.id === activeWishId) ?? null;

  useEffect(() => {
    if (!activeWishId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPinnedWishId(null);
        setHoveredWishId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeWishId]);

  const renderStarLayer = (isMobile: boolean) => {
    const slots = isMobile ? SAFE_MOBILE_STAR_SLOTS : SAFE_DESKTOP_STAR_SLOTS;
    return (
      <div
        aria-label={isMobile ? '手機版夜空許願星' : '桌機版夜空許願星'}
        className={`pointer-events-none absolute inset-0 z-10 ${
          isMobile ? 'md:hidden' : 'hidden md:block'
        }`}
      >
        {wishes.map((wish) => {
          const slot = slots[wish.slotIndex % slots.length];
          const isFlying = recentWishId === wish.id;
          const isActive = activeWishId === wish.id;

          return (
            <div
              key={`${isMobile ? 'm' : 'd'}-${wish.id}`}
              style={{ left: `${slot.left}%`, top: `${slot.top}%` }}
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
            >
              <button
                type="button"
                onMouseEnter={() => setHoveredWishId(wish.id)}
                onMouseLeave={() =>
                  setHoveredWishId((curr) => (curr === wish.id ? null : curr))
                }
                onFocus={() => setHoveredWishId(wish.id)}
                onBlur={() =>
                  setHoveredWishId((curr) => (curr === wish.id ? null : curr))
                }
                onClick={(e) => {
                  e.stopPropagation();
                  setPinnedWishId((curr) => (curr === wish.id ? null : wish.id));
                }}
                aria-expanded={isActive}
                aria-label={`許願星：${wish.text}`}
                className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#6FC7B8] ${
                  isFlying
                    ? 'anim-wish-fly'
                    : isActive
                      ? ''
                      : 'anim-wish-twinkle'
                }`}
                style={
                  !isFlying && !isActive
                    ? { animationDelay: `${-(wish.slotIndex * 0.45)}s` }
                    : undefined
                }
              >
                <GoldenStarSvg size={slot.size} active={isActive} />
              </button>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <section
      id="home"
      aria-label="百鬼夜行入口：江戶浮世繪骸骨與鳥居"
      className="washi-fiber border-b-2 border-[#1C1C1C] bg-[#F2E6CE] p-2.5 transition-colors duration-300 dark:border-[#D9A441] dark:bg-[#111D30] sm:p-4 lg:p-5"
    >
      {/* 浮世繪版畫四邊米色紙邊 */}
      <div className="mx-auto max-w-[1320px] border-[3px] border-[#1C1C1C] bg-[#F2E6CE] p-2 shadow-[6px_6px_0_#1C1C1C] dark:border-[#D9A441] dark:bg-[#E6D7BA] dark:shadow-[6px_6px_0_#070E1A] sm:p-3">
        <div
          onClick={() => {
            if (pinnedWishId) setPinnedWishId(null);
          }}
          className="relative aspect-[430/640] w-full overflow-hidden border-2 border-[#1C1C1C] bg-[#0D1B30] md:aspect-[16/9]"
        >
          <DesktopWoodblockSvg />
          <MobileWoodblockSvg />

          {/* 和紙纖維覆蓋層 */}
          <div
            aria-hidden="true"
            className="washi-fiber-overlay pointer-events-none absolute inset-0 opacity-68"
          />

          {/* 夜空飄雪（12/21 跨年倒數日曆禮物，可開關；減少動態時靜止點綴） */}
          {snowEnabled && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
            >
              {HERO_SNOWFLAKES.map((flake) => (
                <span
                  key={flake.id}
                  className="anim-hero-snow absolute rounded-full bg-[#F8F0DF] shadow-[0_0_2px_rgba(28,28,28,0.45)]"
                  style={
                    {
                      left: `${flake.left}%`,
                      top: `${flake.top}%`,
                      width: `${flake.size}px`,
                      height: `${flake.size}px`,
                      opacity: flake.op,
                      '--snow-dur': `${flake.dur}s`,
                      '--snow-delay': `${flake.delay}s`,
                      '--snow-drift': flake.drift,
                      '--snow-op': flake.op,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          )}

          {/* 夜空金色許願星 */}
          {wishes.length > 0 && (
            <>
              {renderStarLayer(false)}
              {renderStarLayer(true)}
            </>
          )}

          {/* 夜空飄雪快速開關（開啟飄雪時顯示於左下角，不擋鳥居與名字） */}
          {snowEnabled && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSnow(false);
              }}
              aria-label="關閉首頁夜空飄雪"
              className="absolute bottom-3 left-3 z-20 inline-flex cursor-pointer items-center gap-1.5 border-2 border-[#1C1C1C] bg-[#F8F0DF]/92 px-2.5 py-1 font-sans text-[11px] font-bold text-[#1C1C1C] shadow-[2px_2px_0_#1C1C1C] transition-colors hover:bg-[#6FC7B8] sm:bottom-4 sm:left-4"
            >
              <Snowflake className="h-3.5 w-3.5 text-[#1F3A5F]" aria-hidden="true" />
              <span>飄雪：開（點此關閉）</span>
            </button>
          )}

          {/* 願望木牌彈窗 */}
          {activeWish && (
            <div
              role="dialog"
              aria-label="許願星內容"
              onClick={(e) => e.stopPropagation()}
              className="absolute right-3 bottom-16 left-3 z-20 mx-auto max-w-xs border-[3px] border-[#1C1C1C] bg-[#F8F0DF] p-3 text-[#1C1C1C] shadow-[4px_4px_0_#1C1C1C] sm:right-6 sm:bottom-20 sm:left-auto sm:mx-0"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-sans text-[11px] font-bold tracking-wider text-[#C73E3A]">
                  ★ 新年許願星
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPinnedWishId(null);
                    setHoveredWishId(null);
                  }}
                  aria-label="關閉願望內容"
                  className="inline-flex h-6 w-6 cursor-pointer items-center justify-center border border-[#1C1C1C]/30 text-[#1C1C1C] hover:bg-[#E6D7BA]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-1.5 break-words whitespace-pre-wrap font-display text-sm font-medium leading-6 text-[#1C1C1C]">
                {activeWish.text}
              </p>
              <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#1C1C1C]/15 pt-1.5 font-sans text-[11px] text-[#5F5147]">
                <span>
                  {formatWishDate(activeWish.createdAt)} · 只有自己看得到
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onDeleteWish(activeWish.id);
                    setPinnedWishId(null);
                    setHoveredWishId(null);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 border border-[#1C1C1C]/30 bg-[#F2E6CE] px-2 py-0.5 text-[11px] font-semibold text-[#C73E3A] hover:bg-[#C73E3A] hover:text-[#F2E6CE]"
                >
                  <Trash2 className="h-3 w-3" aria-hidden="true" />
                  <span>刪除</span>
                </button>
              </div>
            </div>
          )}

          {/* 右上方乾淨夜空區：直書名字、朱印與小字副標 */}
          <div className="pointer-events-none absolute top-4 right-4 z-10 flex flex-col items-end gap-2 sm:top-6 sm:right-8 md:top-6 md:right-10 lg:top-8 lg:right-12">
            <div className="flex flex-row-reverse items-start gap-2.5">
              <div className="flex flex-col items-center gap-2">
                <h1 className="vertical-text font-brush text-4xl font-bold tracking-[0.26em] text-[#F2E6CE] drop-shadow-[2px_2px_0_#1C1C1C] sm:text-5xl">
                  小捲毛
                </h1>
                <span
                  aria-hidden="true"
                  className="inline-flex h-7 w-7 items-center justify-center border border-[#1C1C1C] bg-[#C73E3A] font-brush text-sm font-bold text-[#F2E6CE] sm:h-8 sm:w-8 sm:text-base"
                >
                  毛
                </span>
              </div>

              <p className="vertical-text mt-1.5 font-display text-xs tracking-[0.34em] text-[#E6D7BA] drop-shadow-[1px_1px_0_#1C1C1C] sm:text-sm">
                百鬼夜行繪卷
              </p>
            </div>

            <p className="rounded-[2px] bg-[#0D1B30]/55 px-2 py-0.5 text-right font-sans text-[11px] font-medium tracking-wider text-[#F2E6CE] sm:text-xs">
              GDGoC 社群夥伴・資工系學生
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
