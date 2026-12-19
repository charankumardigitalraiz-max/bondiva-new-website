import React, { useState } from 'react';
import {
  Globe,
  Lock,
  Mic,
  MicOff,
  MonitorUp,
  PhoneCall,
  ShieldCheck,
  Video,
  VideoOff,
  Zap,
} from 'lucide-react';
import { HOSTS } from '../../data/mockData';
import type { CallMode, HostProfile } from '../../types';

interface FeaturesSectionProps {
  onNavigate: (path: string) => void;
  onStartCall: (host: HostProfile, mode: CallMode) => void;
  onToast: (message: string) => void;
}

const LEFT_FEATURES = [
  {
    icon: Video,
    badge: '1080P · 4K READY',
    title: 'HD, beautifully clear',
    desc: 'See expressions and little details in vivid high definition.',
    color: 'from-[#fd98aa] to-[#bd2f70]',
  },
  {
    icon: Mic,
    badge: 'SPATIAL CRYSTAL AUDIO',
    title: 'Audio that feels close',
    desc: 'Natural, spatial sound brings every conversation to life.',
    color: 'from-[#c276a3] to-[#6e2e69]',
  },
  {
    icon: ShieldCheck,
    badge: 'SMART NOISE CONTROL',
    title: 'AI noise suppression',
    desc: 'Thoughtful noise suppression keeps the focus on your voice.',
    color: 'from-[#ffd49c] to-[#d66a79]',
  },
];

const RIGHT_FEATURES = [
  {
    icon: Lock,
    badge: 'PRIVACY FIRST',
    title: 'End-to-end encrypted',
    desc: 'Private conversations are at the heart of the experience.',
    color: 'from-[#ffd49c] to-[#d66a79]',
  },
  {
    icon: Globe,
    badge: 'LOW-LATENCY ROUTING',
    title: 'Global edge network',
    desc: 'Smart routing helps keep calls smooth as life moves around.',
    color: 'from-[#fd98aa] to-[#bd2f70]',
  },
  {
    icon: Zap,
    badge: 'CHAT · VOICE · VIDEO',
    title: 'One-tap switching',
    desc: 'Move from a quick chat to voice or video in a heartbeat.',
    color: 'from-[#c276a3] to-[#6e2e69]',
  },
];

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({
  onNavigate,
  onStartCall,
  onToast,
}) => {
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [sharing, setSharing] = useState(false);

  return (
    <section
      id="features"
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden bg-[radial-gradient(ellipse_55%_60%_at_50%_45%,#ffe4ec_0%,transparent_70%),linear-gradient(180deg,#fffafa_0%,#fdf1f5_60%,#fff8fa_100%)] py-16 text-[#241723] lg:py-12"
    >
      <div className="pointer-events-none absolute -left-[340px] top-[280px] h-[540px] w-[540px] rounded-full border border-[#961c58]/10" />
      <div className="pointer-events-none absolute -right-[380px] top-[180px] h-[640px] w-[640px] rounded-full border border-[#961c58]/10" />

      <div className="relative mx-auto w-full max-w-[1160px] px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[1.7px] text-[#961c58]">
              01 / The Feeling · Built for Real-Time Calling
            </span>
            <h2 className="mt-3 font-display text-4xl font-normal leading-[1.03] tracking-[-2px] text-[#241723] sm:text-5xl lg:text-[58px]">
              Every hello, <em className="not-italic text-[#a62962]">in its best light.</em>
            </h2>
            <p className="mt-2 max-w-[400px] text-sm leading-relaxed text-[#746a77]">
              Small details make a big difference. Stay present with the people on the other side.
            </p>
          </div>
          <a
            href="/discover"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/discover');
            }}
            className="inline-flex items-center gap-2 whitespace-nowrap border-b border-[#bb5c85]/60 pb-2 text-xs font-semibold text-[#4c1938] transition hover:text-[#961c58]"
          >
            Explore the call experience <span className="text-[#a32960]">↗</span>
          </a>
        </div>

        <div className="mt-10 grid items-center gap-6 lg:grid-cols-[1fr_minmax(280px,0.92fr)_1fr]">
          {/* Left Stack */}
          <div className="grid gap-3.5">
            {LEFT_FEATURES.map((f, idx) => {
              const Icon = f.icon;
              return (
                <article
                  key={f.title}
                  className={`flex items-start gap-3.5 rounded-[19px] rounded-bl-[5px] border border-white bg-white/85 p-4 shadow-[0_12px_32px_rgba(89,35,64,0.07)] backdrop-blur-md transition hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(89,35,64,0.12)] ${
                    idx === 1 ? 'lg:ml-5' : idx === 2 ? 'lg:ml-2' : ''
                  }`}
                >
                  <div
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${f.color} text-white shadow-md`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-sans text-[13px] font-semibold text-[#241723]">{f.title}</h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#746a77]">{f.desc}</p>
                    <span className="mt-2 block text-[8px] font-bold tracking-[1px] text-[#a24470]">
                      {f.badge}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Center Unique Frosted Call Stage */}
          <div className="relative mx-auto flex h-[390px] w-full max-w-[305px] items-center justify-center">
            {/* Soft outer concentric halo */}
            <div className="pointer-events-none absolute -inset-3 rounded-[44px] border border-[#961c58]/15" />

            <div className="relative h-full w-full overflow-hidden rounded-[36px] border-[6px] border-white bg-[#2c0e21] shadow-[0_28px_70px_-15px_rgba(150,28,88,0.32)]">
              <img
                src="/video-call-person.jpg"
                alt="Friendly woman waving on a live Bondiva HD video call"
                className={`h-full w-full object-cover object-top transition duration-300 ${
                  videoOn ? 'opacity-100' : 'scale-105 opacity-25 blur-md'
                }`}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#2b091c]/45 via-transparent to-[#1a0512]/90" />

              {/* Top bar: Live pill + PiP self view */}
              <div className="absolute inset-x-4 top-4 flex items-start justify-between">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#1d071a]/75 px-3 py-1.5 text-[9px] font-bold tracking-[0.7px] text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#39d99c]" />
                  {videoOn ? 'LIVE · HD' : 'AUDIO ONLY'}
                </div>

                {/* Self-View PiP Card */}
                <div className="flex h-16 w-12 flex-col items-center justify-center rounded-2xl border border-white/45 bg-gradient-to-br from-[#a82064] to-[#430d29] text-white shadow-lg">
                  <span className="font-display text-sm font-bold">Y</span>
                  <span className="text-[7px] text-white/75">You</span>
                </div>
              </div>

              {/* Audio Waveform Pill when Mic is On */}
              <div className="absolute bottom-[78px] inset-x-5 flex items-end justify-between text-white">
                <div>
                  <span className="block font-display text-xl leading-tight">
                    Lovely to see you.
                  </span>
                  <small className="mt-1 block text-[10px] text-[#f3dce6]">
                    00:24:18 <b className="px-1 text-[#ff9fc4]">•</b> Bondiva {sharing ? 'Screen Share' : 'HD Call'}
                  </small>
                </div>

                {micOn && (
                  <div className="flex h-6 items-end gap-0.5 rounded-full bg-white/15 px-2 py-1 backdrop-blur-sm" aria-hidden="true">
                    <span className="h-2.5 w-0.5 animate-pulse rounded-full bg-[#39d99c]" />
                    <span className="h-4 w-0.5 animate-pulse rounded-full bg-white [animation-delay:120ms]" />
                    <span className="h-3 w-0.5 animate-pulse rounded-full bg-[#ff9fc4] [animation-delay:240ms]" />
                    <span className="h-4 w-0.5 animate-pulse rounded-full bg-white [animation-delay:80ms]" />
                  </div>
                )}
              </div>

              {/* Bottom Glass Control Dock */}
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/25 bg-[#1d0b19]/80 px-3 py-2 shadow-xl backdrop-blur-xl">
                <button
                  type="button"
                  onClick={() => {
                    setMicOn((prev) => !prev);
                    onToast(micOn ? 'Microphone muted in preview' : 'Microphone unmuted in preview');
                  }}
                  className={`grid h-9 w-9 place-items-center rounded-full transition ${
                    micOn ? 'bg-white/20 text-white hover:bg-white/30' : 'bg-rose-500/80 text-white'
                  }`}
                  aria-label="Toggle microphone"
                >
                  {micOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setVideoOn((prev) => !prev);
                    onToast(videoOn ? 'Switched to audio-only preview' : 'HD video enabled in preview');
                  }}
                  className={`grid h-9 w-9 place-items-center rounded-full transition ${
                    videoOn ? 'bg-white/20 text-white hover:bg-white/30' : 'bg-rose-500/80 text-white'
                  }`}
                  aria-label="Toggle video"
                >
                  {videoOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSharing((prev) => !prev);
                    onToast(sharing ? 'Screen share stopped' : 'Screen share active in preview');
                  }}
                  className={`grid h-9 w-9 place-items-center rounded-full transition ${
                    sharing ? 'bg-emerald-500 text-white' : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                  aria-label="Share screen"
                >
                  <MonitorUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onStartCall(HOSTS[0], 'video')}
                  className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#ff5a5f] to-[#ec4646] text-white shadow-lg transition hover:scale-105"
                  aria-label="Start live demo call"
                >
                  <PhoneCall className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Stack */}
          <div className="grid gap-3.5">
            {RIGHT_FEATURES.map((f, idx) => {
              const Icon = f.icon;
              return (
                <article
                  key={f.title}
                  className={`flex items-start gap-3.5 rounded-[19px] rounded-br-[5px] border border-white bg-white/85 p-4 shadow-[0_12px_32px_rgba(89,35,64,0.07)] backdrop-blur-md transition hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(89,35,64,0.12)] ${
                    idx === 1 ? 'lg:mr-5' : idx === 2 ? 'lg:ml-3' : ''
                  }`}
                >
                  <div
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${f.color} text-white shadow-md`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-sans text-[13px] font-semibold text-[#241723]">{f.title}</h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#746a77]">{f.desc}</p>
                    <span className="mt-2 block text-[8px] font-bold tracking-[1px] text-[#a24470]">
                      {f.badge}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
