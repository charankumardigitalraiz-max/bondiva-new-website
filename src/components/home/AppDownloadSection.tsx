import React from 'react';
import { CheckCircle2, ShieldCheck, Smartphone, Video } from 'lucide-react';
import { HOSTS } from '../../data/mockData';
import type { CallMode, HostProfile } from '../../types';

interface AppDownloadSectionProps {
  onStartCall: (host: HostProfile, mode: CallMode) => void;
}

export const AppDownloadSection: React.FC<AppDownloadSectionProps> = ({ onStartCall }) => {
  return (
    <section
      id="download-app"
      className="relative overflow-hidden bg-gradient-to-br from-[#FFF8F8] via-[#fdeef3] to-[#f8e1ea] py-20 lg:py-15"
    >
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#EF9D9D]/30 blur-[120px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#961c58]/10 blur-[110px]" />

      <div className="relative mx-auto grid max-w-[1160px] items-center gap-12 px-8 lg:grid-cols-12">
        {/* Left Copy & Store Buttons */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EF9D9D]/40 bg-white px-3.5 py-1.5 text-[10px] font-bold tracking-[0.16em] text-[#961c58] shadow-sm">
            <Smartphone className="h-3.5 w-3.5" />
            Mobile App Exclusive · 18+
          </div>

          <h2 className="mt-4 font-display text-4xl font-normal leading-[1.06] tracking-[-1.6px] text-[#241723] sm:text-5xl">
            Take Bondiva <em className="not-italic text-[#a62962]">wherever you go.</em>
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#64748B] sm:text-base">
            Audio calls, HD video calling, and private chat are available exclusively inside the Bondiva mobile app. Download the app to start real-time conversations in one tap.
          </p>

          {/* Store Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onStartCall(HOSTS[0], 'video')}
              className="inline-flex items-center gap-3 rounded-2xl bg-[#241723] px-5 py-3 text-left text-white shadow-[0_12px_28px_rgba(36,23,35,0.22)] transition hover:-translate-y-0.5 hover:bg-[#3a1630]"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 fill-current" aria-hidden="true">
                <path d="M3.6 2.2c-.3.3-.6.8-.6 1.5v16.6c0 .7.3 1.2.6 1.5l.1.1 9.3-9.3v-.2L3.7 2.1l-.1.1zm12.4 12.6-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1 .6 1 1.6 0 2.2l-3.7 2.1-.1-.1zm-3.2-3.2-9.2 9.2c.3.3.9.4 1.6 0l10.9-6.2-3.3-3zm3.3-3.2L5.2 2.2c-.7-.4-1.3-.3-1.6 0l9.2 9.2 3.3-3z" />
              </svg>
              <div>
                <span className="block text-[9px] uppercase tracking-wider text-white/70">
                  Get it on
                </span>
                <span className="block text-sm font-bold leading-tight">Google Play</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onStartCall(HOSTS[0], 'video')}
              className="inline-flex items-center gap-3 rounded-2xl border border-[#241723]/15 bg-white px-5 py-3 text-left text-[#241723] shadow-[0_12px_28px_rgba(89,35,64,0.08)] transition hover:-translate-y-0.5 hover:border-[#961c58]/40"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 fill-current" aria-hidden="true">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.83 1.14-1.98 1.01-3.12-.98.04-2.17.65-2.87 1.47-.63.72-1.18 1.9-1.03 3.01 1.1.08 2.21-.53 2.89-1.36" />
              </svg>
              <div>
                <span className="block text-[9px] uppercase tracking-wider text-[#64748B]">
                  Download on the
                </span>
                <span className="block text-sm font-bold leading-tight">App Store</span>
              </div>
            </button>
          </div>

          {/* Inline Default QR Code Card */}
          {/* <div className="mt-7 flex w-fit flex-wrap items-center gap-4 rounded-2xl border border-[#EF9D9D]/40 bg-white/90 p-3.5 shadow-[0_14px_34px_-12px_rgba(150,28,88,0.18)] backdrop-blur-md">
            <div className="rounded-xl border border-dashed border-[#EF9D9D]/70 bg-[#FFF8F8] p-1.5">
              <img
                src={qrUrl}
                alt={`Scan to download Bondiva on ${activeQr.label}`}
                width={96}
                height={96}
                className="h-24 w-24 rounded-lg bg-white object-contain"
              />
            </div>
            <div className="max-w-[190px]">
              <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#961c58]">
                <QrCode className="h-3.5 w-3.5" />
                Scan to Download
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                Point your phone camera to get Bondiva on {activeQr.label}.
              </p>
              <div className="mt-2.5 flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setQrPlatform('android')}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition ${
                    qrPlatform === 'android'
                      ? 'bg-[#961c58] text-white'
                      : 'bg-[#FFF8F8] text-[#64748B] hover:text-[#241723]'
                  }`}
                >
                  Android
                </button>
                <button
                  type="button"
                  onClick={() => setQrPlatform('ios')}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition ${
                    qrPlatform === 'ios'
                      ? 'bg-[#961c58] text-white'
                      : 'bg-[#FFF8F8] text-[#64748B] hover:text-[#241723]'
                  }`}
                >
                  iOS
                </button>
              </div>
            </div>
          </div> */}

          <div className="mt-7 flex flex-wrap items-center gap-5 text-xs font-medium text-[#64748B]">
            <span className="inline-flex items-center gap-1.5">
              <Video className="h-4 w-4 text-[#961c58]" />
              HD Audio &amp; Video
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Private Messaging
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#961c58]" />
              18+ Verified
            </span>
          </div>
        </div>

        {/* Right Phone Mockup Pair */}
        <div className="relative flex items-center justify-center lg:col-span-6 lg:justify-end">
          <div className="relative flex items-center justify-center py-4">
            <div className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-br from-[#EF9D9D]/40 to-[#961c58]/20 blur-2xl" />

            {/* Back Phone */}
            <div className="relative z-10 -mr-10 -mt-6 w-40 -rotate-6 overflow-hidden rounded-[2rem] border-[6px] border-[#1E293B] bg-[#1a0714] shadow-2xl sm:w-48">
              <img
                src="/home.jpg"
                alt="Bondiva mobile home screen"
                className="aspect-[9/19] w-full object-cover object-top"
              />
            </div>

            {/* Front Phone */}
            <div className="relative z-20 mt-8 w-44 rotate-3 overflow-hidden rounded-[2rem] border-[6px] border-[#1E293B] bg-[#1a0714] shadow-2xl sm:w-52">
              <img
                src="/video-call-person.jpg"
                alt="Live HD video call inside the Bondiva mobile app"
                className="aspect-[9/19] w-full object-cover object-top"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/25 bg-[#1a0714]/75 px-3 py-2 text-center text-[10px] font-semibold text-white backdrop-blur-md">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  1080p HD Video · Audio
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
