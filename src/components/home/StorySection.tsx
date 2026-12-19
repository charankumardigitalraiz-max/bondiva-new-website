import React from 'react';
import { Headphones, Heart, MessageCircle, Video } from 'lucide-react';

const MODES = [
  {
    num: '01',
    icon: MessageCircle,
    title: 'Say hello',
    desc: 'Private chat, at your own pace.',
  },
  {
    num: '02',
    icon: Headphones,
    title: 'Hear the moment',
    desc: 'Crystal-clear audio that feels close.',
  },
  {
    num: '03',
    icon: Video,
    title: 'See each other',
    desc: '1080p HD video, face to face.',
  },
];

export const StorySection: React.FC = () => {
  return (
    <section
      id="why-bondiva"
      className="relative overflow-hidden bg-gradient-to-br from-[#0f2930] via-[#173d46] to-[#0a1d22] py-20 text-white lg:py-24"
    >
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute -right-20 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#38b2ac]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#ef9d9d]/12 blur-[110px]" />

      <div className="relative mx-auto max-w-[1160px] px-8">
        {/* Top Row: Eyebrow + Heading + Sculptural Seal */}
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#8fe3da]/30 bg-white/[0.06] px-4 py-1.5 backdrop-blur-sm">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8fe3da]">
                The Bondiva Idea
              </span>
              <span className="h-3 w-px bg-white/25" />
              <span className="font-display text-[11px] font-bold tracking-widest text-white/75">
                01—03
              </span>
            </div>

            <h2 className="mt-5 font-display text-4xl font-normal leading-[1.06] tracking-[-1.6px] text-white sm:text-5xl">
              One app.{' '}
              <em className="not-italic text-[#ffd0c2]">Three ways to feel closer.</em>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#c9dfe2] sm:text-base">
              Bondiva brings private chat, audio calling, and HD video into one simple mobile-first experience. Start with a message, then choose the kind of conversation the moment calls for.
            </p>
          </div>

          {/* Sculptural Seal Stamp */}
          <div className="relative hidden h-40 w-40 shrink-0 flex-col items-center justify-center rounded-full border border-dashed border-[#8fe3da]/45 bg-white/[0.05] text-center shadow-[0_0_50px_rgba(56,178,172,0.22)] backdrop-blur-sm lg:flex">
            <span className="text-[8px] font-bold uppercase tracking-[0.22em] text-[#8fe3da]">
              Bondiva · Live
            </span>
            <div className="my-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#ffd0c2] to-[#e07a7a] text-[#0f2930] shadow-lg">
              <Heart className="h-5 w-5 fill-[#0f2930]" />
            </div>
            <span className="text-[9px] font-bold uppercase leading-tight tracking-[0.18em] text-white/85">
              Be Here
              <br />
              Together
            </span>
          </div>
        </div>

        {/* Bottom Row: 3 Evenly Aligned Mode Cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {MODES.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.num}
                className="group flex h-full flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#8fe3da]/50 hover:bg-white/[0.09]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#8fe3da]/15 text-[#8fe3da] ring-1 ring-[#8fe3da]/25 transition group-hover:bg-[#8fe3da] group-hover:text-[#0f2930]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-sm font-bold tracking-widest text-white/40 transition group-hover:text-[#ffd0c2]">
                    {m.num}
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="font-display text-xl font-normal text-white">{m.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#b8d3d7]">{m.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
