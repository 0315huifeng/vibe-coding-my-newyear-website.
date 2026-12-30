/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Menu, Moon, Sun, X } from 'lucide-react';
import { HyakkiHeroScene } from './components/HyakkiHeroScene';
import { HyakkiMapSection } from './components/HyakkiMapSection';
import { AboutEncyclopedia } from './components/AboutEncyclopedia';
import { EmakiParallax } from './components/EmakiParallax';
import { FusumaTransition } from './components/FusumaTransition';
import {
  ToriiGateTransition,
  type ToriiPhase,
} from './components/ToriiGateTransition';
import { LanternCursor } from './components/LanternCursor';
import {
  MAX_WISH_COUNT,
  MAX_WISH_LENGTH,
  loadWishes,
  pickNextSlotIndex,
  saveWishes,
  sliceWishChars,
  type WishItem,
} from './utils/wishes';
import { loadSnowPref, saveSnowPref } from './data/adventGifts';

interface NavItem {
  id: string;
  kanji: string;
  label: string;
}

interface ItemEntry {
  name: string;
  note?: string;
}

interface ContactEntry {
  label: string;
  value: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', kanji: '序', label: '百鬼入口' },
  { id: 'map', kanji: '壱', label: '除夜｜跨年活動' },
  { id: 'about', kanji: '弐', label: '關於我' },
  { id: 'skills', kanji: '参', label: '技能與興趣' },
  { id: 'contact', kanji: '肆', label: '聯絡' },
];

const SKILLS: ItemEntry[] = [
  {
    name: 'HTML',
    note: '整理頁面結構，練習清楚好讀的內容排版。',
  },
  {
    name: 'CSS',
    note: '調整色彩、留白與電腦／手機的版面配置。',
  },
  {
    name: 'Python',
    note: '從課堂基礎出發，嘗試寫出日常用得到的小工具。',
  },
];

const INTERESTS: ItemEntry[] = [
  { name: '音樂' },
  { name: '吉他' },
  { name: '下廚' },
  { name: '工具開發' },
  { name: '科技應用' },
];

const CONTACT_ITEMS: ContactEntry[] = [
  { label: '電子郵件', value: '待補' },
  { label: 'GitHub', value: '待補' },
  { label: '社群帳號', value: '待補' },
];

/* 傳統提燈線條圖示 */
function ChochinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M9 4h6M9 20h6M12 2v2M12 20v2" />
      <rect x="6" y="6" width="12" height="12" rx="5" />
      <path d="M6.5 10h11M6.5 14h11" />
    </svg>
  );
}

/* 繪卷雲紋分隔線 */
function CloudDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex max-w-4xl items-center gap-4 px-6 md:px-10"
    >
      <span className="h-px flex-1 bg-ink-border" />
      <svg
        viewBox="0 0 64 16"
        fill="none"
        className="h-4 w-16 shrink-0 text-lantern-gold"
      >
        <path
          d="M2 10h18c3 0 4.5-4 8.5-4s5.5 4 8.5 4h25"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="28.5" cy="10" r="1.5" fill="currentColor" />
        <circle cx="35.5" cy="6" r="1.2" fill="currentColor" opacity="0.7" />
      </svg>
      <span className="h-px flex-1 bg-ink-border" />
    </div>
  );
}

export default function App() {
  const [isNight, setIsNight] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [doorPhase, setDoorPhase] = useState<'idle' | 'closing' | 'opening'>('idle');
  const [toriiPhase, setToriiPhase] = useState<ToriiPhase>('idle');
  const [wishes, setWishes] = useState<WishItem[]>(() => loadWishes());
  const [recentWishId, setRecentWishId] = useState<string | null>(null);
  const [snowEnabled, setSnowEnabled] = useState<boolean>(() => loadSnowPref());

  const doorTimersRef = useRef<number[]>([]);
  const toriiTimersRef = useRef<number[]>([]);
  const wishFlyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    saveWishes(wishes);
  }, [wishes]);

  const handleToggleSnow = (next: boolean) => {
    setSnowEnabled(next);
    saveSnowPref(next);
  };

  useEffect(() => {
    return () => {
      if (wishFlyTimerRef.current !== null) {
        window.clearTimeout(wishFlyTimerRef.current);
      }
    };
  }, []);

  // 同步 html.dark 類別以配合各區塊晝夜配色
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isNight);
    return () => {
      document.documentElement.classList.remove('dark');
    };
  }, [isNight]);

  useEffect(() => {
    return () => {
      doorTimersRef.current.forEach((id) => window.clearTimeout(id));
      toriiTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  // 追蹤目前捲動到的區塊
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.45],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (id: string) => {
    setMobileMenuOpen(false);
    setActiveSection(id);

    const target = document.getElementById(id);
    if (!target) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
      return;
    }

    // 拉門開合與煙霧狐火過場
    doorTimersRef.current.forEach((tid) => window.clearTimeout(tid));
    doorTimersRef.current = [];
    setDoorPhase('closing');

    const t1 = window.setTimeout(() => {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
      setDoorPhase('opening');
    }, 300);

    const t2 = window.setTimeout(() => {
      setDoorPhase('idle');
    }, 640);

    doorTimersRef.current = [t1, t2];
  };

  const handleToggleNight = () => {
    if (toriiPhase !== 'idle') return;

    if (isNight) {
      setIsNight(false);
      return;
    }

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setIsNight(true);
      return;
    }

    // 切為黑夜時浮現朱紅鳥居與神門，門後轉為夜色後敞開
    toriiTimersRef.current.forEach((tid) => window.clearTimeout(tid));
    toriiTimersRef.current = [];
    setToriiPhase('appearing');

    const t1 = window.setTimeout(() => {
      setIsNight(true);
      setToriiPhase('opening');
    }, 480);

    const t2 = window.setTimeout(() => {
      setToriiPhase('idle');
    }, 1220);

    toriiTimersRef.current = [t1, t2];
  };

  const triggerWishFlight = (id: string) => {
    if (wishFlyTimerRef.current !== null) {
      window.clearTimeout(wishFlyTimerRef.current);
    }
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setRecentWishId(null);
      return;
    }
    setRecentWishId(id);
    wishFlyTimerRef.current = window.setTimeout(() => {
      setRecentWishId(null);
    }, 1150);
  };

  const handleAddWish = (rawText: string): WishItem | null => {
    const text = sliceWishChars(rawText.trim(), MAX_WISH_LENGTH);
    if (!text) return null;

    const newItem: WishItem = {
      id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      text,
      createdAt: Date.now(),
      slotIndex: pickNextSlotIndex(wishes),
    };

    setWishes((prev) => [newItem, ...prev].slice(0, MAX_WISH_COUNT));
    triggerWishFlight(newItem.id);
    return newItem;
  };

  const handleDeleteWish = (id: string) => {
    setWishes((prev) => prev.filter((item) => item.id !== id));
    if (recentWishId === id) setRecentWishId(null);
  };

  const handleGoToSky = (wishId: string) => {
    handleNavigate('home');
    // 回到首頁後重播一次金星飛升效果（減少動態時直接出現）
    window.setTimeout(() => {
      triggerWishFlight(wishId);
    }, 340);
  };

  return (
    <div className="min-h-screen bg-washi text-sumi transition-colors duration-300">
      {/* 桌機迷你提燈滑鼠游標（暗色模式時點亮並照亮周圍） */}
      <LanternCursor isNight={isNight} />

      {/* 換頁拉門開合＋煙霧狐火過場 */}
      <FusumaTransition phase={doorPhase} />

      {/* 切為暗色模式：朱紅鳥居與神門開啟動畫 */}
      <ToriiGateTransition phase={toriiPhase} />

      {/* 桌機左側固定大型懸掛暖光提燈導覽頁 */}
      <aside
        aria-label="大型燈籠導覽頁"
        className="fixed inset-y-0 left-0 z-40 hidden w-72 flex-col items-center px-4 pb-4 lg:flex"
      >
        <div aria-hidden="true" className="flex shrink-0 flex-col items-center">
          <div className="chochin-cord h-7" />
          <div className="h-2.5 w-2.5 rounded-full border-2 border-[#b57e36] bg-washi" />
        </div>

        <div
          aria-hidden="true"
          className="chochin-cap w-36 shrink-0 rounded-t-[6px]"
        />

        <div className="chochin-body flex min-h-0 w-full flex-1 flex-col justify-between overflow-y-auto px-7 py-6">
          <div>
            <div className="flex flex-col items-center text-center">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('home');
                }}
                className="inline-flex items-center gap-2.5 whitespace-nowrap font-display text-2xl font-semibold tracking-[0.2em] text-[var(--lantern-ink)] transition-opacity duration-150 hover:opacity-75"
              >
                <span>小捲毛</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[2px] bg-[#C73E3A] font-display text-xs font-semibold tracking-normal text-[#F2E6CE]"
                >
                  毛
                </span>
              </a>

              <p className="mt-2 text-xs tracking-wide text-[var(--lantern-ink-soft)]">
                <span>GDGoC 社群夥伴</span>
                <span aria-hidden="true" className="mx-1.5 text-[var(--lantern-accent)]">
                  ·
                </span>
                <span>資工系學生</span>
              </p>
            </div>

            <nav
              aria-label="主導覽"
              className="mt-7 border-t border-[var(--lantern-ink)]/15 pt-4"
            >
              <ul className="flex flex-col">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigate(item.id);
                        }}
                        aria-current={isActive ? 'location' : undefined}
                        className={`group flex min-h-[46px] items-center justify-between border-b border-[var(--lantern-ink)]/12 text-sm tracking-widest transition-colors duration-150 ${
                          isActive
                            ? 'border-[var(--lantern-accent)] font-semibold text-[var(--lantern-accent)]'
                            : 'text-[var(--lantern-ink-soft)] hover:text-[var(--lantern-ink)]'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className={`font-display text-xs ${
                              isActive
                                ? 'text-[var(--lantern-accent)]'
                                : 'text-[var(--lantern-ink-soft)]/75 group-hover:text-[var(--lantern-accent)]'
                            }`}
                          >
                            {item.kanji}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-px w-4 bg-[var(--lantern-accent)]"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="mt-5 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleToggleNight}
              aria-pressed={isNight}
              aria-label={isNight ? '切換回黃昏：返回人間' : '切換至黑夜：踏入異界'}
              className={`inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-[#1C1C1C]/35 px-4 py-2 font-display text-sm font-semibold tracking-[0.18em] transition-colors ${
                isNight
                  ? 'bg-[#6FC7B8] text-[#1C1C1C] hover:bg-[#82d3c5]'
                  : 'bg-[#C73E3A] text-[#F2E6CE] hover:bg-[#a9322f]'
              }`}
            >
              {isNight ? (
                <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{isNight ? '返回人間' : '踏入異界'}</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('contact');
              }}
              className="inline-flex min-h-[40px] w-full items-center justify-center whitespace-nowrap rounded-sm border border-[var(--lantern-ink)]/25 bg-washi/75 px-4 py-1.5 text-sm font-medium text-sumi transition-colors hover:bg-washi"
            >
              找我聊專案
            </a>

            <p className="mt-1 flex items-center justify-center gap-1.5 text-[11px] tracking-wider text-[var(--lantern-ink-soft)]">
              <ChochinIcon className="h-3.5 w-3.5 shrink-0 text-[var(--lantern-accent)]" />
              <span>{isNight ? '逢魔時・點燈中' : '白晝・繪卷風'}</span>
            </p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="chochin-cap w-32 shrink-0 rounded-b-[6px]"
        />
        <div aria-hidden="true" className="flex shrink-0 flex-col items-center">
          <div className="chochin-cord h-2.5" />
          <div className="chochin-tassel-knot" />
          <div className="chochin-tassel-fringe" />
        </div>
      </aside>

      {/* 手機與平板頂部導覽列 */}
      <header className="sticky top-0 z-40 border-b border-ink-border bg-washi/95 backdrop-blur-sm lg:hidden">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-3 px-5 sm:px-6">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('home');
            }}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 font-display text-xl font-semibold tracking-wider text-sumi"
          >
            <ChochinIcon className="h-5 w-5 text-vermilion" />
            <span>小捲毛</span>
          </a>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handleToggleNight}
              aria-pressed={isNight}
              aria-label={isNight ? '切換回黃昏：返回人間' : '切換至黑夜：踏入異界'}
              className={`inline-flex min-h-[40px] whitespace-nowrap shrink-0 cursor-pointer items-center gap-1.5 rounded-sm border border-[#1C1C1C] px-3 py-1.5 font-display text-xs font-semibold ${
                isNight
                  ? 'bg-[#6FC7B8] text-[#1C1C1C]'
                  : 'bg-[#C73E3A] text-[#F2E6CE]'
              }`}
            >
              {isNight ? '返回人間' : '踏入異界'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? '關閉導覽選單' : '開啟導覽選單'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-sumi hover:bg-washi-soft"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="手機導覽"
            className="border-t border-ink-border bg-washi px-6 py-3"
          >
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id} className="border-b border-ink-border/60 last:border-b-0">
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate(item.id);
                      }}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex min-h-[44px] items-center justify-between text-base tracking-wider ${
                        isActive
                          ? 'font-semibold text-vermilion'
                          : 'text-sumi-soft hover:text-sumi'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span aria-hidden="true" className="font-display text-xs text-vermilion">
                          {item.kanji}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      {isActive && (
                        <span className="text-xs text-sumi-muted">目前區塊</span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      {/* 右側主內容（桌機讓出左側 72 大提燈導覽） */}
      <div className="lg:pl-72">
        <main>
          {/* ===== 1. 首頁：百鬼夜行入口（浮世繪骸骨與鳥居版畫） ===== */}
          <HyakkiHeroScene
            wishes={wishes}
            recentWishId={recentWishId}
            onDeleteWish={handleDeleteWish}
            snowEnabled={snowEnabled}
            onToggleSnow={handleToggleSnow}
          />

          {/* ===== 2. 第二頁：百鬼越年圖（全球時區跨年浮世繪地圖）、百鬼新年籤與跨年倒數日曆 ===== */}
          <HyakkiMapSection
            isNight={isNight}
            snowEnabled={snowEnabled}
            onToggleSnow={handleToggleSnow}
            onGoHome={() => handleNavigate('home')}
          />

          {/* 橫向捲動百鬼夜行視差繪卷 */}
          <div className="border-t border-ink-border bg-washi py-4">
            <EmakiParallax isDark={isNight} />
          </div>

          <CloudDivider />

          {/* ===== 3. 關於我：江戶和綴古書圖鑑（已刪除浮世繪序幕，內含新年許願星） ===== */}
          <AboutEncyclopedia
            isNight={isNight}
            wishes={wishes}
            onAddWish={handleAddWish}
            onDeleteWish={handleDeleteWish}
            onGoToSky={handleGoToSky}
          />

          <CloudDivider />

          {/* ===== 3. 技能與興趣 ===== */}
          <section id="skills" className="bg-washi">
            <div className="mx-auto max-w-4xl px-6 py-20 md:px-10 md:py-28">
              <div className="mb-14 max-w-xl">
                <h2 className="text-3xl font-semibold tracking-wider text-sumi">
                  技能與興趣
                </h2>
                <p className="mt-4 text-base text-sumi-soft">
                  目前接觸的基礎工具，以及平時喜歡關注的主題。
                </p>
              </div>

              <div className="grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-16">
                <div>
                  <h3 className="flex items-center gap-2 border-b border-ink-border pb-3 font-sans text-sm font-medium tracking-wider text-sumi-muted">
                    <span aria-hidden="true" className="text-vermilion">
                      壱
                    </span>
                    <span>技能</span>
                  </h3>
                  <ul className="divide-y divide-ink-border">
                    {SKILLS.map((skill) => (
                      <li key={skill.name} className="py-6">
                        <p className="font-display text-xl font-medium tracking-wide text-sumi">
                          {skill.name}
                        </p>
                        <p className="mt-2 text-sm leading-7 text-sumi-soft">
                          {skill.note}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="flex items-center gap-2 border-b border-ink-border pb-3 font-sans text-sm font-medium tracking-wider text-sumi-muted">
                    <span aria-hidden="true" className="text-vermilion">
                      弐
                    </span>
                    <span>興趣</span>
                  </h3>
                  <ul className="divide-y divide-ink-border">
                    {INTERESTS.map((interest) => (
                      <li key={interest.name} className="py-5">
                        <p className="font-display text-xl font-medium tracking-wide text-sumi">
                          {interest.name}
                        </p>
                        {interest.note && (
                          <p className="mt-2 text-sm leading-7 text-sumi-soft">
                            {interest.note}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* ===== 4. 聯絡 ===== */}
          <section
            id="contact"
            className="border-t border-ink-border bg-parchment-band"
          >
            <div className="mx-auto max-w-4xl px-6 py-20 md:px-10 md:py-28">
              <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-12">
                <div className="md:col-span-5">
                  <h2 className="text-3xl font-semibold tracking-wider text-sumi">
                    聯絡
                  </h2>
                  <p className="mt-5 text-base leading-8 text-sumi-soft">
                    如果你也在 GDGoC 找人一起做專案、交流小工具想法，或是聊聊音樂、吉他、下廚、工具開發與科技應用，歡迎先記下這頁，聯絡方式整理好會補上。
                  </p>
                </div>

                <div className="md:col-span-7">
                  <dl className="divide-y divide-ink-border border-t border-b border-ink-border">
                    {CONTACT_ITEMS.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-4 py-5"
                      >
                        <dt className="text-sm tracking-wide text-sumi-muted">
                          {item.label}
                        </dt>
                        <dd className="text-sm font-medium text-sumi">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                    <div className="flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                      <dt className="text-sm tracking-wide text-sumi-muted">見面交流</dt>
                      <dd className="text-sm font-medium text-sumi">
                        GDGoC 聚會時可以直接打招呼
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>

            {/* 繪卷結尾：日出拂曉，妖怪四散 */}
            <div
              aria-label="繪卷收尾：日出拂曉，妖怪四散"
              className="relative overflow-hidden border-t border-ink-border/80 bg-gradient-to-t from-[#e8a964]/40 via-[#f2c88c]/18 to-transparent dark:from-[#d98448]/30 dark:via-[#6e3b30]/20"
            >
              <div className="mx-auto flex max-w-4xl flex-col items-center px-6 py-14 text-center md:px-10">
                <svg
                  viewBox="0 0 280 90"
                  className="h-24 w-full max-w-xs"
                  aria-hidden="true"
                >
                  <g stroke="#e09a4e" strokeWidth="1.2" opacity="0.5">
                    <line x1="140" y1="74" x2="72" y2="28" />
                    <line x1="140" y1="74" x2="104" y2="14" />
                    <line x1="140" y1="74" x2="140" y2="8" />
                    <line x1="140" y1="74" x2="176" y2="14" />
                    <line x1="140" y1="74" x2="208" y2="28" />
                  </g>
                  <circle cx="140" cy="76" r="30" fill="#e68c4c" opacity="0.88" />
                  <circle cx="140" cy="76" r="21" fill="#f5c97a" opacity="0.92" />
                  <g opacity="0.45" className="text-sumi">
                    <path d="M28 46 L40 24 L52 46 Z" fill="currentColor" />
                    <circle cx="76" cy="30" r="3.5" fill="#f5c678" />
                    <circle cx="212" cy="26" r="4" fill="#f5c678" />
                    <ellipse cx="242" cy="40" rx="8" ry="10" fill="currentColor" />
                  </g>
                  <line
                    x1="12"
                    y1="76"
                    x2="268"
                    y2="76"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    className="text-ink-border"
                  />
                </svg>

                <p className="mt-4 font-display text-lg font-medium tracking-[0.2em] text-sumi">
                  拂曉・百鬼四散
                </p>
                <p className="mt-2 text-xs tracking-wider text-sumi-muted">
                  天亮之後，夜行繪卷暫時合上；點選左側燈籠「踏入異界」即可再度迎來逢魔時刻。
                </p>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-ink-border bg-washi">
          <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-4 px-6 py-8 text-sm text-sumi-muted sm:flex-row sm:items-center md:px-10">
            <p className="flex items-center gap-2">
              <ChochinIcon className="h-4 w-4 text-vermilion" />
              <span>小捲毛</span>
              <span aria-hidden="true">·</span>
              <span>GDGoC 社群夥伴個人頁</span>
            </p>

            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm tracking-wide text-sumi-soft transition-colors hover:text-vermilion"
            >
              <span>回到頂端</span>
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
