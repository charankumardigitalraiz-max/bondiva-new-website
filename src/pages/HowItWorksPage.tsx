import React, { useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { FAQS, PRICING_PLANS } from '../data/mockData';

export const HowItWorksPage: React.FC = () => {
  const [billingMode, setBillingMode] = useState<'monthly' | 'per-min'>('monthly');
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const steps = [
    {
      step: '01',
      title: 'Choose Audio or Video',
      desc: 'Pick whether you want a quick voice-only call or a face-to-face HD video session.',
    },
    {
      step: '02',
      title: 'Select an Online Host',
      desc: 'Browse real-time availability, languages, and latency metrics in the Live Call Hub.',
    },
    {
      step: '03',
      title: 'Talk Instantly in Browser',
      desc: 'Connect in under two seconds with zero downloads, built-in chat, and crisp controls.',
    },
  ];

  const appScreens = [
    {
      src: '/home.jpg',
      title: 'Live Audio & Video Home',
      desc: 'Browse online hosts with instant voice and HD video call buttons.',
    },
    {
      src: '/connect.png',
      title: 'Random Audio & Video',
      desc: 'Jump into spontaneous 1-on-1 voice or video calls in one tap.',
    },
    {
      src: '/login.png',
      title: 'Quick Phone Login',
      desc: 'Fast, verified sign-in with phone OTP or Quick Log In.',
    },
    {
      src: '/dwarable.png',
      title: 'Profile, Wallet & Safety',
      desc: 'Manage coins, call history, blocked users, and help support.',
    },
  ];

  return (
    <div>
      <section className="border-b border-rose-100 bg-gradient-to-b from-white to-[#fdf5f9] py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#88134d]">
              Simple Workflow
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold text-zinc-900 sm:text-5xl">
              From Click to Connected in 3 Steps
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-600">
              Start crystal-clear audio or HD video calls in seconds—right in your browser or on the Bondiva mobile app.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.step} className="rounded-3xl border border-rose-100 bg-white p-7 shadow-sm">
                <span className="font-display text-3xl font-bold text-[#88134d]">{s.step}</span>
                <h2 className="mt-3 font-display text-xl font-bold text-zinc-900">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-rose-100 bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#88134d]">
              Bondiva Mobile App
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-zinc-900 sm:text-4xl">
              Designed for Instant Audio &amp; Video on Mobile
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {appScreens.map((screen) => (
              <div
                key={screen.src}
                className="flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-[#fdf7fa] p-4 shadow-sm transition hover:-translate-y-1 hover:border-rose-300 hover:shadow-lg"
              >
                <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-900">
                  <img
                    src={screen.src}
                    alt={screen.title}
                    className="aspect-[9/16] w-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-zinc-900">{screen.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">{screen.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col items-center text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#88134d]">
            Transparent Calling Plans
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-zinc-900 sm:text-4xl">
            Pay Monthly or Per Minute
          </h2>

          <div className="mt-6 inline-flex rounded-2xl border border-zinc-200 bg-white p-1 shadow-sm">
            <button
              onClick={() => setBillingMode('monthly')}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                billingMode === 'monthly' ? 'bg-[#88134d] text-white' : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Monthly Plans
            </button>
            <button
              onClick={() => setBillingMode('per-min')}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                billingMode === 'per-min' ? 'bg-[#88134d] text-white' : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Pay-Per-Minute
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col justify-between rounded-3xl p-7 ${
                plan.highlighted
                  ? 'border-2 border-[#88134d] bg-white shadow-xl shadow-rose-100'
                  : 'border border-zinc-200 bg-white shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold text-zinc-900">{plan.name}</h3>
                  {plan.highlighted && (
                    <span className="rounded-full bg-rose-100 px-3 py-1 text-[11px] font-semibold text-[#88134d]">
                      Most Popular
                    </span>
                  )}
                </div>
                <p className="mt-2 text-xs text-zinc-500">{plan.tagline}</p>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-bold text-zinc-900">
                    {billingMode === 'monthly' ? plan.monthlyPrice : plan.payPerMinPrice}
                  </span>
                  {billingMode === 'monthly' && <span className="text-xs text-zinc-500">/ month</span>}
                </div>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-zinc-700">
                      <Check className="h-4 w-4 shrink-0 text-[#88134d]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => setSelectedPlan(plan.name)}
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition ${
                  plan.highlighted
                    ? 'bg-[#88134d] text-white shadow-md shadow-rose-200 hover:bg-[#700e3f]'
                    : 'border border-zinc-200 bg-zinc-50 text-zinc-900 hover:bg-rose-50 hover:text-[#88134d]'
                }`}
              >
                {selectedPlan === plan.name ? `Selected: ${plan.name}` : plan.cta}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-20">
        <h2 className="text-center font-display text-3xl font-bold text-zinc-900">
          Frequently Asked Questions
        </h2>
        <div className="mt-8 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.question} className="rounded-2xl border border-zinc-200 bg-white shadow-sm">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-semibold text-zinc-900"
                >
                  {item.question}
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-zinc-100 px-6 py-4 text-sm leading-relaxed text-zinc-600">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
