import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, Check } from 'lucide-react';
import BirdsBackground from './components/BirdsBackground';
import Navbar from './components/Navbar';
import HeroBento from './components/HeroBento';
import SkillsSection from './components/SkillsSection';
import CareerTabsSection from './components/CareerTabsSection';
import ContactSection from './components/ContactSection';
import ResumeModal from './components/ResumeModal';
import { profileData } from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem('plh-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access restrictions
    }
    return 'dark';
  });

  const [birdsEnabled, setBirdsEnabled] = useState(true);
  const [activeCareerTab, setActiveCareerTab] = useState('projects');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(''), 2600);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('plh-theme', theme);
    } catch {
      // Ignore storage access restrictions
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 460);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      showToast(next === 'light' ? 'Switched to Light Mode' : 'Switched to Dark Mode');
      return next;
    });
  }, [showToast]);

  const handleToggleBirds = useCallback(() => {
    setBirdsEnabled((prev) => {
      const next = !prev;
      showToast(
        next
          ? 'Flying Birds background ON — move or click cursor to guide them'
          : 'Switched to Minimal Orbs background'
      );
      return next;
    });
  }, [showToast]);

  const handleNavigateCareer = useCallback((tabId) => {
    setActiveCareerTab(tabId);
    const el = document.getElementById('career');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#eef4fc] dark:bg-[#050811] text-slate-900 dark:text-slate-100 overflow-x-clip transition-colors duration-300">
      {/* Main Portfolio Shell (hidden when printing the Resume PDF) */}
      <div className="no-print">
      {/* Ambient Spatial Background Lighting & Architectural Grid */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <div className="spatial-grid absolute inset-0 opacity-90" />
        <div className="animate-orb absolute -top-36 left-[8%] w-[36rem] h-[36rem] rounded-full bg-sky-400/22 dark:bg-sky-500/14 blur-[130px] transition-colors duration-500" />
        <div className="animate-orb-delayed absolute top-[32%] -right-28 w-[34rem] h-[34rem] rounded-full bg-indigo-300/24 dark:bg-indigo-500/14 blur-[140px] transition-colors duration-500" />
        <div className="animate-orb absolute bottom-[-10%] left-[28%] w-[30rem] h-[30rem] rounded-full bg-cyan-300/20 dark:bg-cyan-400/10 blur-[130px] transition-colors duration-500" />
      </div>

      {/* Interactive Cursor-Reactive Flying Birds Canvas */}
      <BirdsBackground theme={theme} enabled={birdsEnabled} />

      {/* Floating Liquid Glass Navbar */}
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        birdsEnabled={birdsEnabled}
        onToggleBirds={handleToggleBirds}
        activeCareerTab={activeCareerTab}
        onNavigateCareer={handleNavigateCareer}
      />

      {/* Main Content Container */}
      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <HeroBento
          onNavigateCareer={handleNavigateCareer}
          onOpenResume={() => setResumeOpen(true)}
          onNotify={showToast}
        />
        <SkillsSection />
        <CareerTabsSection
          activeTab={activeCareerTab}
          onChangeTab={setActiveCareerTab}
          onOpenResume={() => setResumeOpen(true)}
          onNotify={showToast}
        />
        <ContactSection onNotify={showToast} />
      </main>

      {/* Minimal Spatial Glass Footer */}
      <footer className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        <div className="liquid-glass rounded-3xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-gradient-to-br from-sky-500 to-indigo-500 dark:from-sky-400 dark:to-indigo-400 text-white dark:text-slate-950 font-display font-bold text-[11px] flex items-center justify-center">
              {profileData.initials}
            </span>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300/80">
              &copy; {new Date().getFullYear()}{' '}
              <span className="text-slate-900 dark:text-slate-100 font-medium">
                {profileData.name}
              </span>
              . Built with React &amp; Tailwind CSS.
            </p>
          </div>

          <a
            href="#overview"
            className="glass-chip rounded-full px-4 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:border-sky-500/40 dark:hover:border-sky-300/40 transition inline-flex items-center gap-1.5"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </footer>

      {/* Floating Back-to-Top Quick Pill */}
      {showBackToTop && (
        <a
          href="#overview"
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-5 z-40 w-11 h-11 rounded-full liquid-pill flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:border-sky-500/45 dark:hover:border-sky-300/45 transition animate-tab-reveal"
        >
          <ArrowUp className="w-4 h-4" />
        </a>
      )}

      {/* Floating Liquid Glass Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 liquid-pill rounded-full px-4 py-2.5 inline-flex items-center gap-2 text-xs font-medium text-slate-900 dark:text-slate-100 animate-toast-pop max-w-[92vw]"
        >
          <span className="w-5 h-5 rounded-full bg-emerald-500/15 dark:bg-emerald-400/20 border border-emerald-500/35 dark:border-emerald-400/40 flex items-center justify-center text-emerald-600 dark:text-emerald-300 shrink-0">
            <Check className="w-3 h-3" />
          </span>
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
      </div>

      {/* Interactive & Printable ATS-Friendly Resume Modal */}
      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onNotify={showToast}
      />
    </div>
  );
}
