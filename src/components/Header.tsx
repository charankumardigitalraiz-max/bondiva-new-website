import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import type { CallMode, HostProfile } from '../types';
import { HOSTS } from '../data/mockData';

interface HeaderProps {
  pathname: string;
  onNavigate: (path: string) => void;
  onStartCall: (host: HostProfile, mode: CallMode) => void;
}

export const Header: React.FC<HeaderProps> = ({ pathname, onNavigate, onStartCall }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isHome = pathname === '/' || pathname === '';

  const go = (path: string) => {
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={
        isHome
          ? 'absolute inset-x-0 top-0 z-40 bg-transparent'
          : 'sticky top-0 z-40 border-b border-rose-100/80 bg-white/95 backdrop-blur-xl'
      }
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            go('/');
          }}
          aria-label="Bondiva Home"
        >
          <Logo light={isHome} />
        </a>

        <nav
          className={`hidden items-center gap-9 text-sm font-medium md:flex ${isHome ? 'text-white/85' : 'text-zinc-700'
            }`}
        >
          <a
            href="/discover"
            onClick={(e) => {
              e.preventDefault();
              go('/discover');
            }}
            className={`transition ${isHome ? 'hover:text-white' : 'hover:text-[#88134d]'
              } ${pathname === '/discover' ? 'font-bold text-[#88134d]' : ''}`}
          >
            Discover
          </a>
          <a
            href="/how-it-works"
            onClick={(e) => {
              e.preventDefault();
              go('/how-it-works');
            }}
            className={`transition ${isHome ? 'hover:text-white' : 'hover:text-[#88134d]'
              } ${pathname === '/how-it-works' ? 'font-bold text-[#88134d]' : ''}`}
          >
            How it works
          </a>
          <a
            href="/safety"
            onClick={(e) => {
              e.preventDefault();
              go('/safety');
            }}
            className={`transition ${isHome ? 'hover:text-white' : 'hover:text-[#88134d]'
              } ${pathname === '/safety' ? 'font-bold text-[#88134d]' : ''}`}
          >
            Safety
          </a>
        </nav>

        <button
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className={`rounded-xl border p-2 md:hidden ${isHome ? 'border-white/20 text-white' : 'border-zinc-200 text-zinc-700'
            }`}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-rose-100 bg-white px-6 py-5 text-zinc-800 shadow-xl md:hidden">
          <div className="flex flex-col gap-4 text-sm font-medium">
            <a href="/" onClick={(e) => { e.preventDefault(); go('/'); }}>
              Home
            </a>
            <a href="/discover" onClick={(e) => { e.preventDefault(); go('/discover'); }}>
              Discover
            </a>
            <a href="/how-it-works" onClick={(e) => { e.preventDefault(); go('/how-it-works'); }}>
              How it works
            </a>
            <a href="/safety" onClick={(e) => { e.preventDefault(); go('/safety'); }}>
              Safety
            </a>
            <a href="/child-safety" onClick={(e) => { e.preventDefault(); go('/child-safety'); }}>
              Child Safety Policy
            </a>
            <a href="/privacy-policy" onClick={(e) => { e.preventDefault(); go('/privacy-policy'); }}>
              Privacy Policy
            </a>
            <a href="/terms-and-conditions" onClick={(e) => { e.preventDefault(); go('/terms-and-conditions'); }}>
              Terms &amp; Conditions
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onStartCall(HOSTS[0], 'video');
              }}
              className="mt-2 rounded-full bg-[#88134d] py-2.5 text-xs font-semibold text-white"
            >
              Get the Mobile App
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
