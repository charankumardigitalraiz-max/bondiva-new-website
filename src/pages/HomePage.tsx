import React, { useState } from 'react';
import { Reveal } from '../components/Reveal';
import { AppDownloadSection } from '../components/home/AppDownloadSection';
import { CallExperienceSection } from '../components/home/CallExperienceSection';
import { ClosingCtaSection } from '../components/home/ClosingCtaSection';
import { FaqSection } from '../components/home/FaqSection';
import { FeaturesSection } from '../components/home/FeaturesSection';
import { HeroSection } from '../components/home/HeroSection';
import { MobileShowcaseSection } from '../components/home/MobileShowcaseSection';
// import { SafetyBannerSection } from '../components/home/SafetyBannerSection';
import { StorySection } from '../components/home/StorySection';
import type { CallMode, HostProfile } from '../types';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onStartCall: (host: HostProfile, mode: CallMode) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onStartCall }) => {
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2800);
  };

  return (
    <>
      <main>
        <HeroSection onStartCall={onStartCall} />
        <Reveal>
          <FeaturesSection
            onNavigate={onNavigate}
            onStartCall={onStartCall}
            onToast={showToast}
          />
        </Reveal>
        <Reveal variant="zoom">
          <StorySection />
        </Reveal>
        <Reveal>
          <CallExperienceSection onNavigate={onNavigate} onStartCall={onStartCall} />
        </Reveal>
        <Reveal variant="up" delay={60}>
          <MobileShowcaseSection />
        </Reveal>
        <Reveal variant="up">
          <AppDownloadSection onStartCall={onStartCall} />
        </Reveal>
        {/* <Reveal variant="zoom">
          <SafetyBannerSection onNavigate={onNavigate} onStartCall={onStartCall} />
        </Reveal> */}
        {/* <CommunitySafetySection onNavigate={onNavigate} /> */}
        <Reveal>
          <FaqSection onNavigate={onNavigate} />
        </Reveal>
        <Reveal variant="up">
          <ClosingCtaSection onNavigate={onNavigate} />
        </Reveal>
      </main>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 max-w-[calc(100%-2rem)] -translate-x-1/2 animate-pop-in rounded-full bg-[#35102b] px-5 py-3 text-center text-xs font-medium text-white shadow-[0_10px_35px_rgba(32,8,20,0.3)]"
        >
          {toast}
        </div>
      )}
    </>
  );
};
