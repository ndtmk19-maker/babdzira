import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COPY } from '../data/i18n';
import { Locale } from '../data/menuData';

gsap.registerPlugin(ScrollTrigger);

interface StorySectionProps {
  locale: Locale;
}

export function StorySection({ locale }: StorySectionProps) {
  const t = COPY[locale].story;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.story-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('.story-arch-img', {
        scale: 1.08,
        y: 28,
        ease: 'none',
        scrollTrigger: {
          trigger: '.story-arch-wrap',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative overflow-hidden bg-[#F4EBDA] py-24 sm:py-32 text-[#082B45]"
    >
      {/* Subtle Casbah zellij relief */}
      <div className="pointer-events-none absolute inset-0 zellij-pattern-dark" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          {/* Left: Arched Editorial Plate */}
          <div className="story-arch-wrap relative lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              {/* Thin decorative brass arch outline offset */}
              <div className="pointer-events-none absolute -inset-3 -translate-y-2 translate-x-2 arch-frame border border-[#C9A84C]/55" />
              <div className="relative aspect-[3/4] overflow-hidden arch-frame bg-[#082B45] shadow-[0_28px_70px_rgba(8,43,69,0.22)]">
                <img
                  src="./images/signature-dzira-moment.jpg"
                  alt="Signature Dzira moment — Degla Nour dates, espresso and crêpe"
                  loading="lazy"
                  className="story-arch-img h-full w-full object-cover will-change-transform"
                />
              </div>
              <div className="absolute -bottom-5 start-6 end-6 flex items-center justify-between rounded-2xl border border-[#C9A84C]/40 bg-[#061A29] px-5 py-3.5 text-[#F4EBDA] shadow-xl">
                <span className="font-display text-lg text-[#E5C878]">باب دزيرة</span>
                <span dir="ltr" className="font-ui text-[10px] uppercase tracking-[0.22em] text-[#F4EBDA]/75 tabular-nums">
                  36°46&apos;30&quot;N · 3°03&apos;42&quot;E
                </span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Narrative */}
          <div className="lg:col-span-7 lg:ps-8">
            <div className="story-reveal flex items-center gap-3">
              <span className="h-px w-10 bg-[#C9A84C]" />
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.3em] text-[#A5832F]">
                {t.kicker}
              </span>
            </div>

            <h2 className="story-reveal mt-5 font-display text-4xl sm:text-6xl font-medium leading-[1.03] text-[#082B45]">
              {t.title}
            </h2>

            <p className="story-reveal mt-7 font-display text-xl sm:text-2xl leading-snug text-[#082B45]/92 italic">
              {t.lead}
            </p>

            <div className="story-reveal mt-6 space-y-4 text-base leading-relaxed text-[#082B45]/78">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
            </div>

            <blockquote className="story-reveal mt-8 border-s-2 border-[#C9A84C] ps-5 font-display text-2xl sm:text-3xl italic text-[#082B45]">
              {t.quote}
            </blockquote>

            {/* Concise Verified Timeline */}
            <div className="story-reveal mt-10 grid gap-6 border-t border-[#082B45]/15 pt-8 sm:grid-cols-3">
              {t.timeline.map((step) => (
                <div key={step.year}>
                  <p className="font-display text-2xl font-semibold text-[#A5832F]">{step.year}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#082B45]/75">{step.label}</p>
                </div>
              ))}
            </div>

            <p className="story-reveal mt-6 font-ui text-[11px] text-[#082B45]/55">
              {t.noteAuthentic}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
