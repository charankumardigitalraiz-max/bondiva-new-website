import React from 'react';
import {
  ArrowRight,
  FileText,
  Scale,
  ShieldCheck,
  UserCheck,
  Users,
  KeyRound,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import {
  APP_NAME,
  DOMAIN,
  ENTITY_NAME,
  PolicyContactBlock,
  PolicyLayout,
} from '../components/PolicyLayout';

interface TermsPageProps {
  onNavigate: (path: string) => void;
}

const TERMS_HIGHLIGHTS = [
  {
    icon: UserCheck,
    badge: '18+ ADULTS',
    title: 'Eligibility Requirements',
    desc: 'You must be at least 18 years old and legally competent to enter into these terms and use our application.',
    iconClass: 'from-[#fd98aa] to-[#bd2f70]',
  },
  {
    icon: Users,
    badge: 'CONDUCT',
    title: 'Community Code of Conduct',
    desc: 'Harassment, hate speech, spam, non-consensual media sharing, and abusive audio/video behaviors are strictly banned.',
    iconClass: 'from-[#c276a3] to-[#6e2e69]',
  },
  {
    icon: KeyRound,
    badge: 'SECURITY',
    title: 'Account Security',
    desc: 'Users are responsible for maintaining the confidentiality of their phone login sessions, credentials, and profile accounts.',
    iconClass: 'from-[#38b2ac] to-[#0f4c4c]',
  },
  {
    icon: Scale,
    badge: 'FAIR USE',
    title: 'Fair Usage & Disclaimers',
    desc: 'Our voice calling, video communication channels, and live room features are provided on an "as is" and "as available" basis.',
    iconClass: 'from-[#ffd49c] to-[#d66a79]',
  },
];

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
  return (
    <PolicyLayout currentRoute="/terms-and-conditions" onNavigate={onNavigate}>
      <article className="mt-8 space-y-10">
        {/* Deep Plum Hero Banner */}
        <Reveal variant="up">
          <div className="relative overflow-hidden rounded-[2rem] bg-[radial-gradient(ellipse_60%_90%_at_90%_10%,rgba(176,34,103,0.4),transparent_65%),linear-gradient(125deg,#430d29_0%,#2c081b_55%,#17040e_100%)] p-8 text-white shadow-[0_24px_60px_-15px_rgba(67,13,41,0.35)] sm:p-10">
            <div className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full border border-[#f6a0c0]/15 shadow-[0_0_0_24px_rgba(246,160,192,0.04)]" />

            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#ffd3e2] backdrop-blur-sm">
                <FileText className="h-3.5 w-3.5 text-[#f6a0c0]" />
                Terms of Service
              </div>

              <h1 className="mt-4 font-display text-3xl font-normal leading-tight tracking-tight text-white sm:text-5xl">
                Terms &amp;{' '}
                <em className="not-italic text-[#f6a0c0]">Conditions.</em>
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-[#e9d8e2] sm:text-base">
                Please review the universal terms of service governing your use of {APP_NAME} operated by {ENTITY_NAME}.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-white/90">
                  <ShieldCheck className="h-3 w-3 text-emerald-300" />
                  18+ Eligibility
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-white/90">
                  <Users className="h-3 w-3 text-[#f6a0c0]" />
                  Respectful Community
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-white/90">
                  <Scale className="h-3 w-3 text-[#ffd0c2]" />
                  Fair Usage Policy
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4 Summary Pillars */}
        <Reveal>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#961c58]">
                Key Terms Overview
              </span>
              <h2 className="mt-1 font-display text-2xl font-normal text-[#241723] sm:text-3xl">
                Clear expectations for everyone on {APP_NAME}
              </h2>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {TERMS_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group flex flex-col justify-between rounded-3xl border border-[#efe2e8] bg-white p-6 shadow-[0_12px_32px_-14px_rgba(89,35,64,0.12)] transition duration-300 hover:-translate-y-1 hover:border-[#EF9D9D]/70 hover:shadow-[0_20px_42px_-14px_rgba(150,28,88,0.2)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br ${item.iconClass} text-white shadow-md transition group-hover:scale-105`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-[#FFF8F8] px-2.5 py-1 text-[9px] font-bold tracking-[0.1em] text-[#961c58] ring-1 ring-[#efe2e8]">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-[17px] font-normal text-[#241723]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#64748B]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Full Terms Card */}
        <Reveal variant="zoom">
          <div className="rounded-[2rem] border border-[#EF9D9D]/30 bg-white p-7 shadow-[0_18px_45px_-16px_rgba(89,35,64,0.12)] sm:p-9">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#961c58]">
                  Legal Agreement
                </span>
                <h2 className="mt-1 font-display text-2xl font-normal text-[#241723] sm:text-3xl">
                  Universal terms &amp; acceptable use
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/privacy-policy')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#961c58] transition hover:text-[#430d29]"
              >
                Read Privacy Policy
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {/* 01 */}
              <div className="flex gap-4 rounded-2xl border border-[#efe2e8] bg-[#FFF8F8] p-5 transition hover:border-[#EF9D9D]/70 sm:p-6">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#961c58] to-[#ec4646] font-display text-xs font-bold text-white shadow-sm">
                  01
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-normal text-[#241723]">
                    1. Agreement to Terms &amp; Applicable Scope
                  </h3>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#64748B]">
                    By accessing or using {APP_NAME} or {DOMAIN} operated by {ENTITY_NAME}, you agree to comply with and be bound by these Terms and Conditions. If you do not agree to all terms, you must not access or use any of our platforms.
                  </p>
                </div>
              </div>

              {/* 02 */}
              <div className="flex gap-4 rounded-2xl border border-[#efe2e8] bg-[#FFF8F8] p-5 transition hover:border-[#EF9D9D]/70 sm:p-6">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#961c58] to-[#ec4646] font-display text-xs font-bold text-white shadow-sm">
                  02
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-normal text-[#241723]">
                    2. User Eligibility &amp; Representation
                  </h3>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#64748B]">
                    You represent and warrant that you are at least 18 years of age. {APP_NAME} strictly prohibits registration or usage by anyone under 18. By using our services, you confirm that you have the right, authority, and legal capacity to enter into this agreement.
                  </p>
                </div>
              </div>

              {/* 03 */}
              <div className="flex gap-4 rounded-2xl border border-[#efe2e8] bg-[#FFF8F8] p-5 transition hover:border-[#EF9D9D]/70 sm:p-6">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#961c58] to-[#ec4646] font-display text-xs font-bold text-white shadow-sm">
                  03
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-normal text-[#241723]">
                    3. Acceptable Use &amp; Conduct
                  </h3>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#64748B]">
                    All users across {APP_NAME} must conduct themselves respectfully. The following behaviors are strictly forbidden and will result in immediate termination:
                  </p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 font-sans text-sm leading-relaxed text-[#64748B]">
                    <li>Posting, sharing, or transmitting abusive, defamatory, obscene, pornographic, or non-consensual content;</li>
                    <li>Any harassment, stalking, hate speech, bullying, extortion, or intimidation during chats, audio calls, or video rooms;</li>
                    <li>Any solicitation, unlawful commercial advertising, or fraudulent activity;</li>
                    <li>Impersonating another person or creating fake identities to mislead others;</li>
                    <li>Any behavior that endangers minors or violates child protection statutes (such violations will be immediately reported to law enforcement agencies).</li>
                  </ul>
                </div>
              </div>

              {/* 04 */}
              <div className="flex gap-4 rounded-2xl border border-[#efe2e8] bg-[#FFF8F8] p-5 transition hover:border-[#EF9D9D]/70 sm:p-6">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#961c58] to-[#ec4646] font-display text-xs font-bold text-white shadow-sm">
                  04
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-normal text-[#241723]">
                    4. Virtual Coins, In-App Purchases &amp; Recharges
                  </h3>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#64748B]">
                    Certain features within {APP_NAME} (such as gifts, private calling minutes, or premium memberships) may involve virtual credits or recharge packs. Virtual coins are non-transferable, possess no real-world currency value, and are final upon purchase unless required by statutory consumer law.
                  </p>
                </div>
              </div>

              {/* 05 */}
              <div className="flex gap-4 rounded-2xl border border-[#efe2e8] bg-[#FFF8F8] p-5 transition hover:border-[#EF9D9D]/70 sm:p-6">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#961c58] to-[#ec4646] font-display text-xs font-bold text-white shadow-sm">
                  05
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-normal text-[#241723]">
                    5. Intellectual Property Rights
                  </h3>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#64748B]">
                    All trademarks, software source code, branding, logos, domain names, UI designs, and audio-visual assets associated with {ENTITY_NAME} and {APP_NAME} are the exclusive property of {ENTITY_NAME} and its licensors. You may not copy, reverse engineer, or exploit any portion without explicit written permission.
                  </p>
                </div>
              </div>

              {/* 06 */}
              <div className="flex gap-4 rounded-2xl border border-[#efe2e8] bg-[#FFF8F8] p-5 transition hover:border-[#EF9D9D]/70 sm:p-6">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#961c58] to-[#ec4646] font-display text-xs font-bold text-white shadow-sm">
                  06
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-normal text-[#241723]">
                    6. Account Termination &amp; Suspension
                  </h3>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#64748B]">
                    We reserve the right to suspend, terminate, or ban accounts across {APP_NAME} or our web portals at our sole discretion, without prior notice, if you breach these terms or compromise community safety.
                  </p>
                </div>
              </div>

              {/* 07 */}
              <div className="flex gap-4 rounded-2xl border border-[#efe2e8] bg-[#FFF8F8] p-5 transition hover:border-[#EF9D9D]/70 sm:p-6">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#961c58] to-[#ec4646] font-display text-xs font-bold text-white shadow-sm">
                  07
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-normal text-[#241723]">
                    7. Contact &amp; Legal Notices
                  </h3>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#64748B]">
                    For legal inquiries, dispute notices, or terms clarification concerning {APP_NAME}:
                  </p>
                </div>
              </div>
            </div>

            <PolicyContactBlock label="Legal Notice Contact" />
          </div>
        </Reveal>
      </article>
    </PolicyLayout>
  );
};
