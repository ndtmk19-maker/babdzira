import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Box, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { COPY } from '../data/i18n';
import { ALL_MENU_ITEMS, Locale, MenuItem } from '../data/menuData';

interface SignaturesShowcaseProps {
  locale: Locale;
  onInspect3d: (item: MenuItem) => void;
  onOpenMenu: () => void;
}

// Curated authentic showcase inspired by gsap_cocktails rotating stage
const SPOTLIGHT_NAMES = [
  'Cocktail Dzira ✦',
  'Crêpe Dzira ✦',
  'Tiramisu Latte',
  'Gaufre Dzira ✦',
  'Iced Matcha Latte Mangue',
  'Pancake Dzira ✦',
];

export function SignaturesShowcase({ locale, onInspect3d, onOpenMenu }: SignaturesShowcaseProps) {
  const t = COPY[locale].signatures;
  const [activeIdx, setActiveIdx] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  const items = useMemo(() => {
    const picked: MenuItem[] = [];
    for (const nm of SPOTLIGHT_NAMES) {
      const found = ALL_MENU_ITEMS.find((i) => i.name === nm);
      if (found) picked.push(found);
    }
    return picked.length > 0 ? picked : ALL_MENU_ITEMS.slice(0, 6);
  }, []);

  const current = items[activeIdx];

  useEffect(() => {
    if (!stageRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.fromTo(
      stageRef.current.querySelectorAll('.sig-swap'),
      { opacity: 0, y: 20, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out' }
    );
  }, [activeIdx]);

  const prev = () => setActiveIdx((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIdx((i) => (i + 1) % items.length);

  return (
    <section
      id="signatures"
      className="relative overflow-hidden bg-[#061A29] py-24 sm:py-32 text-[#F4EBDA]"
    >
      <div className="pointer-events-none absolute inset-0 zellij-pattern opacity-45" />
      <div className="pointer-events-none absolute -top-24 start-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#174B6E]/35 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#C9A84C]" />
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.3em] text-[#C9A84C]">
                {t.kicker}
              </span>
            </div>
            <h2 className="mt-4 font-display text-4xl sm:text-6xl font-medium text-[#F4EBDA]">
              {t.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-[#F4EBDA]/72">{t.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onOpenMenu}
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-[#C9A84C]/50 px-5 py-2.5 font-ui text-[11px] font-medium uppercase tracking-[0.2em] text-[#E5C878] transition hover:bg-[#C9A84C] hover:text-[#061A29]"
          >
            <span>{t.allMenuBtn}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
          </button>
        </div>

        {/* Selector pills */}
        <div className="no-scrollbar mt-10 flex gap-2.5 overflow-x-auto pb-2">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`shrink-0 rounded-full border px-4 py-2 font-ui text-[11px] font-medium tracking-wide transition-all duration-300 ${
                idx === activeIdx
                  ? 'border-[#E5C878] bg-[#C9A84C] text-[#061A29] shadow-[0_0_24px_rgba(201,168,76,0.3)]'
                  : 'border-[#C9A84C]/25 bg-[#082B45]/45 text-[#F4EBDA]/75 hover:border-[#C9A84C]/65 hover:text-[#F4EBDA]'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Rotating Editorial Stage */}
        <div
          ref={stageRef}
          className="mt-8 grid overflow-hidden rounded-[2rem] border border-[#C9A84C]/28 bg-gradient-to-br from-[#082B45]/85 via-[#061A29]/95 to-[#04121D] lg:grid-cols-12"
        >
          {/* Visual Pedestal */}
          <div className="relative flex min-h-[340px] sm:min-h-[420px] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_45%,#174B6E_0%,#061A29_70%)] p-8 lg:col-span-6">
            <div className="pointer-events-none absolute inset-6 arch-frame border border-[#C9A84C]/22" />
            {current.image ? (
              <img
                src={current.image}
                alt={current.name}
                className="sig-swap relative z-10 h-64 w-64 sm:h-80 sm:w-80 rounded-2xl object-cover shadow-[0_24px_60px_rgba(0,0,0,0.55)] ring-1 ring-[#C9A84C]/35"
              />
            ) : (
              <div className="sig-swap relative z-10 flex flex-col items-center justify-center gap-4 text-center">
                <img
                  src="./images/babdzira-emblem.png"
                  alt=""
                  className="h-28 w-28 rounded-full opacity-90 drop-shadow-[0_0_32px_rgba(201,168,76,0.45)]"
                />
                {current.model3d && (
                  <button
                    type="button"
                    onClick={() => onInspect3d(current)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E5C878]/70 bg-[#C9A84C]/20 px-5 py-2.5 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-[#F0D992] backdrop-blur-md transition hover:bg-[#C9A84C] hover:text-[#061A29]"
                  >
                    <Box className="h-4 w-4" />
                    <span>{t.view3d}</span>
                  </button>
                )}
              </div>
            )}

            {/* Index counter */}
            <div className="absolute top-6 start-6 font-display text-2xl text-[#E5C878]/75">
              {String(activeIdx + 1).padStart(2, '0')}
              <span className="text-sm text-[#F4EBDA]/40">
                {' '}
                / {String(items.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Info Panel */}
          <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-6">
            <div>
              <div className="sig-swap inline-flex items-center gap-2 text-[#C9A84C]">
                <Sparkles className="h-3.5 w-3.5" />
                <span className="font-ui text-[10px] uppercase tracking-[0.26em]">
                  {t.authenticPrice}
                </span>
              </div>

              <h3 className="sig-swap mt-4 font-display text-4xl sm:text-5xl font-medium leading-tight text-[#F4EBDA]">
                {current.name}
              </h3>

              <p className="sig-swap mt-4 font-display text-3xl text-[#E5C878]">
                {current.priceLabel}
              </p>

              <p className="sig-swap mt-5 max-w-md text-base leading-relaxed text-[#F4EBDA]/76">
                {current.desc}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#C9A84C]/20 pt-6">
              <div className="flex flex-wrap gap-3">
                {current.model3d && (
                  <button
                    type="button"
                    onClick={() => onInspect3d(current)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C9A84C] px-5 py-2.5 font-ui text-xs font-semibold uppercase tracking-[0.18em] text-[#061A29] transition hover:bg-[#F0D992]"
                  >
                    <Box className="h-4 w-4" />
                    <span>{t.view3d}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onOpenMenu}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C9A84C]/40 px-5 py-2.5 font-ui text-xs font-medium uppercase tracking-[0.18em] text-[#F4EBDA] transition hover:border-[#E5C878] hover:text-[#F0D992]"
                >
                  <span>{t.openInMenu}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label={t.previous}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A84C]/35 text-[#E5C878] transition hover:bg-[#C9A84C] hover:text-[#061A29]"
                >
                  <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label={t.next}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A84C]/35 text-[#E5C878] transition hover:bg-[#C9A84C] hover:text-[#061A29]"
                >
                  <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
