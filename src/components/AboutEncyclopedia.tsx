import { useState } from 'react';
import { WishStarSection } from './WishStarSection';
import type { WishItem } from '../utils/wishes';

type PersonaMode = 'human' | 'yokai';

type PathStatus = 'learned' | 'learning' | 'wishlist';

interface LearningStep {
  id: string;
  title: string;
  status: PathStatus;
  statusLabel: string;
  statusSymbol: string;
  humanNote: string;
  yokaiNote: string;
  x: number;
  y: number;
}

interface InterestSpirit {
  id: string;
  name: string;
  spiritName: string;
  humanQuote: string;
  yokaiQuote: string;
}

const LEARNING_STEPS: LearningStep[] = [
  {
    id: 'html',
    title: 'HTML',
    status: 'learned',
    statusLabel: '已學過',
    statusSymbol: '燈亮',
    humanNote: '已學過：整理頁面結構，練習清楚好讀的內容排版。',
    yokaiNote: '已修畢：熟稔繪卷骨幹與章節排版，令眾文各歸其位。',
    x: 112,
    y: 238,
  },
  {
    id: 'css',
    title: 'CSS',
    status: 'learned',
    statusLabel: '已學過',
    statusSymbol: '燈亮',
    humanNote: '已學過：調整色彩、留白與電腦／手機的版面配置。',
    yokaiNote: '已修畢：能調設朱藍敷色、紙邊留白與大小卷面之布局。',
    x: 278,
    y: 196,
  },
  {
    id: 'python',
    title: 'Python',
    status: 'learning',
    statusLabel: '正在學',
    statusSymbol: '燈搖',
    humanNote: '正在學：從課堂基礎出發，嘗試寫出日常用得到的小工具。',
    yokaiNote: '修業中：自學堂基礎出發，試以靈符語句鍛造日常小器。',
    x: 454,
    y: 156,
  },
  {
    id: 'japanese',
    title: '日文',
    status: 'learning',
    statusLabel: '正在學',
    statusSymbol: '燈搖',
    humanNote: '正在學：現在正在自學日文，持續累積閱讀與理解能力。',
    yokaiNote: '修業中：潛修東瀛古今文字，循序蓄積閱覽古籍之力。',
    x: 632,
    y: 118,
  },
  {
    id: 'robot-arm',
    title: '機器手臂',
    status: 'wishlist',
    statusLabel: '想學',
    statusSymbol: '霧藏',
    humanNote: '想學：目前正在考慮嘗試往機器手臂的領域研究。',
    yokaiNote: '雲霧待啟：心嚮往山巔之外的機關臂術，正觀望入徑之時。',
    x: 804,
    y: 80,
  },
];

const INTEREST_SPIRITS: InterestSpirit[] = [
  {
    id: 'music',
    name: '音樂',
    spiritName: '音律小鼓妖',
    humanQuote: '平時喜歡聽音樂，節奏感能讓整理思緒更順暢。',
    yokaiQuote: '此靈化自雅樂小鼓，逢靜夜便敲出輕巧拍子相伴。',
  },
  {
    id: 'guitar',
    name: '吉他',
    spiritName: '六弦付喪神',
    humanQuote: '喜歡彈吉他，享受撥弦時輕鬆專注的片刻。',
    yokaiQuote: '由木製六弦幻化而成，指尖輕掠便散開溫和弦音。',
  },
  {
    id: 'cooking',
    name: '下廚',
    spiritName: '杓釜小童',
    humanQuote: '平時喜歡自己下廚，動手做料理很舒壓。',
    yokaiQuote: '棲身灶台鍋杓之間，照看火候、烹調日常暖食。',
  },
  {
    id: 'tools',
    name: '工具開發',
    spiritName: '算盤巧匠靈',
    humanQuote: '喜歡把課堂所學拿來做生活裡用得到的小工具。',
    yokaiQuote: '由木算盤與小鎚凝聚，擅長把零碎工夫折成稱手小器。',
  },
  {
    id: 'tech',
    name: '科技應用',
    spiritName: '絡繰機巧怪',
    humanQuote: '對新科技怎麼實際用在日常生活裡一直很有興趣。',
    yokaiQuote: '身上嵌著微型絡繰齒輪，最愛窺探奇技如何落地成真。',
  },
];

/** 人形剪影（平塗木版畫風：短捲髮學生、手捧書卷，無現代動漫風格） */
function HumanPortrait({ isNight }: { isNight: boolean }) {
  const ink = isNight ? '#0B1524' : '#1C1C1C';
  const robe = isNight ? '#2C4A70' : '#1F3A5F';
  const cream = isNight ? '#E7DAC0' : '#F2E6CE';
  const accent = '#C73E3A';

  return (
    <svg
      viewBox="0 0 260 320"
      className="mx-auto h-auto w-full max-w-[260px]"
      role="img"
      aria-label="人形剪影畫像：短捲髮的資工系學生小捲毛，手持書卷"
    >
      {/* 淡雅背景暈圓 */}
      <circle cx="130" cy="140" r="102" fill={isNight ? '#1D3554' : '#E3D3B3'} opacity="0.82" />
      <circle cx="130" cy="140" r="102" fill="none" stroke={ink} strokeWidth="1.2" strokeDasharray="5 5" opacity="0.45" />

      {/* 地面墨痕 */}
      <ellipse cx="130" cy="296" rx="68" ry="8" fill={ink} opacity="0.2" />

      {/* 套色偏移底影 */}
      <g transform="translate(2.5, 2)" opacity="0.22">
        <path d="M88 152 Q130 132 172 152 L182 288 H78 Z" fill={ink} />
        <circle cx="130" cy="96" r="34" fill={ink} />
      </g>

      {/* 下半身與衣袍（簡潔現代學生外衣輪廓） */}
      <path
        d="M96 220 L92 292 H122 L128 242 L132 242 L138 292 H168 L164 220 Z"
        fill={isNight ? '#132238' : '#2C3440'}
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M84 148 Q130 132 176 148 L184 224 L154 228 L150 182 L148 228 H112 L110 182 L106 228 L76 224 Z"
        fill={robe}
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* 領口朱紅內襯點綴 */}
      <path d="M114 144 L130 172 L146 144 Z" fill={cream} stroke={ink} strokeWidth="1.8" />
      <line x1="130" y1="172" x2="130" y2="226" stroke={ink} strokeWidth="1.8" />
      <rect x="112" y="188" width="12" height="16" fill={accent} stroke={ink} strokeWidth="1.4" opacity="0.9" />

      {/* 手捧的線裝筆記／書卷 */}
      <g transform="rotate(-8 118 192)">
        <rect x="92" y="172" width="46" height="54" rx="2" fill={cream} stroke={ink} strokeWidth="2.2" />
        <line x1="100" y1="172" x2="100" y2="226" stroke={accent} strokeWidth="1.6" />
        <line x1="108" y1="186" x2="130" y2="186" stroke={ink} strokeWidth="1.3" />
        <line x1="108" y1="196" x2="128" y2="196" stroke={ink} strokeWidth="1.3" />
        <line x1="108" y1="206" x2="124" y2="206" stroke={ink} strokeWidth="1.3" />
      </g>

      {/* 右手輕提小提燈 */}
      <line x1="180" y1="186" x2="200" y2="186" stroke={ink} strokeWidth="2.2" />
      <line x1="200" y1="186" x2="200" y2="204" stroke={ink} strokeWidth="1.6" />
      <rect x="188" y="204" width="24" height="30" rx="9" fill="#D9A441" stroke={ink} strokeWidth="2" />
      <line x1="189" y1="214" x2="211" y2="214" stroke={ink} strokeWidth="0.9" opacity="0.45" />
      <line x1="189" y1="224" x2="211" y2="224" stroke={ink} strokeWidth="0.9" opacity="0.45" />
      <rect x="193" y="201" width="14" height="4" fill={ink} />
      <rect x="194" y="233" width="12" height="3.5" fill={ink} />

      {/* 頭頸與標誌性小捲毛髮型剪影 */}
      <rect x="122" y="128" width="16" height="18" fill={cream} stroke={ink} strokeWidth="2" />
      <circle cx="130" cy="100" r="28" fill={cream} stroke={ink} strokeWidth="2.4" />
      {/* 捲毛輪廓 */}
      <path
        d="M98 102 C92 88, 100 72, 112 72 C116 62, 134 58, 144 68 C158 66, 168 82, 160 98 C164 106, 158 112, 154 108 C152 88, 142 82, 130 82 C116 82, 106 88, 106 108 Z"
        fill={ink}
      />
      {/* 沈穩眉眼（剪影簡筆） */}
      <line x1="118" y1="100" x2="124" y2="100" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="136" y1="100" x2="142" y2="100" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M124 114 Q130 118 136 114" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** 妖形全身畫像（傳統江戶浮世繪風格：披狩衣、持提燈與算盤卷軸的「卷毛夜行客」） */
function YokaiPortrait({ isNight }: { isNight: boolean }) {
  const ink = isNight ? '#0B1524' : '#1C1C1C';
  const kimono = '#C73E3A';
  const indigo = '#1F3A5F';
  const cream = '#F2E6CE';
  const ghost = '#6FC7B8';

  return (
    <svg
      viewBox="0 0 260 320"
      className="mx-auto h-auto w-full max-w-[260px]"
      role="img"
      aria-label="妖形全身畫像：身披羽織、頭頂捲毛角與側佩狐面的傳統浮世繪妖怪卷毛夜行客"
    >
      {/* 妖氣暈染圓月＋鬼火 */}
      <circle cx="130" cy="136" r="106" fill={isNight ? '#19324F' : '#1F3A5F'} opacity="0.22" />
      <path
        d="M196 92 C192 78, 206 66, 208 54 C216 68, 224 80, 214 96 C208 104, 198 102, 196 92 Z"
        fill={ghost}
        stroke={ink}
        strokeWidth="1.8"
      />
      <path
        d="M52 132 C48 122, 58 112, 60 102 C66 112, 72 122, 66 134 C62 140, 54 140, 52 132 Z"
        fill={ghost}
        stroke={ink}
        strokeWidth="1.6"
      />

      {/* 地面煙雲 */}
      <path
        d="M54 294 Q92 276 130 288 Q170 274 206 294 Z"
        fill={cream}
        stroke={ink}
        strokeWidth="1.8"
        opacity="0.85"
      />

      {/* 寬袖羽織與和服下襬（平塗套色偏移） */}
      <g transform="translate(2.5, 2)" opacity="0.22">
        <path d="M56 164 L130 132 L204 164 L194 288 H66 Z" fill={ink} />
      </g>
      <path
        d="M78 148 L130 134 L182 148 L194 286 L130 278 L66 286 Z"
        fill={indigo}
        stroke={ink}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* 朱紅大袖羽織 */}
      <path
        d="M66 154 L118 140 L124 238 L78 242 L56 202 Z"
        fill={kimono}
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M194 154 L142 140 L136 238 L182 242 L204 202 Z"
        fill={kimono}
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* 和服腰帶與青鬼火紋 */}
      <rect x="102" y="206" width="56" height="20" fill="#D9A441" stroke={ink} strokeWidth="2.2" />
      <circle cx="130" cy="216" r="5" fill={ghost} stroke={ink} strokeWidth="1.4" />

      {/* 手持的長柄提燈與書卷 */}
      <line x1="60" y1="210" x2="40" y2="162" stroke={ink} strokeWidth="2.6" />
      <line x1="40" y1="162" x2="40" y2="180" stroke={ink} strokeWidth="1.6" />
      <rect x="26" y="180" width="28" height="38" rx="11" fill={kimono} stroke={ink} strokeWidth="2.2" />
      <text x="40" y="203" textAnchor="middle" fontSize="11" fontWeight="700" fill={cream} className="font-brush">
        毛
      </text>
      <rect x="33" y="177" width="14" height="4" fill={ink} />
      <rect x="34" y="217" width="12" height="3.5" fill={ink} />

      {/* 頭頂斜戴狐面 */}
      <g transform="rotate(-14 148 54)">
        <path d="M132 58 L142 30 L152 46 L162 30 L170 58 Q151 70 132 58 Z" fill={cream} stroke={ink} strokeWidth="2" />
        <path d="M140 52 L147 50 M155 50 L162 52" stroke={kimono} strokeWidth="2" strokeLinecap="round" />
        <circle cx="151" cy="58" r="1.8" fill={ink} />
      </g>

      {/* 妖形頭部與飄逸捲毛鬃 */}
      <rect x="122" y="128" width="16" height="18" fill={cream} stroke={ink} strokeWidth="2" />
      <path
        d="M96 112 C84 90, 96 64, 118 66 C126 52, 148 56, 154 72 C172 70, 178 96, 162 114 C158 102, 154 88, 130 88 C110 88, 104 98, 96 112 Z"
        fill={ink}
      />
      <circle cx="130" cy="102" r="27" fill={cream} stroke={ink} strokeWidth="2.4" />
      {/* 鬼火色細瞳＋朱紅眼角妝（浮世繪隈取意象） */}
      <path d="M114 96 L124 100 L114 103" fill="none" stroke={kimono} strokeWidth="1.6" />
      <path d="M146 96 L136 100 L146 103" fill="none" stroke={kimono} strokeWidth="1.6" />
      <circle cx="119" cy="100" r="2.6" fill={indigo} />
      <circle cx="141" cy="100" r="2.6" fill={indigo} />
      <circle cx="119" cy="100" r="1" fill={ghost} />
      <circle cx="141" cy="100" r="1" fill={ghost} />
      <path d="M123 115 Q130 119 137 115" fill="none" stroke={ink} strokeWidth="1.9" strokeLinecap="round" />

      {/* 捲起的繪卷長杖 */}
      <rect x="180" y="146" width="14" height="58" rx="2" fill={cream} stroke={ink} strokeWidth="2" transform="rotate(14 187 175)" />
      <line x1="183" y1="156" x2="195" y2="159" stroke={kimono} strokeWidth="1.6" />
      <line x1="179" y1="178" x2="191" y2="181" stroke={kimono} strokeWidth="1.6" />
    </svg>
  );
}

/** 興趣小付喪神 SVG（五種皆由對應物品化身而成） */
function TsukumogamiIcon({ id }: { id: string }) {
  switch (id) {
    case 'music':
      // 音律小鼓妖
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true">
          <ellipse cx="40" cy="44" rx="24" ry="20" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="2.4" />
          <ellipse cx="40" cy="44" rx="16" ry="13" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2" />
          <circle cx="34" cy="41" r="2.4" fill="#1C1C1C" />
          <circle cx="46" cy="41" r="2.4" fill="#1C1C1C" />
          <path d="M36 49 Q40 53 44 49" fill="none" stroke="#1C1C1C" strokeWidth="1.8" />
          <path d="M58 18 L58 34 M58 18 L68 15 L68 29" fill="none" stroke="#6FC7B8" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="55" cy="34" r="3.5" fill="#1F3A5F" stroke="#1C1C1C" strokeWidth="1.2" />
          <path d="M24 62 L20 72 M56 62 L60 72" stroke="#1C1C1C" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'guitar':
      // 六弦付喪神
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true">
          <rect x="46" y="10" width="8" height="32" rx="1" fill="#1F3A5F" stroke="#1C1C1C" strokeWidth="2" transform="rotate(24 50 26)" />
          <path
            d="M24 38 C16 44, 14 60, 26 68 C38 76, 56 68, 56 54 C56 44, 48 38, 42 36 C38 30, 29 31, 24 38 Z"
            fill="#D9A441"
            stroke="#1C1C1C"
            strokeWidth="2.4"
          />
          <circle cx="37" cy="54" r="7" fill="#1C1C1C" />
          <circle cx="35" cy="46" r="2.2" fill="#1C1C1C" />
          <circle cx="43" cy="47" r="2.2" fill="#1C1C1C" />
          <path d="M26 70 L24 76 M44 70 L46 76" stroke="#1C1C1C" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'cooking':
      // 杓釜小童
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true">
          <path d="M28 24 Q25 16 30 12 M40 22 Q37 14 42 10 M52 24 Q49 16 54 12" fill="none" stroke="#6FC7B8" strokeWidth="2" strokeLinecap="round" />
          <path d="M18 38 H62 L58 62 Q40 70 22 62 Z" fill="#1F3A5F" stroke="#1C1C1C" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M16 38 Q40 24 64 38 Z" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="2.2" />
          <circle cx="32" cy="49" r="2.6" fill="#F2E6CE" />
          <circle cx="48" cy="49" r="2.6" fill="#F2E6CE" />
          <path d="M36 56 Q40 60 44 56" fill="none" stroke="#F2E6CE" strokeWidth="1.8" />
          <line x1="60" y1="30" x2="72" y2="16" stroke="#D9A441" strokeWidth="4" strokeLinecap="round" />
          <circle cx="72" cy="15" r="4.5" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="1.8" />
        </svg>
      );
    case 'tools':
      // 算盤巧匠靈
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true">
          <rect x="16" y="22" width="48" height="38" rx="3" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2.6" />
          <line x1="16" y1="35" x2="64" y2="35" stroke="#1C1C1C" strokeWidth="2.2" />
          <line x1="28" y1="22" x2="28" y2="60" stroke="#1C1C1C" strokeWidth="1.2" />
          <line x1="40" y1="22" x2="40" y2="60" stroke="#1C1C1C" strokeWidth="1.2" />
          <line x1="52" y1="22" x2="52" y2="60" stroke="#1C1C1C" strokeWidth="1.2" />
          <ellipse cx="28" cy="29" rx="4.5" ry="3.2" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="1.2" />
          <ellipse cx="52" cy="29" rx="4.5" ry="3.2" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="1.2" />
          <circle cx="30" cy="45" r="3" fill="#1C1C1C" />
          <circle cx="50" cy="45" r="3" fill="#1C1C1C" />
          <path d="M36 53 Q40 56 44 53" fill="none" stroke="#1C1C1C" strokeWidth="1.8" />
          <path d="M24 60 L20 71 M56 60 L60 71" stroke="#1C1C1C" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    default:
      // 絡繰機巧怪
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true">
          <circle cx="40" cy="42" r="21" fill="#6FC7B8" stroke="#1C1C1C" strokeWidth="2.4" />
          <rect x="36" y="13" width="8" height="10" fill="#D9A441" stroke="#1C1C1C" strokeWidth="1.8" />
          <rect x="36" y="61" width="8" height="10" fill="#D9A441" stroke="#1C1C1C" strokeWidth="1.8" />
          <rect x="12" y="38" width="10" height="8" fill="#D9A441" stroke="#1C1C1C" strokeWidth="1.8" />
          <rect x="58" y="38" width="10" height="8" fill="#D9A441" stroke="#1C1C1C" strokeWidth="1.8" />
          <circle cx="40" cy="42" r="12" fill="#F2E6CE" stroke="#1C1C1C" strokeWidth="2" />
          <circle cx="35" cy="40" r="2.2" fill="#1C1C1C" />
          <circle cx="45" cy="40" r="2.2" fill="#1C1C1C" />
          <path d="M36 47 H44" stroke="#C73E3A" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
  }
}

interface AboutEncyclopediaProps {
  isNight: boolean;
  wishes: WishItem[];
  onAddWish: (text: string) => WishItem | null;
  onDeleteWish: (id: string) => void;
  onGoToSky: (wishId: string) => void;
}

export function AboutEncyclopedia({
  isNight,
  wishes,
  onAddWish,
  onDeleteWish,
  onGoToSky,
}: AboutEncyclopediaProps) {
  const [mode, setMode] = useState<PersonaMode>('human');
  const [activeStepId, setActiveStepId] = useState<string>('python');
  const [activeInterestId, setActiveInterestId] = useState<string | null>(null);

  const isYokai = mode === 'yokai';
  const activeStep =
    LEARNING_STEPS.find((s) => s.id === activeStepId) ?? LEARNING_STEPS[0];
  const activeInterest =
    INTEREST_SPIRITS.find((item) => item.id === activeInterestId) ?? null;

  return (
    <section
      id="about"
      aria-label="關於我：江戶和綴古書圖鑑"
      className="relative overflow-hidden bg-washi-soft/85 px-4 py-16 transition-colors duration-300 sm:px-6 md:py-24"
    >
      {/* 背景少量慢飄鬼火（絕不遮住文字） */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg viewBox="0 0 24 32" className="anim-bg-wisp absolute left-[6%] top-[12%] h-7 w-5 opacity-50">
          <path d="M12 2 C9 12, 2 18, 6 26 C9 30, 15 30, 18 26 C22 18, 15 12, 12 2 Z" fill="#6FC7B8" stroke="#1C1C1C" strokeWidth="1.2" />
        </svg>
        <svg
          viewBox="0 0 24 32"
          className="anim-bg-wisp absolute bottom-[18%] right-[5%] h-6 w-5 opacity-45"
          style={{ animationDelay: '2.2s' }}
        >
          <path d="M12 2 C9 12, 2 18, 6 26 C9 30, 15 30, 18 26 C22 18, 15 12, 12 2 Z" fill="#6FC7B8" stroke="#1C1C1C" strokeWidth="1.2" />
        </svg>
        <svg
          viewBox="0 0 24 32"
          className="anim-bg-wisp absolute right-[12%] top-[38%] h-5 w-4 opacity-35"
          style={{ animationDelay: '4s' }}
        >
          <path d="M12 2 C9 12, 2 18, 6 26 C9 30, 15 30, 18 26 C22 18, 15 12, 12 2 Z" fill="#6FC7B8" stroke="#1C1C1C" strokeWidth="1.2" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-5xl">
        {/* 古書上方標題與「人形／妖形」燈籠切換鈕 */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-sans text-xs tracking-[0.2em] text-sumi-muted">
              關於我 · 和綴古書圖鑑
            </p>
            <h2 className="mt-1 font-brush text-3xl font-bold tracking-[0.16em] text-sumi sm:text-4xl">
              {isYokai ? '百鬼圖鑑｜卷毛夜行客' : '人物小誌｜小捲毛'}
            </h2>
          </div>

          {/* 燈籠切換按鈕（預設人形） */}
          <button
            type="button"
            onClick={() => setMode((prev) => (prev === 'human' ? 'yokai' : 'human'))}
            aria-pressed={isYokai}
            aria-label={isYokai ? '目前為妖形，點選切換回人形' : '目前為人形，點選切換為妖形'}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-3 self-start border-2 border-[#1C1C1C] bg-[#F8F0DF] px-4 py-2 font-sans text-sm font-semibold text-[#1C1C1C] shadow-[3px_3px_0_#1C1C1C] transition-colors hover:bg-[#E6D7BA] dark:border-[#D9A441] dark:bg-[#17263D] dark:text-[#F2E6CE] dark:shadow-[3px_3px_0_#070E1A] dark:hover:bg-[#1E314D]"
          >
            {/* 小燈籠指示圖示 */}
            <svg viewBox="0 0 24 28" className="h-6 w-5 shrink-0" aria-hidden="true">
              <line x1="12" y1="0" x2="12" y2="5" stroke="currentColor" strokeWidth="1.8" />
              <rect x="7" y="4" width="10" height="3" fill="currentColor" />
              <rect
                x="4"
                y="7"
                width="16"
                height="16"
                rx="6"
                fill={isYokai ? '#C73E3A' : '#6FC7B8'}
                stroke="#1C1C1C"
                strokeWidth="1.8"
              />
              <rect x="8" y="22" width="8" height="3" fill="currentColor" />
            </svg>
            <span className="whitespace-nowrap">
              {isYokai ? '妖形（點此切回人形）' : '人形（點此切換妖形）'}
            </span>
          </button>
        </div>

        {/* ===== 攤開的江戶時代和綴古書主體 ===== */}
        <div className="border-[3px] border-[#1C1C1C] bg-[#E2D2B4] p-2 shadow-[6px_6px_0_#1C1C1C] dark:border-[#D9A441] dark:bg-[#101C2E] dark:shadow-[6px_6px_0_#070E1A] sm:p-3">
          <div className="washi-fiber relative border-2 border-[#1C1C1C] bg-[#F2E6CE] text-[#1C1C1C] dark:border-[#324A6E] dark:bg-[#17263D] dark:text-[#F2E6CE]">
            {/* 1. 與 2. 攤開左右雙頁（桌機雙欄＋中央線裝書縫；手機單欄：身分 → 畫像） */}
            <div className="relative grid grid-cols-1 border-b-2 border-[#1C1C1C] dark:border-[#D9A441] md:grid-cols-2">
              {/* 中央和綴線裝書縫（僅桌機顯示） */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 hidden -translate-x-1/2 flex-col items-center justify-evenly md:flex"
              >
                <div className="absolute inset-y-0 w-px bg-[#1C1C1C]/45 dark:bg-[#D9A441]/55" />
                {[0, 1, 2, 3, 4].map((idx) => (
                  <span
                    key={idx}
                    className="relative z-10 h-4 w-1.5 border border-[#1C1C1C] bg-[#C73E3A] dark:border-[#F2E6CE]"
                  />
                ))}
              </div>

              {/* 左頁：1. 真身｜身分 */}
              <article className="border-b-2 border-[#1C1C1C] p-6 dark:border-[#324A6E] md:border-b-0 md:p-9">
                <h3 className="font-brush text-2xl font-bold tracking-wider text-[#1C1C1C] dark:text-[#F2E6CE]">
                  真身<span className="mx-1.5 text-[#C73E3A] dark:text-[#F6C478]">｜</span>身分
                </h3>

                <div className="mt-6 flex items-start gap-6">
                  {/* 直書名字＋朱紅落款印 */}
                  <div className="flex shrink-0 flex-col items-center border-2 border-[#1C1C1C] bg-[#F8F0DF] px-3 py-4 dark:border-[#D9A441] dark:bg-[#111D30]">
                    <p className="vertical-text font-brush text-4xl font-bold leading-none tracking-[0.22em] text-[#1C1C1C] dark:text-[#F2E6CE]">
                      小捲毛
                    </p>
                    <span
                      aria-hidden="true"
                      className="mt-3 inline-flex h-7 w-7 items-center justify-center border border-[#1C1C1C] bg-[#C73E3A] font-brush text-sm font-bold text-[#F2E6CE]"
                    >
                      {isYokai ? '妖' : '毛'}
                    </span>
                  </div>

                  {/* 木製身分名牌＋自我介紹 */}
                  <div className="min-w-0 flex-1 space-y-4">
                    <div className="border-2 border-[#1C1C1C] bg-[#E6D1AE] px-3.5 py-2.5 shadow-[2px_2px_0_#1C1C1C] dark:border-[#D9A441] dark:bg-[#1E314D] dark:shadow-[2px_2px_0_#070E1A]">
                      <p className="text-[11px] font-medium tracking-widest text-[#433A33] dark:text-[#A6B2C2]">
                        {isYokai ? '妖籍木牌' : '身分名牌'}
                      </p>
                      <p className="mt-0.5 font-display text-base font-bold text-[#1C1C1C] dark:text-[#F2E6CE]">
                        資工系學生
                      </p>
                      <p className="font-sans text-xs font-medium text-[#433A33] dark:text-[#D4CBB8]">
                        GDGoC 社群夥伴{isYokai ? ' · 卷毛夜行客' : ''}
                      </p>
                    </div>

                    <p className="font-display text-sm leading-7 text-[#1C1C1C] dark:text-[#E8DFCC] sm:text-base sm:leading-8">
                      {isYokai
                        ? '於圖鑑記載中，此客現正自習東瀛言語（日文），亦在籌思是否往機關臂（機器手臂）之域深究。'
                        : '我現在正在自學日文，也有在考慮嘗試往機器手臂的領域研究。'}
                    </p>
                  </div>
                </div>

                {/* 習性｜個性 */}
                <div className="mt-7 border-t border-dashed border-[#1C1C1C]/45 pt-5 dark:border-[#D9A441]/55">
                  <h4 className="font-brush text-lg font-bold tracking-wider text-[#C73E3A] dark:text-[#F6C478]">
                    習性｜個性
                  </h4>
                  <p className="mt-2 font-display text-sm leading-7 text-[#1C1C1C] dark:text-[#E8DFCC]">
                    {isYokai
                      ? '習於把學堂所得化作趁手小道具，亦喜尋覓同道夥伴結伴構築新專案。'
                      : '喜歡把課堂所學做成小工具，並期待找夥伴一起做專案。'}
                  </p>
                </div>
              </article>

              {/* 右頁：2. 全身畫像＋手寫風小註解 */}
              <article className="relative flex flex-col justify-center p-6 md:p-9">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-brush text-2xl font-bold tracking-wider text-[#1C1C1C] dark:text-[#F2E6CE]">
                    {isYokai ? '妖姿｜畫像' : '真容｜畫像'}
                  </h3>
                  <span className="font-sans text-xs text-[#433A33] dark:text-[#A6B2C2]">
                    {isYokai ? '卷毛夜行客圖說' : '人形剪影圖說'}
                  </span>
                </div>

                <div className="relative mx-auto w-full max-w-sm">
                  {isYokai ? (
                    <YokaiPortrait isNight={isNight} />
                  ) : (
                    <HumanPortrait isNight={isNight} />
                  )}

                  {/* 手寫風小註解（永遠可見，不只在滑過時出現） */}
                  <div className="mt-4 grid grid-cols-2 gap-3 font-sans text-xs text-[#433A33] dark:text-[#D4CBB8]">
                    <p className="border-b border-dashed border-[#1C1C1C]/35 pb-1.5 dark:border-[#F2E6CE]/25">
                      註：{isYokai ? '頭頂捲毛，身攜小燈' : '標誌特徵：小捲毛'}
                    </p>
                    <p className="border-b border-dashed border-[#1C1C1C]/35 pb-1.5 dark:border-[#F2E6CE]/25">
                      註：{isYokai ? '袖藏書卷，自習東瀛語' : '隨身筆記：自學日文中'}
                    </p>
                  </div>
                </div>
              </article>
            </div>

            {/* 3. 修行之道｜學習方向（上山鳥居參道） */}
            <div className="border-b-2 border-[#1C1C1C] p-6 dark:border-[#D9A441] md:p-9">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <h3 className="font-brush text-2xl font-bold tracking-wider text-[#1C1C1C] dark:text-[#F2E6CE]">
                  修行之道<span className="mx-1.5 text-[#C73E3A] dark:text-[#F6C478]">｜</span>學習方向
                </h3>
                <p className="font-sans text-xs text-[#433A33] dark:text-[#A6B2C2]">
                  ● 已學過（燈亮） · ▲ 正在學（燈火搖曳） · 雲 想學（藏在霧中）
                </p>
              </div>

              {/* 參道 SVG（點選或聚焦鳥居會晃動燈籠並顯示下方註解） */}
              <div className="mt-5 overflow-x-auto border-2 border-[#1C1C1C] bg-[#F8F0DF] p-2 dark:border-[#324A6E] dark:bg-[#111D30]">
                <svg
                  viewBox="0 0 920 310"
                  className="block h-auto w-full min-w-[660px]"
                  role="group"
                  aria-label="上山鳥居參道，顯示學習方向與狀態"
                >
                  <defs>
                    <linearGradient id="mountain-bokashi" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={isNight ? '#1D3554' : '#1F3A5F'} stopOpacity="0.45" />
                      <stop offset="100%" stopColor={isNight ? '#111D30' : '#F8F0DF'} stopOpacity="0.1" />
                    </linearGradient>
                  </defs>

                  {/* 遠山暈染 */}
                  <path
                    d="M0 245 Q220 190 420 155 Q660 112 920 42 L920 310 L0 310 Z"
                    fill="url(#mountain-bokashi)"
                  />

                  {/* 往山上延伸的石疊參道 */}
                  <path
                    d="M40 278 Q280 232 480 184 Q690 132 885 88"
                    fill="none"
                    stroke={isNight ? '#D4CBB8' : '#1C1C1C'}
                    strokeWidth="22"
                    opacity="0.18"
                  />
                  <path
                    d="M40 278 Q280 232 480 184 Q690 132 885 88"
                    fill="none"
                    stroke={isNight ? '#D9A441' : '#1C1C1C'}
                    strokeWidth="2"
                    strokeDasharray="8 6"
                  />

                  {/* 5 座學習鳥居 */}
                  {LEARNING_STEPS.map((step) => {
                    const isSelected = activeStepId === step.id;
                    const isLearned = step.status === 'learned';
                    const isLearning = step.status === 'learning';
                    const isWishlist = step.status === 'wishlist';

                    return (
                      <g
                        key={step.id}
                        role="button"
                        tabIndex={0}
                        data-active={isSelected}
                        aria-label={`${step.title}，狀態：${step.statusLabel}`}
                        aria-pressed={isSelected}
                        onClick={() => setActiveStepId(step.id)}
                        onMouseEnter={() => setActiveStepId(step.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveStepId(step.id);
                          }
                        }}
                        transform={`translate(${step.x}, ${step.y})`}
                        className="torii-gate-btn cursor-pointer focus:outline-none"
                      >
                        {/* 選取光圈 */}
                        {isSelected && (
                          <rect
                            x="-46"
                            y="-64"
                            width="92"
                            height="112"
                            rx="4"
                            fill="none"
                            stroke="#6FC7B8"
                            strokeWidth="2.4"
                            strokeDasharray="5 3"
                          />
                        )}

                        {/* 鳥居本體（朱紅／藏霧淡靛） */}
                        <g opacity={isWishlist ? 0.58 : 1}>
                          <rect x="-32" y="-44" width="64" height="7" fill={isWishlist ? '#6E7F94' : '#C73E3A'} stroke="#1C1C1C" strokeWidth="1.8" />
                          <rect x="-26" y="-32" width="52" height="5" fill={isWishlist ? '#6E7F94' : '#C73E3A'} stroke="#1C1C1C" strokeWidth="1.5" />
                          <rect x="-21" y="-37" width="6" height="56" fill={isWishlist ? '#6E7F94' : '#C73E3A'} stroke="#1C1C1C" strokeWidth="1.6" />
                          <rect x="15" y="-37" width="6" height="56" fill={isWishlist ? '#6E7F94' : '#C73E3A'} stroke="#1C1C1C" strokeWidth="1.6" />
                        </g>

                        {/* 懸掛燈籠（滑過／點擊微晃） */}
                        <g transform="translate(0, -27)">
                          <g className="torii-lantern-hang">
                            <line x1="0" y1="0" x2="0" y2="6" stroke="#1C1C1C" strokeWidth="1.4" />
                            <rect
                              x="-8"
                              y="6"
                              width="16"
                              height="19"
                              rx="6"
                              fill={
                                isLearned
                                  ? '#D9A441'
                                  : isLearning
                                    ? '#6FC7B8'
                                    : isNight
                                      ? '#2B3F5E'
                                      : '#E0D9CC'
                              }
                              stroke="#1C1C1C"
                              strokeWidth="1.6"
                              className={isLearning ? 'anim-lantern-flicker' : undefined}
                            />
                          </g>
                        </g>

                        {/* 「想學」項目覆蓋平塗浮世繪霧帶 */}
                        {isWishlist && (
                          <g pointerEvents="none">
                            <ellipse cx="-14" cy="-6" rx="28" ry="10" fill={isNight ? '#1E314D' : '#E6DFD2'} opacity="0.82" />
                            <ellipse cx="16" cy="4" rx="26" ry="9" fill={isNight ? '#1E314D' : '#E6DFD2'} opacity="0.8" />
                          </g>
                        )}

                        {/* 永遠可見的項目名稱與文字狀態標牌 */}
                        <rect
                          x="-40"
                          y="22"
                          width="80"
                          height="24"
                          rx="2"
                          fill={isNight ? '#17263D' : '#F2E6CE'}
                          stroke="#1C1C1C"
                          strokeWidth="1.6"
                        />
                        <text
                          x="0"
                          y="37"
                          textAnchor="middle"
                          fontSize="11.5"
                          fontWeight="700"
                          fill={isNight ? '#F2E6CE' : '#1C1C1C'}
                          className="font-sans"
                        >
                          {step.title}
                        </text>
                        <text
                          x="0"
                          y="59"
                          textAnchor="middle"
                          fontSize="10.5"
                          fontWeight="700"
                          fill={
                            isLearned
                              ? '#C73E3A'
                              : isLearning
                                ? isNight
                                  ? '#6FC7B8'
                                  : '#1F3A5F'
                                : isNight
                                  ? '#A6B2C2'
                                  : '#433A33'
                          }
                          className="font-sans"
                        >
                          {step.statusLabel}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* 當前鳥居說明列（永遠顯示，非只在滑過時出現） */}
              <div
                aria-live="polite"
                className="mt-4 flex flex-col gap-2 border-2 border-[#1C1C1C] bg-[#F8F0DF] px-4 py-3 dark:border-[#D9A441] dark:bg-[#1E314D] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center border border-[#1C1C1C] px-2.5 py-0.5 font-sans text-xs font-bold ${
                      activeStep.status === 'learned'
                        ? 'bg-[#C73E3A] text-[#F2E6CE]'
                        : activeStep.status === 'learning'
                          ? 'bg-[#6FC7B8] text-[#1C1C1C]'
                          : 'bg-[#1F3A5F] text-[#F2E6CE]'
                    }`}
                  >
                    {activeStep.statusLabel}
                  </span>
                  <span className="font-display text-base font-bold text-[#1C1C1C] dark:text-[#F2E6CE]">
                    {activeStep.title}
                  </span>
                </div>
                <p className="font-sans text-sm text-[#433A33] dark:text-[#E8DFCC]">
                  {isYokai ? activeStep.yokaiNote : activeStep.humanNote}
                </p>
              </div>
            </div>

            {/* 4. 心之所好｜興趣（5 隻小付喪神） */}
            <div className="border-b-2 border-[#1C1C1C] p-6 dark:border-[#D9A441] md:p-9">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <h3 className="font-brush text-2xl font-bold tracking-wider text-[#1C1C1C] dark:text-[#F2E6CE]">
                  心之所好<span className="mx-1.5 text-[#C73E3A] dark:text-[#F6C478]">｜</span>興趣
                </h3>
                <p className="font-sans text-xs text-[#433A33] dark:text-[#A6B2C2]">
                  點擊任意小付喪神，聽聽牠的一句短語
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                {INTEREST_SPIRITS.map((spirit) => {
                  const selected = activeInterestId === spirit.id;
                  return (
                    <button
                      key={spirit.id}
                      type="button"
                      onClick={() =>
                        setActiveInterestId((prev) => (prev === spirit.id ? null : spirit.id))
                      }
                      aria-expanded={selected}
                      aria-label={`${spirit.name}（${spirit.spiritName}），點選顯示短句`}
                      className={`group flex min-h-[128px] cursor-pointer flex-col items-center justify-center gap-1.5 border-2 px-2 py-3 text-center transition-colors ${
                        selected
                          ? 'border-[#C73E3A] bg-[#F8F0DF] shadow-[3px_3px_0_#C73E3A] dark:border-[#6FC7B8] dark:bg-[#1E314D] dark:shadow-[3px_3px_0_#6FC7B8]'
                          : 'border-[#1C1C1C] bg-[#F8F0DF] hover:bg-[#E6D7BA] dark:border-[#324A6E] dark:bg-[#111D30] dark:hover:bg-[#1E314D]'
                      }`}
                    >
                      <TsukumogamiIcon id={spirit.id} />
                      <span className="font-display text-sm font-bold text-[#1C1C1C] dark:text-[#F2E6CE]">
                        {spirit.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 點擊後跳出的興趣短句紙籤 */}
              {activeInterest && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 flex flex-col gap-1 border-2 border-[#1C1C1C] bg-[#F8F0DF] px-4 py-3 shadow-[3px_3px_0_#1C1C1C] dark:border-[#D9A441] dark:bg-[#1E314D] dark:shadow-[3px_3px_0_#070E1A] sm:flex-row sm:items-center sm:justify-between"
                >
                  <p className="font-sans text-xs font-bold tracking-wider text-[#C73E3A] dark:text-[#F6C478]">
                    {activeInterest.name}
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{activeInterest.spiritName}</span>
                  </p>
                  <p className="font-display text-sm text-[#1C1C1C] dark:text-[#F2E6CE]">
                    「{isYokai ? activeInterest.yokaiQuote : activeInterest.humanQuote}」
                  </p>
                </div>
              )}
            </div>

            {/* 5. 近日出沒｜近況（繪馬木牌） & 6. 所願｜目標（綁於樹枝的籤詩） */}
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* 5. 繪馬木牌 */}
              <article className="border-b-2 border-[#1C1C1C] p-6 dark:border-[#324A6E] md:border-b-0 md:border-r-2 md:p-9">
                <h3 className="font-brush text-2xl font-bold tracking-wider text-[#1C1C1C] dark:text-[#F2E6CE]">
                  近日出沒<span className="mx-1.5 text-[#C73E3A] dark:text-[#F6C478]">｜</span>近況
                </h3>

                <div className="relative mt-6 pt-4">
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-0 h-5 w-12 -translate-x-1/2 rounded-t-full border-t-[3px] border-l-[3px] border-r-[3px] border-[#C73E3A]"
                  />
                  <div className="border-2 border-[#1C1C1C] bg-[#E8D4B2] p-5 shadow-[4px_4px_0_#1C1C1C] dark:border-[#D9A441] dark:bg-[#1E314D] dark:shadow-[4px_4px_0_#070E1A]">
                    <p className="font-sans text-xs font-semibold tracking-widest text-[#C73E3A] dark:text-[#F6C478]">
                      繪馬木牌
                    </p>
                    <p className="mt-2 font-display text-sm leading-7 text-[#1C1C1C] dark:text-[#F2E6CE] sm:text-base sm:leading-8">
                      {isYokai
                        ? '近日常潛修東瀛言語，籌思機關臂之術，並現身於 GDGoC 社群集會之所。'
                        : '目前正在自學日文、思考往機器手臂領域研究，也在 GDGoC 社群交流學習。'}
                    </p>
                  </div>
                </div>
              </article>

              {/* 6. 綁於樹枝的籤詩 */}
              <article className="p-6 md:p-9">
                <h3 className="font-brush text-2xl font-bold tracking-wider text-[#1C1C1C] dark:text-[#F2E6CE]">
                  所願<span className="mx-1.5 text-[#C73E3A] dark:text-[#F6C478]">｜</span>目標
                </h3>

                <div className="mt-6">
                  {/* 木版畫樹枝 SVG */}
                  <svg viewBox="0 0 320 34" className="block h-8 w-full" aria-hidden="true">
                    <path
                      d="M4 22 Q90 8 180 18 Q250 24 316 10"
                      fill="none"
                      stroke={isNight ? '#D9A441' : '#1C1C1C'}
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M110 14 Q122 2 136 6"
                      fill="none"
                      stroke={isNight ? '#D9A441' : '#1C1C1C'}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    {/* 朱紅小結繩 */}
                    <circle cx="160" cy="17" r="5" fill="#C73E3A" stroke="#1C1C1C" strokeWidth="1.2" />
                  </svg>

                  {/* 垂掛於樹枝的籤詩紙條 */}
                  <div className="mx-auto -mt-2 max-w-sm border-2 border-[#1C1C1C] bg-[#F8F0DF] px-5 py-4 shadow-[4px_4px_0_#1C1C1C] dark:border-[#D9A441] dark:bg-[#111D30] dark:shadow-[4px_4px_0_#070E1A]">
                    <div className="flex items-center justify-between border-b border-dashed border-[#1C1C1C]/35 pb-2 dark:border-[#F2E6CE]/25">
                      <span className="font-brush text-base font-bold text-[#C73E3A] dark:text-[#F6C478]">
                        祈願籤詩
                      </span>
                      <span className="font-sans text-xs text-[#433A33] dark:text-[#A6B2C2]">
                        小捲毛
                      </span>
                    </div>
                    <p className="mt-3 font-display text-sm leading-7 text-[#1C1C1C] dark:text-[#F2E6CE] sm:text-base sm:leading-8">
                      {isYokai
                        ? '願以課堂所學鍛成日常小器，亦期逢志同道合夥伴，同行共築新篇。'
                        : '把課堂所學做成小工具，並找夥伴一起做專案。'}
                    </p>
                  </div>

                  {/* 新年許願星：直接收在「所願｜目標」區塊內 */}
                  <WishStarSection
                    wishes={wishes}
                    onAddWish={onAddWish}
                    onDeleteWish={onDeleteWish}
                    onGoToSky={onGoToSky}
                  />
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
