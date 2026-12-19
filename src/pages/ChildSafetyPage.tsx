import React from 'react';
import {
  ArrowRight,
  Ban,
  BookOpen,
  Flag,
  Scale,
  ScanEye,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import {
  APP_NAME,
  ENTITY_NAME,
  PolicyContactBlock,
  PolicyLayout,
} from '../components/PolicyLayout';

interface ChildSafetyPageProps {
  onNavigate: (path: string) => void;
}

const CHILD_SAFETY_PILLARS = [
  {
    icon: Ban,
    badge: 'ZERO TOLERANCE',
    title: 'Zero Tolerance Policy',
    desc: `We enforce an absolute zero-tolerance policy against child sexual abuse material (CSAM), grooming, sexual exploitation, or endangerment of minors across ${APP_NAME} and all related systems.`,
    iconClass: 'from-[#ff795e] to-[#ec4646]',
  },
  {
    icon: UserCheck,
    badge: '18+ ONLY',
    title: 'Strict 18+ Age Restriction',
    desc: 'All our applications are strictly reserved for adults aged 18 and older. Any user discovered to be underage will have their account immediately terminated across our entire network.',
    iconClass: 'from-[#fd98aa] to-[#bd2f70]',
  },
  {
    icon: ScanEye,
    badge: 'MONITORING',
    title: 'Proactive Content Monitoring',
    desc: 'We utilize automated content moderation, AI keyword scanning, and image hashing alongside dedicated human reviewers to detect and intercept inappropriate interactions.',
    iconClass: 'from-[#c276a3] to-[#6e2e69]',
  },
  {
    icon: Scale,
    badge: 'COMPLIANCE',
    title: 'Law Enforcement Cooperation',
    desc: 'We promptly report confirmed or suspected child exploitation material or illegal conduct involving minors to relevant national and international law enforcement bodies.',
    iconClass: 'from-[#38b2ac] to-[#0f4c4c]',
  },
  {
    icon: Flag,
    badge: 'ESCALATION',
    title: 'Immediate Reporting Channels',
    desc: 'Users and visitors can report suspicious accounts, solicitation, or harmful behavior at any time. Reports are prioritized for instant escalation and review.',
    iconClass: 'from-[#ffd49c] to-[#d66a79]',
  },
  {
    icon: BookOpen,
    badge: 'RESOURCES',
    title: 'Support & Educational Resources',
    desc: 'We provide clear safety guidelines, advisory tips on recognizing exploitation, and links to global protective organizations to keep our community safe.',
    iconClass: 'from-[#a82064] to-[#430d29]',
  },
];

const COMMITMENTS = [
  {
    num: '01',
    title: '1. Age Verification & Account Access',
    body: `Users must be at least 18 years old to access or create an account on ${APP_NAME}. We employ profile checks, phone-based verification, and behavioral analysis to prevent minors from entering or using our calling and communication services.`,
  },
  {
    num: '02',
    title: '2. Zero Tolerance for CSAM / CSAE',
    body: 'The production, dissemination, solicitation, or facilitation of Child Sexual Abuse Material (CSAM) or Child Sexual Exploitation and Abuse (CSAE) is strictly prohibited across all text, audio, and video channels. Any related content is purged immediately, accounts are permanently banned, and offending details are forwarded to statutory law enforcement authorities.',
  },
  {
    num: '03',
    title: '3. How to Report Violations & Contact Us',
    body: `If you encounter any behavior, profile, or message that violates child protection guidelines within ${APP_NAME} or our website, report it through the in-app reporting button or contact our Trust & Safety team directly:`,
  },
];

export const ChildSafetyPage: React.FC<ChildSafetyPageProps> = ({ onNavigate }) => {
  return (
    <PolicyLayout currentRoute="/child-safety" onNavigate={onNavigate}>
      <article className="mt-8 space-y-10">
        {/* Deep Plum Hero Banner */}
        <Reveal variant="up">
          <div className="relative overflow-hidden rounded-[2rem] bg-[radial-gradient(ellipse_60%_90%_at_90%_10%,rgba(176,34,103,0.4),transparent_65%),linear-gradient(125deg,#430d29_0%,#2c081b_55%,#17040e_100%)] p-8 text-white shadow-[0_24px_60px_-15px_rgba(67,13,41,0.35)] sm:p-10">
            <div className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full border border-[#f6a0c0]/15 shadow-[0_0_0_24px_rgba(246,160,192,0.04)]" />

            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#ffd3e2] backdrop-blur-sm">
                <ShieldAlert className="h-3.5 w-3.5 text-rose-300" />
                Strict 18+ Enforcement
              </div>

              <h1 className="mt-4 font-display text-3xl font-normal leading-tight tracking-tight text-white sm:text-5xl">
                Child Safety{' '}
                <em className="not-italic text-[#f6a0c0]">Policy.</em>
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-[#e9d8e2] sm:text-base">
                {ENTITY_NAME} maintains an uncompromising commitment to child protection across {APP_NAME} and all related audio and video calling services.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-rose-200">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-400" />
                  Zero Tolerance for CSAM
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-white/90">
                  <ShieldCheck className="h-3 w-3 text-[#f6a0c0]" />
                  Strict 18+ Verified
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-white/90">
                  <Flag className="h-3 w-3 text-[#ffd0c2]" />
                  Priority Escalation
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 6 Child Safety Pillars */}
        <Reveal>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#961c58]">
                Child Protection Standards
              </span>
              <h2 className="mt-1 font-display text-2xl font-normal text-[#241723] sm:text-3xl">
                Uncompromising safeguards across every channel
              </h2>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CHILD_SAFETY_PILLARS.map((item) => {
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

        {/* Commitments & Actions */}
        <Reveal variant="zoom">
          <div className="rounded-[2rem] border border-[#EF9D9D]/30 bg-white p-7 shadow-[0_18px_45px_-16px_rgba(89,35,64,0.12)] sm:p-9">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#961c58]">
                  Active Enforcement
                </span>
                <h2 className="mt-1 font-display text-2xl font-normal text-[#241723] sm:text-3xl">
                  Our Commitments &amp; Actions
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/safety')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#961c58] transition hover:text-[#430d29]"
              >
                Read Safety Guidelines
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {COMMITMENTS.map((section) => (
                <div
                  key={section.num}
                  className="flex gap-4 rounded-2xl border border-[#efe2e8] bg-[#FFF8F8] p-5 transition hover:border-[#EF9D9D]/70 sm:p-6"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#961c58] to-[#ec4646] font-display text-xs font-bold text-white shadow-sm">
                    {section.num}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-normal text-[#241723]">
                      {section.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#64748B]">
                      {section.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <PolicyContactBlock label="Trust & Safety Contact" />
          </div>
        </Reveal>
      </article>
    </PolicyLayout>
  );
};
