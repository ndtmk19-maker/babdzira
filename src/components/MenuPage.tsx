import { useMemo, useState } from 'react';
import { ArrowLeft, Box, QrCode, Search, Sparkles, X } from 'lucide-react';
import { COPY } from '../data/i18n';
import {
  Locale,
  MENU_CATEGORIES,
  MENU_STATS,
  MenuGroup,
  MenuItem,
} from '../data/menuData';

interface MenuPageProps {
  locale: Locale;
  onBackHome: () => void;
  onInspect3d: (item: MenuItem) => void;
  onOpenQR: () => void;
}

export function MenuPage({ locale, onBackHome, onInspect3d, onOpenQR }: MenuPageProps) {
  const t = COPY[locale].menu;
  const [group, setGroup] = useState<MenuGroup>('all');
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [only3d, setOnly3d] = useState(false);
  const [onlySig, setOnlySig] = useState(false);
  const [query, setQuery] = useState('');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_CATEGORIES.filter((cat) => {
      if (group !== 'all' && cat.group !== group) return false;
      if (selectedCat !== 'all' && cat.id !== selectedCat) return false;
      return true;
    })
      .map((cat) => ({
        ...cat,
        items: cat.items.filter((item) => {
          if (only3d && !item.model3d) return false;
          if (onlySig && !item.signature) return false;
          if (
            q &&
            !item.name.toLowerCase().includes(q) &&
            !item.desc.toLowerCase().includes(q) &&
            !cat.label[locale].toLowerCase().includes(q)
          ) {
            return false;
          }
          return true;
        }),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [group, selectedCat, only3d, onlySig, query, locale]);

  const totalCount = useMemo(
    () => filteredCategories.reduce((sum, c) => sum + c.items.length, 0),
    [filteredCategories]
  );

  const visibleCatTabs = useMemo(() => {
    if (group === 'all') return MENU_CATEGORIES;
    return MENU_CATEGORIES.filter((c) => c.group === group);
  }, [group]);

  const resetFilters = () => {
    setGroup('all');
    setSelectedCat('all');
    setOnly3d(false);
    setOnlySig(false);
    setQuery('');
  };

  return (
    <main className="min-h-screen bg-[#061A29] pt-28 pb-24 text-[#F4EBDA]">
      <div className="pointer-events-none fixed inset-0 zellij-pattern opacity-30" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Menu Hero Header */}
        <div className="flex flex-col gap-6 border-b border-[#C9A84C]/22 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="mb-5 inline-flex items-center gap-2 font-ui text-[11px] uppercase tracking-[0.22em] text-[#C9A84C] transition hover:text-[#F0D992]"
            >
              <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
              <span>{t.backHome}</span>
            </button>

            <h1 className="font-display text-5xl sm:text-7xl font-medium text-[#F4EBDA]">
              {t.title}
            </h1>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-[#F4EBDA]/74">{t.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-full border border-[#C9A84C]/30 bg-[#082B45]/70 px-4 py-2 font-ui text-xs text-[#E5C878]">
              <strong>{totalCount}</strong> / {MENU_STATS.items} {t.results}
            </div>
            <button
              type="button"
              onClick={onOpenQR}
              className="inline-flex items-center gap-2 rounded-full bg-[#C9A84C] px-5 py-2 font-ui text-xs font-semibold uppercase tracking-[0.18em] text-[#061A29] transition hover:bg-[#F0D992]"
            >
              <QrCode className="h-3.5 w-3.5" />
              <span>{t.qrTitle}</span>
            </button>
          </div>
        </div>

        {/* Sticky Filter & Search Toolbar */}
        <div className="sticky top-[68px] z-30 -mx-5 mt-6 border-b border-[#C9A84C]/18 bg-[#061A29]/92 px-5 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute top-1/2 start-4 h-4 w-4 -translate-y-1/2 text-[#C9A84C]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full rounded-full border border-[#C9A84C]/30 bg-[#082B45]/70 py-2.5 ps-11 pe-10 text-sm text-[#F4EBDA] placeholder:text-[#F4EBDA]/45 focus:border-[#E5C878] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 end-3 -translate-y-1/2 text-[#F4EBDA]/60 hover:text-[#F4EBDA]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* High-level Groups + Quick Toggles */}
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 end-0 z-10 w-8 bg-gradient-to-l from-[#061A29] to-transparent lg:hidden" />
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 pe-6 lg:pb-0 lg:pe-0">
                {(['all', 'coffee', 'cold', 'sweet', 'extras'] as MenuGroup[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => {
                      setGroup(g);
                      setSelectedCat('all');
                      if (g === 'all') {
                        setOnly3d(false);
                        setOnlySig(false);
                      }
                    }}
                    className={`shrink-0 rounded-full border px-3.5 py-1.5 font-ui text-[11px] font-medium transition ${
                      group === g && !only3d && !onlySig
                        ? 'border-[#E5C878] bg-[#C9A84C] text-[#061A29]'
                        : group === g && g !== 'all'
                        ? 'border-[#E5C878] bg-[#C9A84C] text-[#061A29]'
                        : 'border-[#C9A84C]/25 text-[#F4EBDA]/78 hover:border-[#C9A84C]/65'
                    }`}
                  >
                    {t.groups[g]}
                  </button>
                ))}

                <span className="mx-1 h-4 w-px bg-[#C9A84C]/25 shrink-0" />

                <button
                  type="button"
                  onClick={() => setOnly3d((v) => !v)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-ui text-[11px] font-medium transition ${
                    only3d
                      ? 'border-[#E5C878] bg-[#174B6E] text-[#F0D992]'
                      : 'border-[#C9A84C]/25 text-[#F4EBDA]/75 hover:border-[#C9A84C]'
                  }`}
                >
                  <Box className="h-3.5 w-3.5" />
                  <span>{t.filter3d}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOnlySig((v) => !v)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-ui text-[11px] font-medium transition ${
                    onlySig
                      ? 'border-[#E5C878] bg-[#174B6E] text-[#F0D992]'
                      : 'border-[#C9A84C]/25 text-[#F4EBDA]/75 hover:border-[#C9A84C]'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{t.filterSig}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Sub-category pill rail */}
          <div className="relative mt-3">
            <div className="pointer-events-none absolute inset-y-0 end-0 z-10 w-10 bg-gradient-to-l from-[#061A29] to-transparent" />
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pe-8">
            <button
              type="button"
              onClick={() => setSelectedCat('all')}
              className={`shrink-0 rounded-full px-3 py-1 font-ui text-[10px] uppercase tracking-[0.16em] transition ${
                selectedCat === 'all'
                  ? 'bg-[#F4EBDA]/15 text-[#F0D992]'
                  : 'text-[#F4EBDA]/55 hover:text-[#F4EBDA]'
              }`}
            >
              {t.groups.all} ({MENU_STATS.categories})
            </button>
            {visibleCatTabs.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1 font-ui text-[10px] uppercase tracking-[0.16em] transition ${
                  selectedCat === cat.id
                    ? 'bg-[#F4EBDA]/15 text-[#F0D992]'
                    : 'text-[#F4EBDA]/55 hover:text-[#F4EBDA]'
                }`}
              >
                <span>{cat.label[locale]}</span>
                {cat.has3d && <Box className="h-2.5 w-2.5 text-[#C9A84C]" />}
              </button>
            ))}
            </div>
          </div>
        </div>

        {/* Empty state */}
        {filteredCategories.length === 0 ? (
          <div className="my-20 rounded-3xl border border-[#C9A84C]/25 bg-[#082B45]/40 p-12 text-center">
            <p className="font-display text-2xl text-[#F4EBDA]">{t.noResults}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-full bg-[#C9A84C] px-6 py-2.5 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-[#061A29]"
            >
              {t.reset}
            </button>
          </div>
        ) : (
          <div className="mt-12 space-y-16">
            {filteredCategories.map((cat) => (
              <section key={cat.id} id={`cat-${cat.id}`}>
                <div className="mb-7 flex items-baseline justify-between gap-4 border-b border-[#C9A84C]/20 pb-3">
                  <div className="flex items-center gap-3">
                    <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#F4EBDA]">
                      {cat.label[locale]}
                    </h2>
                    {cat.has3d && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#C9A84C]/45 bg-[#174B6E]/55 px-2.5 py-0.5 font-ui text-[9px] font-semibold uppercase tracking-[0.18em] text-[#F0D992]">
                        <Box className="h-2.5 w-2.5" />
                        3D
                      </span>
                    )}
                  </div>
                  <span className="font-ui text-xs text-[#C9A84C]">
                    {cat.items.length}
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {cat.items.map((item) => {
                    const showImg = item.image && !brokenImages[item.id];
                    return (
                      <article
                        key={item.id}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-[#C9A84C]/18 bg-[#082B45]/45 transition-all duration-300 hover:border-[#C9A84C]/60 hover:bg-[#082B45]/75"
                      >
                        <div className="relative h-48 overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#134263_0%,#061A29_80%)]">
                          {showImg ? (
                            <img
                              src={item.image!}
                              alt={item.name}
                              loading="lazy"
                              onError={() =>
                                setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                              }
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 px-4 text-center">
                              <img
                                src="./images/babdzira-emblem.png"
                                alt=""
                                className="h-14 w-14 rounded-full opacity-55"
                              />
                              <span className="font-ui text-[10px] uppercase tracking-[0.2em] text-[#F4EBDA]/45">
                                {item.model3d ? t.view3d : t.noPhoto}
                              </span>
                            </div>
                          )}

                          {/* Badges */}
                          <div className="absolute top-3 start-3 flex flex-wrap gap-1.5">
                            {item.signature && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#C9A84C] px-2.5 py-0.5 font-ui text-[9px] font-bold uppercase tracking-[0.16em] text-[#061A29]">
                                <Sparkles className="h-2.5 w-2.5" />
                                {t.badgeSig}
                              </span>
                            )}
                            {item.model3d && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-[#E5C878]/65 bg-[#061A29]/80 px-2.5 py-0.5 font-ui text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F0D992] backdrop-blur-md">
                                <Box className="h-2.5 w-2.5" />
                                {t.badge3d}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col p-5">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-display text-2xl font-medium leading-snug text-[#F4EBDA]">
                              {item.name}
                            </h3>
                            <span dir="ltr" className="shrink-0 font-display text-xl font-semibold text-[#E5C878] tabular-nums">
                              {item.priceLabel}
                            </span>
                          </div>

                          {item.desc && (
                            <p className="mt-2 flex-1 text-xs leading-relaxed text-[#F4EBDA]/68">
                              {item.desc}
                            </p>
                          )}

                          {item.model3d && (
                            <button
                              type="button"
                              onClick={() => onInspect3d(item)}
                              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C9A84C]/45 bg-[#061A29]/60 py-2 font-ui text-[11px] font-medium uppercase tracking-[0.18em] text-[#F0D992] transition hover:border-[#E5C878] hover:bg-[#C9A84C] hover:text-[#061A29]"
                            >
                              <Box className="h-3.5 w-3.5" />
                              <span>{t.view3d}</span>
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Footnote on authentic pricing & delivery */}
        <div className="mt-16 rounded-2xl border border-[#C9A84C]/22 bg-[#082B45]/45 p-5 text-center text-xs text-[#F4EBDA]/70">
          <p>{t.authenticNote}</p>
          <p className="mt-1 text-[#C9A84C]">{t.addNote}</p>
        </div>
      </div>
    </main>
  );
}
