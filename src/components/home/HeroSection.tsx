import React from 'react';
import { HOSTS } from '../../data/mockData';
import type { CallMode, HostProfile } from '../../types';
import { PhoneSimulatorWidget } from './PhoneSimulatorWidget';

interface HeroSectionProps {
  onStartCall: (host: HostProfile, mode: CallMode) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartCall }) => {
  return (
    <section
      id="discover"
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden bg-[radial-gradient(ellipse_48%_70%_at_83%_40%,rgba(147,21,80,0.3),transparent_68%),radial-gradient(ellipse_28%_50%_at_20%_85%,rgba(160,25,89,0.25),transparent_74%),linear-gradient(115deg,#430d29_0%,#2c081b_49%,#17040e_100%)] pb-14 pt-24 text-white lg:py-16 lg:pt-20"
    >
      {/* Subtle dotted grid overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#fff_0.65px,transparent_0.65px)] opacity-[0.065] [background-size:31px_31px]" />
      {/* Ambient orbital rings */}
      <div className="pointer-events-none absolute right-[9%] top-[18%] h-[390px] w-[390px] rounded-full border border-[#f68abb]/15 shadow-[0_0_0_38px_rgba(246,138,187,0.04),0_0_0_86px_rgba(246,138,187,0.03)]" />
      <div className="pointer-events-none absolute right-[15%] top-[24%] h-2 w-2 rounded-full bg-[#ff9fc4] shadow-[0_0_18px_5px_#ed619b]" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1160px] items-center gap-10 px-8 lg:grid-cols-[1.04fr_0.96fr]">
        <div className="max-w-[600px] animate-hero-up">
          <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[1.15px] text-[#ffd3e2]">
            <span className="inline-block h-2 w-2 rounded-full bg-[#39d99c] shadow-[0_0_0_4px_rgba(57,217,156,0.14)]" />
            A little closer, wherever you are
          </div>

          <h1 className="mt-5 font-display text-5xl font-normal leading-[1.04] tracking-[-2px] text-white sm:text-6xl lg:text-[68px]">
            A Better Way
            <span className="block text-[#f6a0c0]">To Connect.</span>
          </h1>

          <p className="mt-5 max-w-[490px] text-base leading-[1.7] text-[#e9d8e2] sm:text-[17px]">
            Bondiva brings private chat, crystal-clear audio calling, and interactive HD video sessions together in one mobile-first platform built by ZUNO TEK SOLUTIONS.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onStartCall(HOSTS[1], 'video')}
              className="inline-flex items-center gap-4 rounded-full bg-gradient-to-br from-[#ac286a] to-[#86164d] px-6 py-3.5 text-[13px] font-semibold text-white shadow-[0_12px_32px_rgba(173,35,100,0.28),inset_0_1px_rgba(255,255,255,0.22)] transition hover:-translate-y-0.5 hover:shadow-[0_15px_36px_rgba(173,35,100,0.4)]"
            >
              Start connecting <span className="text-base">→</span>
            </button>
            <a
              href="#features"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#faeaf1] transition hover:text-white"
            >
              Explore Bondiva <span className="text-base text-[#fb91b7]">↓</span>
            </a>
          </div>

          <div className="mt-7 flex items-center gap-6 border-t border-white/15 pt-5 text-white">
            <div>
              <h4 className="font-display text-xl font-bold">1.5B+</h4>
              <p className="text-[10px] text-[#dccbd6]">Call Minutes</p>
            </div>
            <div className="h-8 w-px bg-white/15" />
            <div>
              <h4 className="font-display text-xl font-bold">10M+</h4>
              <p className="text-[10px] text-[#dccbd6]">Connections</p>
            </div>
            <div className="h-8 w-px bg-white/15" />
            <div>
              <h4 className="font-display text-xl font-bold">50M+</h4>
              <p className="text-[10px] text-[#dccbd6]">Live Sessions</p>
            </div>
          </div>
        </div>

        {/* Right Interactive Call Simulator Widget */}
        <div className="relative flex h-[520px] items-center justify-center animate-hero-up [animation-delay:140ms] lg:h-[540px]">
          <div className="pointer-events-none absolute h-[380px] w-[380px] rounded-full border border-[#f5a2c1]/25 shadow-[0_0_0_25px_rgba(245,162,194,0.05),0_0_0_65px_rgba(245,162,194,0.03)]" />
          <div className="pointer-events-none absolute h-[180px] w-[430px] -rotate-[23deg] rounded-full border border-[#ffb0ce]/20" />
          <div className="pointer-events-none absolute h-[230px] w-[480px] rotate-[27deg] rounded-full border border-[#ffb0ce]/20" />

          <div className="animate-float">
            <PhoneSimulatorWidget />
          </div>

          <div className="absolute left-2 top-16 z-20 hidden items-center gap-2 rounded-full border border-white/25 bg-[#200b1e]/80 px-3 py-1.5 text-[9px] font-bold tracking-wider text-white backdrop-blur-md sm:inline-flex">
            <span className="text-[#f4a0be]">▣</span> TAP ACCEPT TO TRY
          </div>
          <div className="absolute bottom-16 right-0 z-20 hidden items-center gap-2 rounded-full border border-white/25 bg-[#200b1e]/80 px-3 py-1.5 text-[9px] font-bold tracking-wider text-white backdrop-blur-md sm:inline-flex">
            <span className="text-[#f4a0be]">◖</span> HD AUDIO &amp; VIDEO
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-6 flex w-full max-w-[1160px] justify-between px-8 text-[9px] tracking-[1.4px] text-[#d9c3cf]/65">
        <span>MADE FOR THE MOMENTS THAT MATTER</span>
        <span>CHAT · AUDIO · VIDEO</span>
      </div>
    </section>
  );
};
