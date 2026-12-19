import React from 'react';
import {
  ArrowRight,
  FileText,
  Lock,
  Mail,
  Phone,
  ShieldAlert,
  Users,
} from 'lucide-react';

interface CommunitySafetySectionProps {
  onNavigate: (path: string) => void;
}

const POLICIES = [
  {
    icon: Users,
    badge: 'RESPECTFUL COMMUNITY',
    title: 'Community Guidelines',
    desc: 'Every chat, audio call, and HD video session must remain respectful. Harassment, hate speech, spam, and impersonation are strictly prohibited.',
    href: '/safety',
    cta: 'View Safety Guidelines',
    accent: 'bg-[#961c58]/10 text-[#961c58]',
  },
  {
    icon: ShieldAlert,
    badge: 'STRICT 18+ · ZERO TOLERANCE',
    title: 'Child Safety Policy',
    desc: 'Bondiva is strictly for adults 18+. We enforce absolute zero tolerance against CSAM/CSAE with immediate account bans and law enforcement reporting.',
    href: '/child-safety',
    cta: 'Read Child Safety Policy',
    accent: 'bg-rose-50 text-rose-600',
  },
  {
    icon: Lock,
    badge: 'PRIVACY FIRST',
    title: 'Privacy Policy',
    desc: 'Protected by TLS in transit and AES-256 at rest. We never sell or rent personal data to advertisers, and you can delete your account anytime.',
    href: '/privacy-policy',
    cta: 'Read Privacy Policy',
    accent: 'bg-emerald-50 text-emerald-700',
  },
  {
    icon: FileText,
    badge: 'PLATFORM RULES',
    title: 'Terms & Conditions',
    desc: 'Clear eligibility standards, account security responsibilities, virtual coin policies, and fair-use terms governing Bondiva.',
    href: '/terms-and-conditions',
    cta: 'Read Terms & Conditions',
    accent: 'bg-amber-50 text-amber-700',
  },
];

export const CommunitySafetySection: React.FC<CommunitySafetySectionProps> = ({
  onNavigate,
}) => {
  return (
    <section
      id="community-safety"
      className="border-t border-[#EF9D9D]/20 bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[1.7px] text-[#961c58]">
              Trust &amp; Governance
            </span>
            <h2 className="mt-2 font-display text-3xl font-normal tracking-[-1.2px] text-[#241723] sm:text-4xl">
              Community guidelines &amp;{' '}
              <em className="not-italic text-[#a62962]">child safety standards.</em>
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#746a77]">
              Clear standards keep Bondiva welcoming, private, and safe for everyone. Review our policies covering conduct, strict 18+ child protection, privacy, and platform terms.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {POLICIES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="group flex h-full flex-col justify-between rounded-3xl border border-[#efe2e8] bg-[#FFF8F8] p-6 transition duration-300 hover:-translate-y-0.5 hover:border-[#EF9D9D]/60 hover:bg-white hover:shadow-[0_18px_40px_-14px_rgba(150,28,88,0.14)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-[#efe2e8] bg-white px-3 py-1 text-[9px] font-bold tracking-[0.08em] text-[#746a77]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-normal text-[#241723]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{item.desc}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(item.href)}
                  className="mt-5 inline-flex items-center gap-2 self-start text-xs font-semibold text-[#961c58] transition hover:text-[#700e3f]"
                >
                  {item.cta}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </article>
            );
          })}
        </div>

        {/* Direct Reporting & Grievance Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#efe2e8] bg-[#fdf5f9] px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#961c58]">
              Report a Safety Concern or Reach Our Grievance Officer
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              ZUNO TEK SOLUTIONS PRIVATE LIMITED · Hyderabad, Telangana
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#241723]">
            <a
              href="mailto:info@zunoteksolutions.com"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#EF9D9D]/40 bg-white px-4 py-2 transition hover:border-[#961c58]/50 hover:text-[#961c58]"
            >
              <Mail className="h-3.5 w-3.5 text-[#961c58]" />
              info@zunoteksolutions.com
            </a>
            <a
              href="tel:9392687504"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#EF9D9D]/40 bg-white px-4 py-2 transition hover:border-[#961c58]/50 hover:text-[#961c58]"
            >
              <Phone className="h-3.5 w-3.5 text-[#961c58]" />
              9392687504
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
