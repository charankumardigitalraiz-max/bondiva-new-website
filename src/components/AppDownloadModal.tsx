import React from 'react';
import { Smartphone, X } from 'lucide-react';
import { Logo } from './Logo';

interface AppDownloadModalProps {
  open: boolean;
  onClose: () => void;
}

export const AppDownloadModal: React.FC<AppDownloadModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17040e]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Download the Bondiva Mobile App"
    >
      <div className="relative w-full max-w-md animate-pop-in overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#430d29] via-[#2c081b] to-[#17040e] p-7 text-center text-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close download dialog"
          className="absolute right-4 top-4 rounded-full p-2 text-white/65 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto flex justify-center">
          <Logo light />
        </div>

        <div className="mx-auto mt-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#961c58]/60 text-[#ffd3e2] ring-1 ring-white/20">
          <Smartphone className="h-6 w-6" />
        </div>

        <h2 className="mt-4 font-display text-2xl font-normal text-white">
          Calls happen in the mobile app
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-white/75">
          Private audio calls and HD video calling are available exclusively inside the Bondiva mobile app. Download the app to start connecting.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href="#mobile"
            onClick={onClose}
            className="flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-xs font-bold text-[#2c081b] shadow-md transition hover:bg-[#fff0f5]"
          >
            <span>Google Play</span>
          </a>
          <a
            href="#mobile"
            onClick={onClose}
            className="flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-4 py-3 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            <span>App Store</span>
          </a>
        </div>

        <p className="mt-5 text-[11px] text-white/55">
          18+ only · ZUNO TEK SOLUTIONS PRIVATE LIMITED
        </p>
      </div>
    </div>
  );
};
