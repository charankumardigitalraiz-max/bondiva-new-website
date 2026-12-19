import React, { useState } from 'react';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { Logo } from './Logo';

interface FooterProps {
  onNavigate: (path: string) => void;
}

const SECTION_LINKS = [
  { label: 'Home', id: 'discover' },
  { label: 'Features', id: 'features' },
  { label: 'The Bondiva Idea', id: 'why-bondiva' },
  { label: 'How It Works', id: 'how-it-works' },
  { label: 'Mobile App', id: 'mobile' },
  { label: 'Safety', id: 'safety' },
  { label: 'Community & Child Safety', id: 'community-safety' },
  { label: 'FAQ', id: 'questions' },
];

const POLICY_LINKS = [
  { label: 'Discover Hosts', path: '/discover' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'Safety Guidelines', path: '/safety' },
  { label: 'Child Safety Policy', path: '/child-safety' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setSubscribed(true);
    setEmailInput('');
  };

  const handleSectionClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (window.location.pathname !== '/') {
      onNavigate('/');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-[radial-gradient(ellipse_at_90%_0%,rgba(150,28,88,0.35),transparent_48%),linear-gradient(115deg,#210818,#14050e)] pb-8 pt-16 text-white">
      <div className="pointer-events-none absolute -bottom-48 -right-40 h-80 w-80 rounded-full border border-[#ffc0d0]/10 shadow-[0_0_0_28px_rgba(255,192,208,0.03),0_0_0_64px_rgba(255,192,208,0.02)]" />

      <div className="relative mx-auto grid max-w-[1160px] gap-12 px-8 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.95fr_0.95fr_1.25fr]">
        {/* Brand & Contact */}
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-[#d9c4d1]">
            Private chat, crystal-clear audio calls, and HD video calling — available exclusively in the Bondiva mobile app.
          </p>

          <div className="mt-5 flex flex-col gap-2.5 text-[12.5px] font-medium text-[#f2dce7]">
            <a
              href="mailto:info@zunoteksolutions.com"
              className="inline-flex items-center gap-2.5 transition hover:text-[#ffb4cf]"
            >
              <Mail className="h-4 w-4 text-[#f6a0c0]" />
              info@zunoteksolutions.com
            </a>
            <a
              href="tel:9392687504"
              className="inline-flex items-center gap-2.5 transition hover:text-[#ffb4cf]"
            >
              <Phone className="h-4 w-4 text-[#f6a0c0]" />
              9392687504
            </a>
          </div>
        </div>

        {/* All Home Section Links */}
        <div>
          <h4 className="font-display text-sm font-normal tracking-wide text-[#ffe6ef]">
            Explore
          </h4>
          <ul className="mt-4 space-y-2.5 text-[13px] text-[#cbb8c7]">
            {SECTION_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`/#${link.id}`}
                  onClick={(e) => handleSectionClick(e, link.id)}
                  className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-[#ffb4cf]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Policies & Pages */}
        <div>
          <h4 className="font-display text-sm font-normal tracking-wide text-[#ffe6ef]">
            Good to know
          </h4>
          <ul className="mt-4 space-y-2.5 text-[13px] text-[#cbb8c7]">
            {POLICY_LINKS.map((link) => (
              <li key={link.path}>
                <a
                  href={link.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.path);
                  }}
                  className="inline-flex items-center gap-1.5 transition hover:translate-x-0.5 hover:text-[#ffb4cf]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-display text-sm font-normal tracking-wide text-[#ffe6ef]">
            A little news, now and then.
          </h4>
          <p className="mt-3 text-[13px] leading-relaxed text-[#cbb8c7]">
            Release notes and mobile app updates. Just the good stuff, never spam.
          </p>
          <form
            onSubmit={handleNewsletter}
            className="mt-4 flex items-center gap-1.5 rounded-full border border-white/25 bg-white/[0.07] p-1.5 backdrop-blur-sm"
          >
            <input
              type="email"
              required
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Your email address"
              className="min-w-0 flex-1 bg-transparent px-3.5 py-2 text-[12.5px] text-white placeholder:text-[#cbb5c4] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#ef9d9d] px-4 py-2 text-xs font-semibold text-[#321225] transition hover:bg-[#ffc1c1]"
            >
              {subscribed ? 'Saved' : 'Notify me'}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
          {subscribed && (
            <p className="mt-2.5 pl-3 text-[11px] text-[#9bf2c8]">
              Thanks — we&apos;ll keep you posted on new releases.
            </p>
          )}
        </div>
      </div>

      <div className="relative mx-auto mt-12 flex max-w-[1160px] flex-col items-start justify-between gap-3 border-t border-white/15 px-8 pt-6 text-xs text-[#bba6b6] sm:flex-row sm:items-center">
        <p>
          © 2027 Bondiva · ZUNO TEK SOLUTIONS PRIVATE LIMITED · Designed by{' '}
          <span className="font-medium text-white/90">DigitalRaiz Creative Solutions</span>
        </p>
        <p>Audio &amp; video calls available in the mobile app only · 18+</p>
      </div>
    </footer>
  );
};
