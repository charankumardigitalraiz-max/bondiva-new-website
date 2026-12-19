import React from 'react';
import { Phone, Video } from 'lucide-react';
import { HOSTS } from '../../data/mockData';
import type { CallMode, HostProfile } from '../../types';

interface CallExperienceSectionProps {
  onNavigate: (path: string) => void;
  onStartCall: (host: HostProfile, mode: CallMode) => void;
}

const STEPS = [
  { num: '01', title: 'Choose your way', desc: 'Start with a private chat, an audio call, or HD video.', arrow: '↘' },
  { num: '02', title: 'Find your moment', desc: "See who's online and choose the conversation that feels right.", arrow: '↘' },
  { num: '03', title: 'Talk, instantly', desc: 'Connect in a tap and enjoy a smoother, more personal call.', arrow: '✦' },
];

export const CallExperienceSection: React.FC<CallExperienceSectionProps> = ({
  onStartCall,
}) => {
  return (
    <section
      id="how-it-works"
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden bg-[#f1dfcb] py-16 lg:py-12"
    >
      <span className="pointer-events-none absolute -top-24 right-[4%] select-none font-display text-[220px] leading-none text-[#7c3157]/5 lg:text-[360px]">
        02
      </span>

      <div className="relative mx-auto grid w-full max-w-[1160px] items-center gap-12 px-8 lg:grid-cols-[1.03fr_0.97fr] lg:gap-16">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[1.7px] text-[#8b345a]">
            HOW CALLING WORKS
          </span>
          <h2 className="mt-4 max-w-[540px] font-display text-4xl font-normal leading-[1] tracking-[-2px] text-[#241723] sm:text-5xl lg:text-[62px]">
            From one tap to a <em className="not-italic text-[#a73163]">real conversation.</em>
          </h2>
          <p className="mt-4 max-w-[380px] text-sm leading-relaxed text-[#705d66]">
            No fuss, no long setup. Just pick how you&apos;d like to connect and be there.
          </p>

          <div className="relative mt-8 space-y-1">
            <div className="pointer-events-none absolute bottom-6 left-[21px] top-6 w-px bg-gradient-to-b from-[#b54975] to-[#bf9c79]" />
            {STEPS.map((s) => (
              <article
                key={s.num}
                className="relative grid grid-cols-[44px_1fr_25px] items-center gap-4 border-b border-[#715256]/15 px-2 py-4 transition hover:bg-[#fff3e5]/40 hover:pl-4"
              >
                <div className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-[#cf9caf] bg-[#f4e8d9] font-display text-xs text-[#98345e] shadow-[0_0_0_5px_#f1dfcb]">
                  {s.num}
                </div>
                <div>
                  <h3 className="font-display text-base font-normal text-[#371d2b]">{s.title}</h3>
                  <p className="mt-0.5 text-[11px] text-[#78666e]">{s.desc}</p>
                </div>
                <span className="text-center text-base text-[#a33a65]">{s.arrow}</span>
              </article>
            ))}
          </div>
        </div>

        <aside
          id="connect"
          className="relative overflow-hidden rounded-[7px_37px_7px_37px] border border-white/25 bg-[radial-gradient(ellipse_at_100%_100%,rgba(204,91,121,0.44),transparent_50%),radial-gradient(ellipse_at_0%_0%,#873561_0%,transparent_55%),linear-gradient(155deg,#3b102e,#210916_78%)] p-7 text-white shadow-[18px_18px_0_rgba(162,90,114,0.24),0_35px_70px_rgba(58,23,48,0.18)]"
        >
          <span className="absolute right-6 top-4 text-[8px] tracking-[1.6px] text-white/40">
            BONdiva / OPEN ROOM
          </span>
          <div className="mt-2 flex items-center justify-between gap-3">
            <div>
              <span className="text-[8px] font-bold tracking-[1.2px] text-[#ffc2d5]">
                YOUR NEXT CONVERSATION
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-normal">
                Quick-Connect <em className="not-italic text-[#ffa1bd]">Studio</em>
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#6be0b3]/30 bg-[#35c794]/10 px-2.5 py-1.5 text-[9px] text-[#b9ffdf]">
              <i className="inline-block h-1.5 w-1.5 rounded-full bg-[#39d99c]" /> Online now
            </span>
          </div>
          <p className="mt-3 text-xs text-[#dec6d3]">
            Audio &amp; HD video calls are available exclusively in the Bondiva mobile app.
          </p>

          <div className="mt-4 grid gap-2.5">
            {HOSTS.slice(0, 3).map((host, idx) => (
              <article
                key={host.id}
                className="flex items-center gap-2.5 rounded-[5px_15px_5px_15px] border border-white/15 bg-white/[0.05] p-3 backdrop-blur-md"
              >
                <div
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/45 font-display text-base ${
                    idx === 1
                      ? 'bg-gradient-to-br from-[#ecc8da] to-[#786293] text-white'
                      : idx === 2
                      ? 'bg-gradient-to-br from-[#f2d6aa] to-[#bd8065] text-white'
                      : 'bg-gradient-to-br from-[#ffc9c1] to-[#bd6687] text-[#4d1532]'
                  }`}
                >
                  {host.initials[0]}
                </div>
                <div className="min-w-0 flex-1">
                  <strong className="text-xs text-white">
                    {host.name.split(' ')[0]}{' '}
                    <span className="inline-grid h-3 w-3 place-items-center rounded-full bg-[#55d9aa] text-[8px] text-[#163f32]">
                      ✓
                    </span>
                  </strong>
                  <small className="mt-0.5 block truncate text-[9px] text-[#cbb7c5]">
                    {host.topic} <i className="not-italic text-[#f598b9]">·</i> {host.latencyMs} ms
                  </small>
                </div>
                <button
                  type="button"
                  onClick={() => onStartCall(host, 'audio')}
                  className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
                  aria-label={`Audio call ${host.name}`}
                >
                  <Phone className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onStartCall(host, 'video')}
                  className="grid h-8 w-8 place-items-center rounded-full border border-[#de6996] bg-[#bc3673] text-white transition hover:brightness-110"
                  aria-label={`Video call ${host.name}`}
                >
                  <Video className="h-3.5 w-3.5" />
                </button>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onStartCall(HOSTS[0], 'video')}
            className="mt-4 flex w-full items-center justify-center gap-3 rounded-[4px_16px_4px_16px] bg-[#f3c6d6] py-3.5 text-xs font-semibold text-[#451732] transition hover:bg-[#fff3f7]"
          >
            Get the mobile app to call <span>→</span>
          </button>
          <div className="mt-4 flex justify-between text-[9px] text-[#dbc3d1]">
            <span className="text-[#f1bbd0]">✦ Private by design</span>
            <span>18+ community</span>
          </div>
        </aside>
      </div>
    </section>
  );
};
