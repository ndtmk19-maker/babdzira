import { QrCode, RotateCcw } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { COPY } from '../data/i18n';
import { Locale } from '../data/menuData';

interface FooterProps {
  locale: Locale;
  onNavigate: (target: 'home' | 'menu', hash?: string) => void;
  onReplayDoor: () => void;
  onOpenQR: () => void;
}

export function Footer({ locale, onNavigate, onReplayDoor, onOpenQR }: FooterProps) {
  const tf = COPY[locale].footer;
  const tn = COPY[locale].nav;

  return (
    <footer className="no-print relative overflow-hidden bg-[#04121D] pt-16 pb-10 text-[#F4EBDA]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-5 sea-wave-divider opacity-50" />
      <div className="pointer-events-none absolute inset-0 zellij-pattern opacity-25" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 border-b border-[#C9A84C]/20 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <img
                src="./images/babdzira-emblem.png"
                alt="Bab Dzira & Coffee"
                className="h-14 w-14 rounded-full"
              />
              <div>
                <p className="font-display text-2xl text-[#F4EBDA]">باب دزيرة كوفي</p>
                <p className="font-ui text-[10px] uppercase tracking-[0.34em] text-[#C9A84C]">
                  Bab Dzira &amp; Coffee
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F4EBDA]/68">
              {tf.baseline}
            </p>
            <p className="mt-2 font-ui text-[11px] text-[#C9A84C]/80">{tf.legalNote}</p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="font-ui text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C9A84C]">
              {tf.navTitle}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F4EBDA]/75">
              <li>
                <button type="button" onClick={() => onNavigate('home', '#story')} className="hover:text-[#E5C878]">
                  {tn.story}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('home', '#signatures')} className="hover:text-[#E5C878]">
                  {tn.signatures}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('menu')} className="hover:text-[#E5C878]">
                  {tn.menu}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('home', '#gallery')} className="hover:text-[#E5C878]">
                  {tn.gallery}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('home', '#visit')} className="hover:text-[#E5C878]">
                  {tn.visit}
                </button>
              </li>
            </ul>
          </div>

          {/* Actions & Socials */}
          <div className="md:col-span-4">
            <h4 className="font-ui text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C9A84C]">
              {BUSINESS_INFO.address.city}
            </h4>
            <p className="mt-3 text-sm text-[#F4EBDA]/75">
              {BUSINESS_INFO.address.street} · {BUSINESS_INFO.address.plusCode}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onReplayDoor}
                className="inline-flex items-center gap-2 rounded-full border border-[#C9A84C]/40 px-4 py-2 font-ui text-[10px] font-medium uppercase tracking-[0.18em] text-[#E5C878] transition hover:bg-[#C9A84C] hover:text-[#061A29]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{tn.replayDoor}</span>
              </button>
              <button
                type="button"
                onClick={onOpenQR}
                className="inline-flex items-center gap-2 rounded-full border border-[#C9A84C]/40 px-4 py-2 font-ui text-[10px] font-medium uppercase tracking-[0.18em] text-[#E5C878] transition hover:bg-[#C9A84C] hover:text-[#061A29]"
              >
                <QrCode className="h-3.5 w-3.5" />
                <span>{tn.qrMenu}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#F4EBDA]/50">
          <p>{tf.rights}</p>
          <div className="flex flex-wrap gap-4">
            {BUSINESS_INFO.socials.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E5C878]"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
