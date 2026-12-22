import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COPY } from '../data/i18n';
import { Locale } from '../data/menuData';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceSectionProps {
  locale: Locale;
}

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  const t = COPY[locale].experience;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.exp-card');
      gsap.fromTo(
        cards,
        { y: 32, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, el);
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    return () => {
      window.clearTimeout(id);
      ctx.revert();
    };
  }, [locale]);

  return (
    <section
      ref={ref}
      id="experience"
      className="relative overflow-hidden bg-[#ECE0C6] py-24 sm:py-32 text-[#082B45]"
    >
      <div className="pointer-events-none absolute inset-0 zellij-pattern-dark opacity-70" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#C9A84C]" />
            <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.3em] text-[#A5832F]">
              {t.kicker}
            </span>
          </div>
          <h2 className="mt-4 font-display text-4xl sm:text-6xl font-medium text-[#082B45]">
            {t.title}
          </h2>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {t.cards.map((card, i) => (
            <article
              key={card.time}
              className={`exp-card group flex flex-col overflow-hidden rounded-[1.75rem] border border-[#082B45]/12 bg-[#FAF6EE] shadow-[0_18px_50px_rgba(8,43,69,0.08)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#C9A84C]/65 ${
                i === 1 ? 'md:-translate-y-5' : ''
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#082B45]">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 start-4 rounded-full border border-[#F4EBDA]/30 bg-[#061A29]/75 px-3.5 py-1 font-ui text-[10px] uppercase tracking-[0.22em] text-[#F0D992] backdrop-blur-md">
                  {card.time}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#082B45]">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#082B45]/75">{card.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center font-ui text-[11px] text-[#082B45]/58">{t.disclaimer}</p>
      </div>
    </section>
  );
}
