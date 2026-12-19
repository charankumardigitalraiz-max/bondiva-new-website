import React, { useEffect, useRef, useState } from 'react';
import { QrCode, Smartphone, X } from 'lucide-react';
import { Logo } from './Logo';

const ANDROID_PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.bondiva.app';

interface SectionTheme {
  buttonClass: string;
  subLabelClass: string;
  iconBgClass: string;
  badgeClass: string;
  ctaClass: string;
  qrColor: string;
}

const DEFAULT_THEME: SectionTheme = {
  buttonClass:
    'border-white/25 bg-gradient-to-r from-[#430d29] via-[#961c58] to-[#c02a6e] text-white shadow-[0_14px_35px_rgba(67,13,41,0.42)]',
  subLabelClass: 'text-[#ffd3e2]',
  iconBgClass: 'bg-white/15',
  badgeClass: 'bg-[#fdf1f5] text-[#961c58]',
  ctaClass: 'from-[#430d29] to-[#961c58] text-white',
  qrColor: '430d29',
};

const SECTION_THEMES: Record<string, SectionTheme> = {
  discover: {
    buttonClass:
      'border-[#ffd3e2]/70 bg-gradient-to-r from-[#fff5f8] to-[#ffd9e6] text-[#350a21] shadow-[0_14px_35px_rgba(0,0,0,0.45)]',
    subLabelClass: 'text-[#961c58]',
    iconBgClass: 'bg-[#961c58]/12',
    badgeClass: 'bg-[#fdf1f5] text-[#961c58]',
    ctaClass: 'from-[#430d29] to-[#961c58] text-white',
    qrColor: '430d29',
  },
  features: DEFAULT_THEME,
  'why-bondiva': {
    buttonClass:
      'border-[#8fe3da]/60 bg-gradient-to-r from-[#38b2ac] to-[#8fe3da] text-[#0a1d22] shadow-[0_14px_35px_rgba(10,29,34,0.45)]',
    subLabelClass: 'text-[#0f2930]',
    iconBgClass: 'bg-[#0a1d22]/12',
    badgeClass: 'bg-[#e6f7f5] text-[#0f4c4c]',
    ctaClass: 'from-[#0f2930] to-[#23696f] text-white',
    qrColor: '0f2930',
  },
  'how-it-works': {
    buttonClass:
      'border-[#cf9caf]/40 bg-gradient-to-r from-[#3b102e] to-[#98345e] text-white shadow-[0_14px_35px_rgba(59,16,46,0.35)]',
    subLabelClass: 'text-[#f3c6d6]',
    iconBgClass: 'bg-white/15',
    badgeClass: 'bg-[#f8e8ee] text-[#8b345a]',
    ctaClass: 'from-[#3b102e] to-[#98345e] text-white',
    qrColor: '3b102e',
  },
  mobile: {
    buttonClass:
      'border-white/25 bg-gradient-to-r from-[#241723] to-[#4a1332] text-white shadow-[0_14px_35px_rgba(36,23,35,0.4)]',
    subLabelClass: 'text-[#ffd0c2]',
    iconBgClass: 'bg-white/15',
    badgeClass: 'bg-[#fff0eb] text-[#b43c24]',
    ctaClass: 'from-[#241723] to-[#a52b62] text-white',
    qrColor: '241723',
  },
  'download-app': DEFAULT_THEME,
  safety: {
    buttonClass:
      'border-white/25 bg-gradient-to-r from-[#3e153f] to-[#772447] text-white shadow-[0_14px_35px_rgba(62,21,63,0.4)]',
    subLabelClass: 'text-[#f4c1d6]',
    iconBgClass: 'bg-white/15',
    badgeClass: 'bg-[#f2ebf9] text-[#573957]',
    ctaClass: 'from-[#3e153f] to-[#772447] text-white',
    qrColor: '3e153f',
  },
  questions: {
    buttonClass:
      'border-white/25 bg-gradient-to-r from-[#961c58] to-[#a62962] text-white shadow-[0_14px_35px_rgba(150,28,88,0.38)]',
    subLabelClass: 'text-[#ffd3e2]',
    iconBgClass: 'bg-white/15',
    badgeClass: 'bg-[#fdf1f5] text-[#961c58]',
    ctaClass: 'from-[#961c58] to-[#430d29] text-white',
    qrColor: '430d29',
  },
};

const SECTION_IDS = Object.keys(SECTION_THEMES);

export const FloatingQrButton: React.FC = () => {
  const [open, setOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [activeSection, setActiveSection] = useState<string>('discover');
  const containerRef = useRef<HTMLDivElement>(null);

  const theme = SECTION_THEMES[activeSection] ?? DEFAULT_THEME;
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=8&color=${theme.qrColor}&bgcolor=ffffff&data=${encodeURIComponent(
    ANDROID_PLAY_STORE_URL
  )}`;

  useEffect(() => {
    const updateActiveSection = () => {
      const probeY = window.innerHeight - 64;
      let matched = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          matched = id;
          break;
        }
      }
      setActiveSection(matched || 'default');
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    window.addEventListener('popstate', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
      window.removeEventListener('popstate', updateActiveSection);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onMouseDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onMouseDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Floating QR Popover — no backdrop overlay */}
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Scan QR code to download Bondiva mobile app"
          className="relative w-[232px] max-w-[calc(100vw-3rem)] animate-pop-in overflow-hidden rounded-3xl border border-[#EF9D9D]/40 bg-white p-4 text-center shadow-[0_24px_60px_-14px_rgba(36,23,35,0.32)]"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close QR code popup"
            className="absolute right-2.5 top-2.5 rounded-full p-1.5 text-[#746a77] transition hover:bg-[#FFF8F8] hover:text-[#430d29]"
          >
            <X className="h-3.5 w-3.5" />
          </button>

          <div className="flex justify-center">
            <Logo />
          </div>

          <div
            className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] transition-colors duration-300 ${theme.badgeClass}`}
          >
            <Smartphone className="h-2.5 w-2.5" />
            Google Play · Android
          </div>

          {/* Compact Direct Android QR Code */}
          <div className="mx-auto mt-3 w-fit rounded-2xl border-2 border-dashed border-[#EF9D9D]/70 bg-[#FFF8F8] p-2">
            <img
              src={qrImageUrl}
              alt="Scan to download Bondiva on Google Play"
              width={128}
              height={128}
              className="h-[128px] w-[128px] rounded-xl bg-white object-contain"
            />
          </div>

          <p className="mt-2.5 text-[11px] leading-relaxed text-[#64748B]">
            Scan to open <strong className="text-[#241723]">Bondiva</strong> on Google Play.
          </p>
        </div>
      )}

      {/* Floating Action Button — shown only when QR card is closed */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Show app download QR code"
          aria-expanded={false}
          className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#EF9D9D]/60 sm:px-5 sm:py-3.5 ${theme.buttonClass}`}
        >
          <span
            className={`grid h-8 w-8 place-items-center rounded-full backdrop-blur-sm transition-colors duration-300 ${theme.iconBgClass}`}
          >
            <QrCode className="h-4 w-4" />
          </span>
          <span className="hidden text-left sm:block">
            <span
              className={`block text-[9px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${theme.subLabelClass}`}
            >
              Get the app
            </span>
            <span className="block text-xs font-bold leading-tight">Scan QR Code</span>
          </span>
        </button>
      )}
    </div>
  );
};
