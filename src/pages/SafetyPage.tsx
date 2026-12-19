import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  Lock,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import {
  APP_NAME,
  ENTITY_NAME,
  PolicyContactBlock,
  PolicyLayout,
} from '../components/PolicyLayout';

interface SafetyPageProps {
  onNavigate: (path: string) => void;
}

const SAFETY_PILLARS = [
  {
    icon: UserCheck,
    badge: 'AUTHENTICITY',
    title: 'Photo & Profile Verification',
    desc: 'Liveness checks and verification processes ensure authentic profiles across our platform.',
    iconClass: 'from-[#fd98aa] to-[#bd2f70]',
  },
  {
    icon: ShieldAlert,
    badge: 'REAL-TIME AI',
    title: 'AI & Keyword Moderation',
    desc: 'Real-time automated scanning filters harmful text, abusive language, and non-consensual media.',
    iconClass: 'from-[#c276a3] to-[#6e2e69]',
  },
  {
    icon: Eye,
    badge: 'CONTROL',
    title: 'Granular Privacy Controls',
    desc: 'Block lists, stealth mode, and profile visibility toggles give you total control.',
    iconClass: 'from-[#ffd49c] to-[#d66a79]',
  },
  {
    icon: Lock,
    badge: 'ENCRYPTION',
    title: 'End-to-End Security',
    desc: 'Encrypted signaling, secure chat transport, and hardened backend APIs keep audio and video interactions private.',
    iconClass: 'from-[#38b2ac] to-[#0f4c4c]',
  },
  {
    icon: Shield,
    badge: '24/7 SUPPORT',
    title: 'Rapid Report & Block',
    desc: `One-tap reporting in ${APP_NAME} with dedicated human moderators handling escalations.`,
    iconClass: 'from-[#ff795e] to-[#ec4646]',
  },
  {
    icon: CheckCircle2,
    badge: 'PROTECTION',
    title: 'Identity Protection',
    desc: 'Protection against unauthorized screen recordings, media watermarking, and zero-tolerance impersonation.',
    iconClass: 'from-[#a82064] to-[#430d29]',
  },
];

const TRUST_STEPS = [
  { num: '01', title: 'Profile Creation & 18+ Check', desc: 'Confirm adult eligibility before joining.' },
  { num: '02', title: 'Photo & Liveness Check', desc: 'Verify every profile belongs to a real person.' },
  { num: '03', title: 'Automated Safety Review', desc: 'AI filters check for policy compliance.' },
  { num: '04', title: 'Verified Badge Issued', desc: 'Connect with added confidence and trust.' },
];

export const SafetyPage: React.FC<SafetyPageProps> = ({ onNavigate }) => {
  return (
    <PolicyLayout currentRoute="/safety" onNavigate={onNavigate}>
      <article className="mt-8 space-y-10">
        {/* Deep Plum Hero Banner */}
        <Reveal variant="up">
          <div className="relative overflow-hidden rounded-[2rem] bg-[radial-gradient(ellipse_60%_90%_at_90%_10%,rgba(176,34,103,0.4),transparent_65%),linear-gradient(125deg,#430d29_0%,#2c081b_55%,#17040e_100%)] p-8 text-white shadow-[0_24px_60px_-15px_rgba(67,13,41,0.35)] sm:p-10">
            <div className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full border border-[#f6a0c0]/15 shadow-[0_0_0_24px_rgba(246,160,192,0.04)]" />

            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#ffd3e2] backdrop-blur-sm">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                Safety Guidelines · 18+ Community
              </div>

              <h1 className="mt-4 font-display text-3xl font-normal leading-tight tracking-tight text-white sm:text-5xl">
                Your Safety is{' '}
                <em className="not-italic text-[#f6a0c0]">Our Priority.</em>
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-[#e9d8e2] sm:text-base">
                {ENTITY_NAME} combines cutting-edge moderation technology with dedicated trust and safety teams to protect users across {APP_NAME}. Our safety infrastructure, automated filters, and reporting mechanisms operate seamlessly across our entire ecosystem.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-emerald-200">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  24/7 Moderation
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-white/90">
                  <Lock className="h-3 w-3 text-[#f6a0c0]" />
                  Encrypted Calls
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-white/90">
                  <Sparkles className="h-3 w-3 text-[#ffd0c2]" />
                  Strict 18+ Verified
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 6 Safety Pillars */}
        <Reveal>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#961c58]">
                Built-In Protections
              </span>
              <h2 className="mt-1 font-display text-2xl font-normal text-[#241723] sm:text-3xl">
                Six layers of care on every conversation
              </h2>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SAFETY_PILLARS.map((item) => {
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

        {/* Verification & Trust Flow */}
        <Reveal variant="zoom">
          <div className="rounded-[2rem] border border-[#EF9D9D]/30 bg-white p-7 shadow-[0_18px_45px_-16px_rgba(89,35,64,0.12)] sm:p-9">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#961c58]">
                  How Verification Works
                </span>
                <h2 className="mt-1 font-display text-2xl font-normal text-[#241723] sm:text-3xl">
                  Verification &amp; Trust Flow
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/child-safety')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#961c58] transition hover:text-[#430d29]"
              >
                Read Child Safety Policy
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TRUST_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl border border-[#efe2e8] bg-[#FFF8F8] p-5 transition hover:border-[#EF9D9D]/70"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#961c58] to-[#ec4646] font-display text-xs font-bold text-white shadow-sm">
                    {step.num}
                  </span>
                  <h3 className="mt-3 font-display text-sm font-normal text-[#241723]">
                    {step.title}
                  </h3>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-[#64748B]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            <PolicyContactBlock label="Contact Trust & Safety Team" />
          </div>
        </Reveal>

        {/* Community Guidelines & Daily Random Call Audits */}
        <Reveal variant="up">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#EF9D9D]/40 bg-gradient-to-br from-[#fff5f8] via-white to-[#fdf2f6] p-7 shadow-[0_18px_45px_-16px_rgba(89,35,64,0.12)] sm:p-9">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#961c58]/15 bg-[#961c58]/10 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#961c58]">
                  <ClipboardCheck className="h-3.5 w-3.5" />
                  Community Guidelines &amp; Audits
                </div>
                <h2 className="mt-3 font-display text-2xl font-normal text-[#241723] sm:text-3xl">
                  Random daily call quality &amp; safety checks
                </h2>
                <p className="mt-2 font-sans text-sm leading-relaxed text-[#64748B]">
                  To keep {APP_NAME} respectful, safe, and compliant with our community guidelines, our Trust &amp; Safety team randomly reviews and tracks{' '}
                  <strong className="font-semibold text-[#241723]">20 to 30 calls per day</strong>{' '}
                  for safety compliance and quality assurance. Any interaction that violates community standards is promptly flagged for moderation action or account review.
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                <div className="rounded-2xl border border-[#efe2e8] bg-white px-5 py-4 shadow-sm">
                  <p className="font-display text-2xl font-normal text-[#961c58]">20–30</p>
                  <p className="mt-0.5 font-sans text-xs font-medium text-[#64748B]">
                    Random calls reviewed daily
                  </p>
                </div>
                <div className="rounded-2xl border border-[#efe2e8] bg-white px-5 py-4 shadow-sm">
                  <p className="font-display text-base font-normal text-[#241723]">
                    Safety-Only Review
                  </p>
                  <p className="mt-0.5 font-sans text-xs font-medium text-[#64748B]">
                    Strict confidentiality &amp; compliance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </article>
    </PolicyLayout>
  );
};
