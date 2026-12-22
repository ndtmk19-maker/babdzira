import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Printer, X } from 'lucide-react';
import { COPY } from '../data/i18n';
import { Locale } from '../data/menuData';

interface QRCodeModalProps {
  locale: Locale;
  onClose: () => void;
}

export function QRCodeModal({ locale, onClose }: QRCodeModalProps) {
  const t = COPY[locale].menu;
  const [dataUrl, setDataUrl] = useState('');
  const menuUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}#/menu`
      : 'https://babdzira.net/menu';

  useEffect(() => {
    QRCode.toDataURL(menuUrl, {
      width: 320,
      margin: 2,
      color: {
        dark: '#082B45',
        light: '#F4EBDA',
      },
    })
      .then(setDataUrl)
      .catch(() => {});
  }, [menuUrl]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#04121D]/88 p-4 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-[#C9A84C]/40 bg-[#F4EBDA] p-7 text-center text-[#082B45] shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="no-print absolute top-4 end-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#082B45]/20 text-[#082B45] transition hover:bg-[#082B45] hover:text-[#F4EBDA]"
        >
          <X className="h-4 w-4" />
        </button>

        <img
          src="./images/babdzira-emblem.png"
          alt="Bab Dzira & Coffee"
          className="mx-auto h-14 w-14 rounded-full"
        />
        <h3 className="mt-3 font-display text-3xl font-semibold text-[#082B45]">{t.qrTitle}</h3>
        <p className="mt-1.5 text-sm text-[#082B45]/72">{t.qrSubtitle}</p>

        <div className="mx-auto my-6 inline-block rounded-2xl border border-[#C9A84C]/45 bg-[#FAF6EE] p-3 shadow-inner">
          {dataUrl ? (
            <img src={dataUrl} alt="QR Code Menu Bab Dzira" className="h-56 w-56" />
          ) : (
            <div className="flex h-56 w-56 items-center justify-center text-xs text-[#082B45]/50">
              QR…
            </div>
          )}
        </div>

        <p className="font-ui text-[11px] text-[#082B45]/60 break-all">
          <span className="font-semibold">{t.directUrl}</span> {menuUrl}
        </p>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print mt-5 inline-flex items-center gap-2 rounded-full bg-[#082B45] px-6 py-2.5 font-ui text-xs font-medium uppercase tracking-[0.2em] text-[#F4EBDA] transition hover:bg-[#C9A84C] hover:text-[#061A29]"
        >
          <Printer className="h-3.5 w-3.5" />
          <span>{t.qrPrint}</span>
        </button>
      </div>
    </div>
  );
}
