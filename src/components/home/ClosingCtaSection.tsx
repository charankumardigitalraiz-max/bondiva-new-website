import React from 'react';

interface ClosingCtaSectionProps {
  onNavigate: (path: string) => void;
}

export const ClosingCtaSection: React.FC<ClosingCtaSectionProps> = ({ onNavigate }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#430d29] via-[#961c58] to-[#ec4646] py-16 text-white">
      <div className="relative mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-6 px-8 sm:flex-row sm:items-center">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[1.8px] text-rose-100">
            Whenever You&apos;re Ready
          </span>
          <h2 className="mt-2 font-display text-3xl font-normal tracking-[-1px] text-white sm:text-4xl">
            Make this a moment <em className="not-italic text-[#ffd3e2]">you share.</em>
          </h2>
          <p className="mt-2 text-sm text-white/85">
            Start with a message. Stay for the conversation.
          </p>
        </div>

        <a
          href="/discover"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/discover');
          }}
          className="inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#961c58] shadow-xl transition hover:-translate-y-0.5"
        >
          Explore Bondiva <span>→</span>
        </a>
      </div>
    </section>
  );
};
