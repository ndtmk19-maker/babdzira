import {
  AlertCircle,
  Bike,
  Calendar,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { COPY } from '../data/i18n';
import { Locale } from '../data/menuData';

interface VisitSectionProps {
  locale: Locale;
}

export function VisitSection({ locale }: VisitSectionProps) {
  const t = COPY[locale].visit;

  return (
    <section
      id="visit"
      className="relative overflow-hidden bg-[#F4EBDA] py-24 sm:py-32 text-[#082B45]"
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

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Verified Information Column */}
          <div className="space-y-6 lg:col-span-5">
            {/* Address */}
            <div className="rounded-2xl border border-[#082B45]/12 bg-[#FAF6EE] p-6 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#A5832F]">
                <MapPin className="h-4 w-4" />
                <h3 className="font-ui text-[11px] font-semibold uppercase tracking-[0.22em]">
                  {t.addressTitle}
                </h3>
              </div>
              <p className="mt-3 font-display text-2xl font-medium text-[#082B45]">
                {BUSINESS_INFO.address.street}
              </p>
              <p className="mt-1 text-sm text-[#082B45]/75">
                {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.country} ·{' '}
                <span className="font-medium">{BUSINESS_INFO.address.plusCode}</span>
              </p>
              <p className="mt-1.5 text-sm text-[#082B45]/68">
                {BUSINESS_INFO.address.landmark[locale]}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#082B45] px-5 py-2.5 font-ui text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4EBDA] transition hover:bg-[#C9A84C] hover:text-[#061A29]"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>{t.directionsBtn}</span>
                </a>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#082B45]/25 px-4 py-2.5 font-ui text-[11px] font-medium text-[#082B45] transition hover:border-[#C9A84C]"
                >
                  <span>{t.openMapBtn}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Hours (transparently noting conflicting public sources) */}
            <div className="rounded-2xl border border-[#C9A84C]/45 bg-[#FAF6EE] p-6 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#A5832F]">
                <Clock className="h-4 w-4" />
                <h3 className="font-ui text-[11px] font-semibold uppercase tracking-[0.22em]">
                  {t.hoursTitle}
                </h3>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#082B45]/70">{t.hoursNote}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {BUSINESS_INFO.hoursSources.map((src) => (
                  <li
                    key={src.source}
                    className="flex flex-wrap items-center justify-between gap-2 border-b border-[#082B45]/8 pb-2 last:border-none last:pb-0"
                  >
                    <span className="text-xs text-[#082B45]/62">{src.source}</span>
                    <span className="font-medium text-[#082B45]">{src.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact, Delivery & Official Socials */}
            <div className="rounded-2xl border border-[#082B45]/12 bg-[#FAF6EE] p-6 shadow-sm">
              <h3 className="font-ui text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A5832F]">
                {t.contactTitle}
              </h3>
              <div className="mt-4 space-y-3 text-sm text-[#082B45]/85">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#A5832F] shrink-0" />
                  <span>{BUSINESS_INFO.contactToConfirm.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#A5832F] shrink-0" />
                  <a
                    href={`mailto:${BUSINESS_INFO.contactToConfirm.emailFound}`}
                    className="underline decoration-[#C9A84C]/60 underline-offset-4 hover:text-[#A5832F]"
                  >
                    {BUSINESS_INFO.contactToConfirm.emailFound}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Bike className="h-4 w-4 text-[#A5832F] shrink-0" />
                  <span>
                    {t.deliveryLabel} <strong>{BUSINESS_INFO.delivery.join(' · ')}</strong>
                  </span>
                </div>
              </div>

              <div className="mt-6 border-t border-[#082B45]/10 pt-5">
                <p className="font-ui text-[10px] font-semibold uppercase tracking-[0.22em] text-[#082B45]/60">
                  {t.socialTitle}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {BUSINESS_INFO.socials.map((s) => (
                    <a
                      key={s.id}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#082B45]/18 bg-[#F4EBDA] px-3.5 py-1.5 font-ui text-xs font-medium text-[#082B45] transition hover:border-[#C9A84C] hover:bg-[#082B45] hover:text-[#F4EBDA]"
                    >
                      <span>{s.label}</span>
                      <ExternalLink className="h-3 w-3 opacity-60" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Map + Events honesty card */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="overflow-hidden rounded-[1.75rem] border border-[#082B45]/15 bg-[#082B45] shadow-[0_24px_60px_rgba(8,43,69,0.14)]">
              <div className="aspect-[16/10] min-h-[340px] w-full">
                <iframe
                  src={BUSINESS_INFO.googleMapsEmbedUrl}
                  title="Bab Dzira & Coffee — Google Maps"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Events honesty module */}
            <div className="rounded-2xl border border-[#082B45]/12 bg-[#FAF6EE] p-6">
              <div className="flex items-center gap-2.5 text-[#A5832F]">
                <Calendar className="h-4 w-4" />
                <h3 className="font-ui text-[11px] font-semibold uppercase tracking-[0.22em]">
                  {t.eventsTitle}
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#082B45]/75">{t.eventsBody}</p>
            </div>

            {/* Commercial proposal transparency checklist */}
            <div className="rounded-2xl border border-[#C9A84C]/45 bg-[#082B45] p-6 text-[#F4EBDA]">
              <div className="flex items-center gap-2.5 text-[#E5C878]">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <h3 className="font-ui text-[11px] font-semibold uppercase tracking-[0.22em]">
                  {t.checklistTitle}
                </h3>
              </div>
              <p className="mt-2 text-xs text-[#F4EBDA]/72">{t.checklistSubtitle}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-xs text-[#F4EBDA]/85">
                {BUSINESS_INFO.ownerChecklist[locale].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A84C]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
