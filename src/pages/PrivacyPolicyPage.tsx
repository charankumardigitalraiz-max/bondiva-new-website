import React from 'react';
import {
  ArrowRight,
  Database,
  EyeOff,
  Lock,
  ShieldCheck,
  SlidersHorizontal,
  UserCog,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import {
  APP_NAME,
  DOMAIN,
  ENTITY_NAME,
  PolicyContactBlock,
  PolicyLayout,
} from '../components/PolicyLayout';

interface PrivacyPolicyPageProps {
  onNavigate: (path: string) => void;
}

const PRIVACY_HIGHLIGHTS = [
  {
    icon: Lock,
    badge: 'TLS & AES-256',
    title: 'Data Encryption',
    desc: 'Industry-standard TLS encryption in transit and AES-256 at rest safeguard your personal information across all our applications.',
    iconClass: 'from-[#38b2ac] to-[#0f4c4c]',
  },
  {
    icon: SlidersHorizontal,
    badge: 'CONTROL',
    title: 'Privacy By Design',
    desc: 'You control what is shared. We give you granular settings over profile visibility, audio/video settings, and communications.',
    iconClass: 'from-[#fd98aa] to-[#bd2f70]',
  },
  {
    icon: EyeOff,
    badge: 'NO SELLING',
    title: 'No Data Brokering',
    desc: 'We never sell or rent your personal information to third-party data brokers or advertisers across any of our platforms.',
    iconClass: 'from-[#c276a3] to-[#6e2e69]',
  },
  {
    icon: UserCog,
    badge: 'YOUR RIGHTS',
    title: 'Your Rights & Access',
    desc: 'You can request data export, modification, or account deletion across our application at any time.',
    iconClass: 'from-[#ffd49c] to-[#d66a79]',
  },
];

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  return (
    <PolicyLayout currentRoute="/privacy-policy" onNavigate={onNavigate}>
      <article className="mt-8 space-y-10">
        {/* Deep Plum Hero Banner */}
        <Reveal variant="up">
          <div className="relative overflow-hidden rounded-[2rem] bg-[radial-gradient(ellipse_60%_90%_at_90%_10%,rgba(176,34,103,0.4),transparent_65%),linear-gradient(125deg,#430d29_0%,#2c081b_55%,#17040e_100%)] p-8 text-white shadow-[0_24px_60px_-15px_rgba(67,13,41,0.35)] sm:p-10">
            <div className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full border border-[#f6a0c0]/15 shadow-[0_0_0_24px_rgba(246,160,192,0.04)]" />

            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#ffd3e2] backdrop-blur-sm">
                <Lock className="h-3.5 w-3.5 text-emerald-300" />
                Last updated: November 2026
              </div>

              <h1 className="mt-4 font-display text-3xl font-normal leading-tight tracking-tight text-white sm:text-5xl">
                Privacy{' '}
                <em className="not-italic text-[#f6a0c0]">Policy.</em>
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-[#e9d8e2] sm:text-base">
                This Privacy Policy applies universally to all software, mobile applications, websites, audio/video rooms, APIs, and digital services operated by {ENTITY_NAME} for {APP_NAME}.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-emerald-200">
                  <ShieldCheck className="h-3 w-3 text-emerald-300" />
                  Encrypted in Transit &amp; Rest
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-white/90">
                  <EyeOff className="h-3 w-3 text-[#f6a0c0]" />
                  No Data Selling
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-white/90">
                  <Database className="h-3 w-3 text-[#ffd0c2]" />
                  Full Deletion Rights
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4 Privacy Pillars */}
        <Reveal>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#961c58]">
                Data Protection Summary
              </span>
              <h2 className="mt-1 font-display text-2xl font-normal text-[#241723] sm:text-3xl">
                Built around privacy from day one
              </h2>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {PRIVACY_HIGHLIGHTS.map((item) => {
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

        {/* Full Legal Clauses */}
        <Reveal variant="zoom">
          <div className="rounded-[2rem] border border-[#EF9D9D]/30 bg-white p-7 shadow-[0_18px_45px_-16px_rgba(89,35,64,0.12)] sm:p-9">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#961c58]">
                  Full Privacy Details
                </span>
                <h2 className="mt-1 font-display text-2xl font-normal text-[#241723] sm:text-3xl">
                  How we collect, use &amp; protect data
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/terms-and-conditions')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#961c58] transition hover:text-[#430d29]"
              >
                Read Terms &amp; Conditions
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
                    1. Scope of This Policy
                  </h3>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#64748B]">
                    This Privacy Policy governs the collection, processing, storage, and transfer of personal data by {ENTITY_NAME} (collectively referred to as &quot;Company&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) when you access or use {APP_NAME} — our voice, audio rooms, and live HD video calling platform — as well as {DOMAIN}, associated subdomains, client portals, APIs, and customer support channels.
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
                    2. Information We Collect
                  </h3>
                  <ul className="mt-2 list-disc space-y-2 pl-5 font-sans text-sm leading-relaxed text-[#64748B]">
                    <li>
                      <strong className="font-semibold text-[#241723]">Account &amp; Profile Information:</strong> Phone number, email address, display name, age/birthdate (to strictly enforce 18+ eligibility), profile pictures, biographical details, and language/topic preferences.
                    </li>
                    <li>
                      <strong className="font-semibold text-[#241723]">Communication &amp; Interactions:</strong> Encrypted text chat messages, real-time audio/video signaling metadata, gift logs, and connection histories necessary to deliver live calls and rooms.
                    </li>
                    <li>
                      <strong className="font-semibold text-[#241723]">Device &amp; Technical Data:</strong> Operating system, app version, unique device identifiers, IP address, connection telemetry, and crash logs to monitor stability and prevent fraud.
                    </li>
                    <li>
                      <strong className="font-semibold text-[#241723]">Verification Data:</strong> Selfie checks or photo verification where required to guarantee genuine human users and eliminate fake profiles or bots.
                    </li>
                  </ul>
                </div>
              </div>

              {/* 03 */}
              <div className="flex gap-4 rounded-2xl border border-[#efe2e8] bg-[#FFF8F8] p-5 transition hover:border-[#EF9D9D]/70 sm:p-6">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#961c58] to-[#ec4646] font-display text-xs font-bold text-white shadow-sm">
                  03
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-normal text-[#241723]">
                    3. How We Use Your Information
                  </h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 font-sans text-sm leading-relaxed text-[#64748B]">
                    <li>Provide core audio/video calling rooms, 1-on-1 calls, and messaging features;</li>
                    <li>Authenticate your identity and manage application security;</li>
                    <li>Enforce strict community safety standards and prevent harassment, impersonation, or abuse;</li>
                    <li>Deliver customer support and respond to user requests;</li>
                    <li>Comply with applicable statutory and regulatory obligations.</li>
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
                    4. Information Sharing &amp; Disclosure
                  </h3>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#64748B]">
                    We never sell or rent your personal information to third parties. We only share information with:
                  </p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 font-sans text-sm leading-relaxed text-[#64748B]">
                    <li>
                      <strong className="font-semibold text-[#241723]">Infrastructure &amp; Service Providers:</strong> Trusted cloud hosting, real-time media streaming, SMS verification, and payment gateways operating under strict non-disclosure and security covenants;
                    </li>
                    <li>
                      <strong className="font-semibold text-[#241723]">Legal Authorities:</strong> When strictly mandated by valid legal process, court orders, or applicable law to protect individual safety or report illegal activity.
                    </li>
                  </ul>
                </div>
              </div>

              {/* 05 */}
              <div className="flex gap-4 rounded-2xl border border-[#efe2e8] bg-[#FFF8F8] p-5 transition hover:border-[#EF9D9D]/70 sm:p-6">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#961c58] to-[#ec4646] font-display text-xs font-bold text-white shadow-sm">
                  05
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-normal text-[#241723]">
                    5. Data Security &amp; Retention
                  </h3>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#64748B]">
                    We maintain physical, technical, and organizational safeguards designed to protect personal data against unauthorized access, loss, or misuse across all our services. User data is retained only for as long as necessary to provide active application services or fulfill legal and regulatory obligations.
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
                    6. User Rights &amp; Data Deletion
                  </h3>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#64748B]">
                    You have the right to access, update, correct, or request the permanent deletion of your account and personal data from {APP_NAME} at any time. Account deletion requests can be initiated within the app settings or by writing directly to our Grievance Officer.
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
                    7. Contact Information &amp; Grievance Redressal
                  </h3>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#64748B]">
                    For any privacy questions, data requests, or grievances concerning {APP_NAME}, please contact our designated Grievance Officer:
                  </p>
                </div>
              </div>
            </div>

            <PolicyContactBlock label="Grievance Officer Details" />
          </div>
        </Reveal>
      </article>
    </PolicyLayout>
  );
};
