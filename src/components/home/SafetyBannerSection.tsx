import React from 'react';
import { HOSTS } from '../../data/mockData';
import type { CallMode, HostProfile } from '../../types';

interface SafetyBannerSectionProps {
  onNavigate: (path: string) => void;
  onStartCall: (host: HostProfile, mode: CallMode) => void;
}

export const SafetyBannerSection: React.FC<SafetyBannerSectionProps> = ({
  onNavigate,
  onStartCall,
}) => {
  return (
    <section
      id="safety"
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden bg-[#d6c7e9] py-16 lg:py-12"
    >
      <div className="pointer-events-none absolute -left-[200px] top-4 h-[440px] w-[440px] rounded-full border border-[#fff9f3]/35 shadow-[0_0_0_28px_rgba(255,247,253,0.13),0_0_0_68px_rgba(255,247,253,0.08)]" />

      <div className="relative mx-auto w-full max-w-[1160px] px-8">
        <span className="mb-5 block text-[9px] font-bold uppercase tracking-[1.8px] text-[#573957]">
          04 / CARE IS PART OF THE CONNECTION
        </span>

        <div className="relative grid items-center gap-12 overflow-hidden rounded-[55px_7px_55px_7px] bg-gradient-to-br from-[#772447] via-[#3e153f] to-[#23102d] p-10 text-white shadow-[14px_14px_0_rgba(255,255,255,0.45),0_35px_80px_rgba(52,21,51,0.18)] lg:grid-cols-[1.06fr_0.94fr] lg:p-14">
          <div className="pointer-events-none absolute left-[38%] -top-[180px] h-[360px] w-[360px] rounded-full border border-[#f8bed0]/15" />

          <div className="relative z-10">
            <span className="inline-flex rounded-full border border-white/20 bg-white/[0.06] px-3 py-2 text-[9px] tracking-[1px] text-[#ffe0eb]">
              ✦ TRUST, SAFETY &amp; 18+ VERIFICATION
            </span>
            <h2 className="mt-5 font-display text-4xl font-normal leading-[1.02] tracking-[-2px] text-white sm:text-5xl lg:text-[56px]">
              Private by design.
              <br />
              <em className="not-italic text-[#ffb5c8]">Protected on every call.</em>
            </h2>
            <p className="mt-4 max-w-[390px] text-xs leading-relaxed text-[#e9cfdb] sm:text-sm">
              Conversations feel better when you can focus on the moment. We put thoughtful safety at the centre of Bondiva.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onStartCall(HOSTS[0], 'video')}
                className="inline-flex items-center gap-3 rounded-full bg-[#f49a8a] px-6 py-3 text-xs font-semibold text-[#3e1731] shadow-[0_12px_32px_rgba(20,7,17,0.22)] transition hover:-translate-y-0.5"
              >
                Download mobile app <span>→</span>
              </button>
              <a
                href="/safety"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/safety');
                }}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#ffe7ef] hover:text-white"
              >
                Read safety guidelines <span className="text-[#ffb6ca]">↗</span>
              </a>
            </div>
          </div>

          <div className="relative z-10 grid gap-3">
            {[
              { title: 'Privacy comes first', desc: 'Designed with private moments in mind' },
              { title: 'Strict 18+ verified', desc: 'Age-conscious safeguards throughout' },
              { title: '24/7 safety team', desc: 'Support is part of the experience' },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-3 rounded-[4px_15px_4px_15px] border border-white/20 bg-[#fff9f2]/[0.08] p-4 backdrop-blur-md"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#b8f2d7]/15 text-sm text-[#9bf2c8]">
                  ✓
                </span>
                <div className="flex-1">
                  <strong className="block text-xs text-white">{item.title}</strong>
                  <small className="mt-0.5 block text-[10px] text-[#e4cbd8]">{item.desc}</small>
                </div>
                <span className="text-sm text-[#ffb2cb]">↗</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
