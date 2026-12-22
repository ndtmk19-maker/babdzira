import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { COPY } from '../data/i18n';
import { Locale, MENU_STATS } from '../data/menuData';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  locale: Locale;
  ready: boolean;
  onExploreMenu: () => void;
  onVisit: () => void;
}

export function HeroSection({ locale, ready, onExploreMenu, onVisit }: HeroSectionProps) {
  const t = COPY[locale].hero;
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready || !sectionRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Initial hero entrance choreography
      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 1.05,
        stagger: 0.1,
        ease: 'power4.out',
        clearProps: 'transform',
      });

      gsap.fromTo(
        bgRef.current,
        { scale: 1.1 },
        { scale: 1.0, duration: 2.2, ease: 'power3.out' }
      );

      // Subtle scroll parallax inspired by ember-olive & but-first-coffee
      gsap.to(bgRef.current, {
        yPercent: 18,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(contentRef.current, {
        yPercent: -14,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '85% top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#04121D] pt-28 pb-16 sm:pb-24"
    >
      {/* Full-bleed Algiers Bay terrace visual */}
      <img
        ref={bgRef}
        src="./images/hero-algiers-bay.jpg"
        alt="Bab Dzira & Coffee Algiers Waterfront"
        className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
      />

      {/* Editorial gradient scrims preserving golden sunset warmth & high text contrast */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061A29] via-[#061A29]/48 to-[#04121D]/45" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#04121D]/78 via-[#04121D]/25 to-transparent" />
      <div className="pointer-events-none absolute inset-0 film-grain" />

      {/* Subtle conceptual transparency pill (top-end on desktop) */}
      <div className="pointer-events-none hidden md:flex items-center gap-2 rounded-full border border-[#F4EBDA]/20 bg-[#061A29]/55 px-3.5 py-1.5 backdrop-blur-md absolute top-28 end-8">
        <span className="h-1.5 w-1.5 rounded-full bg-[#C9A84C]" />
        <span className="font-ui text-[10px] uppercase tracking-[0.2em] text-[#F4EBDA]/80">
          {t.badgeConceptual}
        </span>
      </div>

      {/* Foreground Editorial Content */}
      <div ref={contentRef} className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="hero-stagger mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#C9A84C]/35 bg-[#061A29]/60 px-4 py-1.5 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-[#E5C878]" />
              <span className="font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#F0D992]">
                {t.eyebrow}
              </span>
            </div>

            <h1 className="hero-stagger font-display text-[clamp(3rem,7.2vw,6.4rem)] font-medium leading-[0.96] tracking-tight text-[#F4EBDA]">
              <span className="block">{t.headlineA}</span>
              <span className="block italic text-[#E5C878]">{t.headlineB}</span>
            </h1>

            <p className="hero-stagger mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#F4EBDA]/82">
              {t.subtitle}
            </p>

            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreMenu}
                className="group inline-flex items-center gap-3 rounded-full bg-[#C9A84C] px-7 py-3.5 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-[#061A29] transition-all duration-300 hover:bg-[#F0D992] hover:shadow-[0_0_32px_rgba(201,168,76,0.4)]"
              >
                <span>{t.ctaMenu}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onVisit}
                className="inline-flex items-center gap-2 rounded-full border border-[#F4EBDA]/35 bg-[#061A29]/45 px-7 py-3.5 font-ui text-xs font-medium uppercase tracking-[0.2em] text-[#F4EBDA] backdrop-blur-md transition-all duration-300 hover:border-[#E5C878] hover:text-[#F0D992]"
              >
                {t.ctaVisit}
              </button>
            </div>
          </div>

          {/* Right side: quiet verified facts card */}
          <div className="hero-stagger lg:col-span-4 lg:justify-self-end">
            <div className="grid grid-cols-3 gap-4 rounded-2xl border border-[#C9A84C]/28 bg-[#061A29]/65 p-5 backdrop-blur-xl sm:gap-6">
              <div>
                <p className="font-display text-3xl sm:text-4xl font-semibold text-[#E5C878]">
                  {MENU_STATS.items}
                </p>
                <p className="mt-1 font-ui text-[10px] uppercase tracking-[0.18em] text-[#F4EBDA]/70">
                  {t.statsItems}
                </p>
              </div>
              <div className="border-s border-[#C9A84C]/20 ps-4">
                <p className="font-display text-3xl sm:text-4xl font-semibold text-[#E5C878]">
                  {MENU_STATS.models3d}
                </p>
                <p className="mt-1 font-ui text-[10px] uppercase tracking-[0.18em] text-[#F4EBDA]/70">
                  {t.stats3d}
                </p>
              </div>
              <div className="border-s border-[#C9A84C]/20 ps-4">
                <p className="font-display text-3xl sm:text-4xl font-semibold text-[#E5C878]">
                  3
                </p>
                <p className="mt-1 font-ui text-[10px] uppercase tracking-[0.18em] text-[#F4EBDA]/70">
                  {t.statsLang}
                </p>
              </div>
            </div>

            <div className="mt-5 hidden lg:flex items-center justify-end gap-2 text-[#F4EBDA]/60">
              <span className="font-ui text-[10px] uppercase tracking-[0.25em]">{t.scrollHint}</span>
              <ArrowDown className="h-3.5 w-3.5 animate-float-slow text-[#C9A84C]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom harbor wave divider */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 sea-wave-divider opacity-70" />
    </section>
  );
}
