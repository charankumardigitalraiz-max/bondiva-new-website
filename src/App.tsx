import Lenis from 'lenis';
import { useEffect, useRef, useState } from 'react';
import { AppDownloadModal } from './components/AppDownloadModal';
import { FloatingQrButton } from './components/FloatingQrButton';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ScrollProgress } from './components/ScrollProgress';
import { ChildSafetyPage } from './pages/ChildSafetyPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { SafetyPage } from './pages/SafetyPage';
import { TermsPage } from './pages/TermsPage';
import type { CallMode, HostProfile } from './types';

export function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.15,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (downloadModalOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [downloadModalOpen]);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path: string) => {
    if (path !== window.location.pathname) {
      window.history.pushState({}, '', path);
    }
    setPathname(path);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 0.9 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Audio & video calling are mobile-app-only: open the mobile app download modal.
  const handleStartCall = (_host: HostProfile, _mode: CallMode) => {
    setDownloadModalOpen(true);
  };

  const renderPage = () => {
    switch (pathname) {
      case '/discover':
        return <DiscoverPage onStartCall={handleStartCall} />;
      case '/how-it-works':
        return <HowItWorksPage />;
      case '/safety':
        return <SafetyPage onNavigate={navigate} />;
      case '/child-safety':
        return <ChildSafetyPage onNavigate={navigate} />;
      case '/privacy-policy':
        return <PrivacyPolicyPage onNavigate={navigate} />;
      case '/terms-and-conditions':
        return <TermsPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} onStartCall={handleStartCall} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF8F8] text-[#1E293B]">
      <ScrollProgress />
      <Header pathname={pathname} onNavigate={navigate} onStartCall={handleStartCall} />
      <div key={pathname} className="flex-1 animate-page-in">
        {renderPage()}
      </div>
      <Footer onNavigate={navigate} />
      <AppDownloadModal open={downloadModalOpen} onClose={() => setDownloadModalOpen(false)} />
      <FloatingQrButton />
    </div>
  );
}

export default App;
