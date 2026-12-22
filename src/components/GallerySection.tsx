import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/galleryData';
import { COPY } from '../data/i18n';
import { Locale } from '../data/menuData';

interface GallerySectionProps {
  locale: Locale;
}

export function GallerySection({ locale }: GallerySectionProps) {
  const t = COPY[locale].gallery;
  const [filter, setFilter] = useState<'all' | 'authentic' | 'conceptual'>('all');
  const [active, setActive] = useState<GalleryItem | null>(null);

  const visible = useMemo(() => {
    if (filter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((g) => g.kind === filter);
  }, [filter]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
      const idx = visible.findIndex((i) => i.id === active.id);
      if (idx === -1) return;
      if (e.key === 'ArrowRight') setActive(visible[(idx + 1) % visible.length]);
      if (e.key === 'ArrowLeft') setActive(visible[(idx - 1 + visible.length) % visible.length]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, visible]);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#061A29] py-24 sm:py-32 text-[#F4EBDA]"
    >
      <div className="pointer-events-none absolute inset-0 zellij-pattern opacity-35" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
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
            <p className="mt-3 max-w-lg text-sm sm:text-base text-[#F4EBDA]/72">{t.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ['all', t.filterAll],
                ['authentic', t.filterAuthentic],
                ['conceptual', t.filterConceptual],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-full border px-4 py-2 font-ui text-[11px] font-medium uppercase tracking-[0.16em] transition ${
                  filter === key
                    ? 'border-[#E5C878] bg-[#C9A84C] text-[#061A29]'
                    : 'border-[#C9A84C]/30 text-[#F4EBDA]/75 hover:border-[#C9A84C]/70'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial responsive grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item)}
              className={`group relative overflow-hidden rounded-2xl border border-[#C9A84C]/22 bg-[#082B45] text-start transition-all duration-500 hover:border-[#E5C878]/65 ${
                item.aspect === 'wide' ? 'sm:col-span-2 aspect-[16/10]' : 'aspect-[4/4]'
              }`}
            >
              <img
                src={item.src}
                alt={item.title[locale]}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04121D]/90 via-[#04121D]/15 to-transparent opacity-85 transition-opacity group-hover:opacity-100" />
              <span
                className={`absolute top-3.5 start-3.5 rounded-full px-3 py-1 font-ui text-[9px] font-semibold uppercase tracking-[0.18em] backdrop-blur-md ${
                  item.kind === 'authentic'
                    ? 'border border-[#E5C878]/65 bg-[#C9A84C]/85 text-[#061A29]'
                    : 'border border-[#F4EBDA]/30 bg-[#061A29]/70 text-[#F4EBDA]/90'
                }`}
              >
                {item.kind === 'authentic' ? t.tagAuthentic : t.tagConceptual}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-display text-xl sm:text-2xl text-[#F4EBDA]">
                  {item.title[locale]}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#04121D]/95 p-4 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close lightbox"
              className="absolute -top-12 end-0 flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A84C]/40 text-[#F4EBDA] hover:bg-[#C9A84C] hover:text-[#061A29]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="overflow-hidden rounded-2xl border border-[#C9A84C]/30 bg-[#061A29]">
              <img
                src={active.src}
                alt={active.title[locale]}
                className="max-h-[72vh] w-full object-contain bg-[#04121D]"
              />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#C9A84C]/18 px-6 py-4">
                <div>
                  <h4 className="font-display text-2xl text-[#F4EBDA]">{active.title[locale]}</h4>
                  <p className="mt-0.5 text-xs text-[#F4EBDA]/68">{active.caption[locale]}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous"
                    onClick={() => {
                      const idx = visible.findIndex((i) => i.id === active.id);
                      setActive(visible[(idx - 1 + visible.length) % visible.length]);
                    }}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A84C]/35 text-[#E5C878] hover:bg-[#C9A84C] hover:text-[#061A29]"
                  >
                    <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next"
                    onClick={() => {
                      const idx = visible.findIndex((i) => i.id === active.id);
                      setActive(visible[(idx + 1) % visible.length]);
                    }}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A84C]/35 text-[#E5C878] hover:bg-[#C9A84C] hover:text-[#061A29]"
                  >
                    <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
