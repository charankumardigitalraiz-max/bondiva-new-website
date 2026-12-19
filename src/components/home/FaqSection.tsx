import React, { useState } from 'react';
import { ArrowUpRight, Plus, ShieldCheck, Smartphone } from 'lucide-react';

interface FaqSectionProps {
  onNavigate: (path: string) => void;
}

const HOME_FAQS = [
  {
    q: 'What is Bondiva?',
    a: 'Bondiva is a mobile-first experience for private chat, real-time audio calls, and HD video calls—all in one place.',
  },
  {
    q: 'Can I choose audio or video?',
    a: 'Yes. Inside the Bondiva mobile app, you can start with the mode that feels right, then switch between chat, audio, and video as your conversation unfolds.',
  },
  {
    q: 'Can I make audio or video calls from this website?',
    a: 'No. Audio and HD video calling are available exclusively inside the Bondiva mobile app. Use this website to explore features, review our safety standards, and stay updated on app releases.',
  },
  {
    q: 'How do I begin a conversation?',
    a: 'Download the Bondiva mobile app, complete your quick 18+ verified sign-in, and start with a simple hello.',
  },
  {
    q: 'Who is Bondiva for?',
    a: 'Bondiva is designed strictly for adults aged 18 and over who want a thoughtful, safe way to chat and connect through calls.',
  },
  {
    q: 'Where can I get the mobile app?',
    a: "App availability details are shared here as Bondiva's release information is finalized. Subscribe in the footer to receive updates.",
  },
];

export const FaqSection: React.FC<FaqSectionProps> = ({ onNavigate }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="questions"
      className="border-t border-[#EF9D9D]/20 bg-[#FFF8F8] py-16 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-[1160px] items-start gap-12 px-8 lg:grid-cols-12">
        {/* Left Column — Enriched Content */}
        <div className="lg:col-span-5">
          {/* <span className="text-[10px] font-bold uppercase tracking-[1.7px] text-[#961c58]">
            A Few Things Worth Knowing
          </span> */}
          <h2 className="mt-3 font-display text-4xl font-normal leading-[1.08] tracking-[-1.6px] text-[#241723] sm:text-5xl">
            Good questions.
            <br />
            <em className="not-italic text-[#a62962]">Clear answers.</em>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#786e79]">
            Here are a few quick notes about how Bondiva brings private chat, crystal-clear audio calls, and HD video together inside our mobile app — along with how we keep the community safe and verified for adults 18+.
          </p>

          {/* Helpful Summary Box */}
          <div className="mt-6 divide-y divide-[#f2e8ec] rounded-2xl border border-[#efe2e8] bg-white px-5 shadow-[0_8px_24px_rgba(89,35,64,0.04)]">
            <div className="flex items-start gap-3.5 py-4">
              <div className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#961c58]/10 text-[#961c58]">
                <Smartphone className="h-[18px] w-[18px]" />
              </div>
              <div>
                <p className="font-display text-[15px] font-normal leading-snug tracking-tight text-[#241723]">
                  Mobile app calling
                </p>
                <p className="mt-1 font-sans text-[13px] leading-relaxed text-[#64748B]">
                  Audio &amp; HD video calls are supported exclusively inside the Bondiva mobile app.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5 py-4">
              <div className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                <ShieldCheck className="h-[18px] w-[18px]" />
              </div>
              <div>
                <p className="font-display text-[15px] font-normal leading-snug tracking-tight text-[#241723]">
                  18+ verified &amp; protected
                </p>
                <p className="mt-1 font-sans text-[13px] leading-relaxed text-[#64748B]">
                  Strict child safety enforcement, encrypted streams, and 24/7 reporting tools.
                </p>
              </div>
            </div>
          </div>

          {/* Direct Support Row */}
          {/* <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-[#786e79]">
            <a
              href="mailto:info@zunoteksolutions.com"
              className="inline-flex items-center gap-1.5 transition hover:text-[#961c58]"
            >
              <Mail className="h-3.5 w-3.5 text-[#961c58]" />
              info@zunoteksolutions.com
            </a>
            <a
              href="tel:9392687504"
              className="inline-flex items-center gap-1.5 transition hover:text-[#961c58]"
            >
              <Phone className="h-3.5 w-3.5 text-[#961c58]" />
              9392687504
            </a>
          </div> */}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="/discover"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/discover');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#961c58] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#7a1647]"
            >
              Explore Bondiva
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="/safety"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/safety');
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#EF9D9D]/40 bg-white px-5 py-2.5 text-xs font-semibold text-[#241723] shadow-sm transition hover:border-[#961c58]/40 hover:text-[#961c58]"
            >
              Safety guidelines
            </a>
          </div>
        </div>

        {/* Right Accordion */}
        <div className="space-y-3 lg:col-span-7">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-[#efe2e8] bg-white shadow-[0_8px_24px_rgba(89,35,64,0.05)]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-sans text-sm font-semibold text-[#241723]"
                >
                  {item.q}
                  <Plus
                    className={`h-4 w-4 shrink-0 text-[#961c58] transition-transform duration-200 ${isOpen ? 'rotate-45' : ''
                      }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#efe2e8] px-6 py-4 text-sm leading-relaxed text-[#786e79]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
