import React from 'react';
import { ArrowLeft, Mail, MapPin, Phone } from 'lucide-react';

export const APP_NAME = 'Bondiva';
export const ENTITY_NAME = 'ZUNO TEK SOLUTIONS PRIVATE LIMITED';
export const DOMAIN = 'zunoteksolutions.com';
export const ADDRESS =
  'Sy.No-1051/P, &1060, Manjeera Retail Holdings, Kukatpally, Tirumalagiri, Hyderabad- 500072, Telangana';
export const EMAIL = 'info@zunoteksolutions.com';
export const PHONE = '9392687504';

export type PolicyRoute = '/child-safety' | '/privacy-policy' | '/terms-and-conditions' | '/safety';

interface PolicyLayoutProps {
  currentRoute: PolicyRoute;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

export const PolicyContactBlock: React.FC<{ label: string }> = ({ label }) => (
  <div className="mt-8 rounded-2xl border border-rose-100 bg-rose-50/50 p-6">
    <h3 className="font-display text-base font-bold text-zinc-900">{label}</h3>
    <div className="mt-4 space-y-2.5 text-sm text-zinc-700">
      <p>
        <span className="font-semibold text-zinc-900">Entity:</span> {ENTITY_NAME}
      </p>
      <p>
        <span className="font-semibold text-zinc-900">Covered Platform:</span> {APP_NAME} &amp; {DOMAIN}
      </p>
      <p className="flex items-start gap-2">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#88134d]" />
        <span>
          <span className="font-semibold text-zinc-900">Address:</span> {ADDRESS}
        </span>
      </p>
      <p className="flex items-center gap-2">
        <Mail className="h-4 w-4 shrink-0 text-[#88134d]" />
        <span>
          <span className="font-semibold text-zinc-900">Email:</span>{' '}
          <a href={`mailto:${EMAIL}`} className="font-medium text-[#88134d] underline">
            {EMAIL}
          </a>
        </span>
      </p>
      <p className="flex items-center gap-2">
        <Phone className="h-4 w-4 shrink-0 text-[#88134d]" />
        <span>
          <span className="font-semibold text-zinc-900">Phone:</span>{' '}
          <a href={`tel:${PHONE}`} className="font-medium text-[#88134d] underline">
            {PHONE}
          </a>
        </span>
      </p>
    </div>
  </div>
);

export const PolicyLayout: React.FC<PolicyLayoutProps> = ({
  currentRoute,
  onNavigate,
  children,
}) => {
  const navTabs: { path: PolicyRoute; label: string }[] = [
    { path: '/safety', label: 'Safety Guidelines' },
    { path: '/child-safety', label: 'Child Safety Policy' },
    { path: '/privacy-policy', label: 'Privacy Policy' },
    { path: '/terms-and-conditions', label: 'Terms & Conditions' },
  ];

  return (
    <main className="mx-auto max-w-5xl px-6 pb-16 pt-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rose-100 pb-6">
        <button
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 shadow-sm transition hover:bg-rose-50 hover:text-[#88134d]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {APP_NAME} Home
        </button>

        <div className="flex flex-wrap gap-2">
          {navTabs.map((tab) => (
            <button
              key={tab.path}
              onClick={() => onNavigate(tab.path)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                currentRoute === tab.path
                  ? 'bg-[#88134d] text-white shadow-sm'
                  : 'border border-zinc-200 bg-white text-zinc-600 hover:bg-rose-50 hover:text-[#88134d]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {children}
    </main>
  );
};
