import { useEffect, useState } from 'react';
import { Menu, QrCode, X } from 'lucide-react';
import { COPY } from '../data/i18n';
import { Locale } from '../data/menuData';

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (l: Locale) => void;
  route: 'home' | 'menu';
  onNavigate: (target: 'home' | 'menu', hash?: string) => void;
  onOpenQR: () => void;
}

const LOCALES: { id: Locale; label: string }[] = [
  { id: 'fr', label: 'FR' },
  { id: 'ar', label: 'عربي' },
  { id: 'en', label: 'EN' },
];

export function Navbar({ locale, onLocaleChange, route, onNavigate, onOpenQR }: NavbarProps) {
  const t = COPY[locale].nav;
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: { label: string; route: 'home' | 'menu'; hash?: string }[] = [
    { label: t.story, route: 'home', hash: '#story' },
    { label: t.signatures, route: 'home', hash: '#signatures' },
    { label: t.menu, route: 'menu' },
    { label: t.experience, route: 'home', hash: '#experience' },
    { label: t.gallery, route: 'home', hash: '#gallery' },
    { label: t.visit, route: 'home', hash: '#visit' },
  ];

  const handleLink = (item: { route: 'home' | 'menu'; hash?: string }) => {
    setDrawerOpen(false);
    onNavigate(item.route, item.hash);
  };

  return (
    <>
      <header
        className={`no-print fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || route === 'menu'
            ? 'border-b border-[#C9A84C]/22 bg-[#061A29]/90 py-3 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.35)]'
            : 'bg-gradient-to-b from-[#04121D]/75 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          {/* Official Bab Dzira Medallion + Wordmark */}
          <button
            type="button"
            onClick={() => handleLink({ route: 'home' })}
            className="group flex items-center gap-3 text-start"
          >
            <img
              src="./images/babdzira-emblem.png"
              alt="Bab Dzira & Coffee"
              className="h-10 w-10 sm:h-11 sm:w-11 rounded-full transition-transform duration-500 group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg sm:text-xl font-semibold text-[#F4EBDA] tracking-wide">
                {locale === 'ar' ? 'باب دزيرة' : 'Bab Dzira'}
              </span>
              <span className="mt-0.5 font-ui text-[9px] uppercase tracking-[0.3em] text-[#C9A84C]">
                {locale === 'ar' ? 'كوفي · الجزائر' : 'Coffee · Alger'}
              </span>
            </div>
          </button>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => {
              const active = route === 'menu' && item.route === 'menu';
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLink(item)}
                  className={`relative font-ui text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
                    active ? 'text-[#E5C878]' : 'text-[#F4EBDA]/78 hover:text-[#E5C878]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1.5 start-0 h-px bg-[#C9A84C] transition-all duration-300 ${
                      active ? 'w-full' : 'w-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Utilities: Language Switcher + QR Menu + Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              role="group"
              aria-label="Language switcher"
              className="hidden sm:flex items-center rounded-full border border-[#C9A84C]/30 bg-[#082B45]/55 p-0.5 backdrop-blur-md"
            >
              {LOCALES.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => onLocaleChange(l.id)}
                  className={`rounded-full px-2.5 py-1 font-ui text-[10px] font-semibold tracking-wider transition-all ${
                    locale === l.id
                      ? 'bg-[#C9A84C] text-[#061A29]'
                      : 'text-[#F4EBDA]/75 hover:text-[#F0D992]'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenQR}
              title={t.qrMenu}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A84C]/45 bg-[#082B45]/60 px-3 py-1.5 font-ui text-[10px] font-medium uppercase tracking-[0.18em] text-[#E5C878] transition hover:border-[#F0D992] hover:bg-[#C9A84C] hover:text-[#061A29]"
            >
              <QrCode className="h-3.5 w-3.5" />
              <span className="hidden md:inline">{t.qrMenu}</span>
            </button>

            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[#C9A84C]/35 text-[#E5C878]"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#04121D]/97 px-6 py-6 backdrop-blur-xl lg:hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="./images/babdzira-emblem.png" alt="" className="h-10 w-10 rounded-full" />
              <span className="font-display text-xl text-[#F4EBDA]">Bab Dzira</span>
            </div>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A84C]/40 text-[#E5C878]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col gap-5 py-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLink(item)}
                className="text-start font-display text-3xl text-[#F4EBDA] transition hover:text-[#E5C878]"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-4 border-t border-[#C9A84C]/20 pt-5">
            <div className="flex items-center gap-2">
              {LOCALES.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => {
                    onLocaleChange(l.id);
                  }}
                  className={`flex-1 rounded-full border py-2 font-ui text-xs font-semibold ${
                    locale === l.id
                      ? 'border-[#C9A84C] bg-[#C9A84C] text-[#061A29]'
                      : 'border-[#C9A84C]/30 text-[#F4EBDA]/80'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
