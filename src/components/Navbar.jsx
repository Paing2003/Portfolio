import { useEffect, useState } from 'react';
import { ArrowUpRight, Bird, Menu, Moon, Sun, X } from 'lucide-react';
import { profileData } from '../data/portfolioData';

const navItems = [
  { id: 'overview', label: 'Overview', type: 'section' },
  { id: 'skills', label: 'Skills', type: 'section' },
  { id: 'projects', label: 'Projects', type: 'career' },
  { id: 'experience', label: 'Experience', type: 'career' },
  { id: 'education', label: 'Education', type: 'career' },
  { id: 'contact', label: 'Contact', type: 'section' },
];

export default function Navbar({
  theme,
  onToggleTheme,
  birdsEnabled,
  onToggleBirds,
  activeCareerTab,
  onNavigateCareer,
}) {
  const [activeSection, setActiveSection] = useState('overview');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const sectionIds = ['overview', 'skills', 'career', 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      const pct = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
      setScrollProgress(pct);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileOpen]);

  const isNavItemActive = (item) => {
    if (item.type === 'career') {
      return activeSection === 'career' && activeCareerTab === item.id;
    }
    return activeSection === item.id;
  };

  const handleNavClick = (event, item) => {
    setMobileOpen(false);
    if (item.type === 'career') {
      event.preventDefault();
      onNavigateCareer(item.id);
    }
  };

  return (
    <>
      {/* Subtle reading progress indicator */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-sky-500 via-cyan-400 to-indigo-500 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header className="fixed top-4 inset-x-0 z-50 px-4">
        <nav
          aria-label="Primary"
          className="mx-auto max-w-5xl liquid-pill rounded-full px-3 py-2 flex items-center justify-between gap-2"
        >
          <a
            href="#overview"
            className="flex items-center gap-2.5 pl-1.5 pr-2 py-1 rounded-full group"
          >
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 via-indigo-500 to-cyan-400 text-white dark:text-slate-950 font-display font-bold text-xs flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]">
              {profileData.initials}
            </span>
            <span className="font-display font-semibold text-sm tracking-tight text-slate-900 dark:text-slate-100 hidden sm:inline">
              {profileData.name}
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const active = isNavItemActive(item);
              const href = item.type === 'career' ? '#career' : `#${item.id}`;
              return (
                <li key={item.id}>
                  <a
                    href={href}
                    onClick={(e) => handleNavClick(e, item)}
                    aria-current={active ? 'page' : undefined}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                      active
                        ? 'bg-slate-900/10 dark:bg-white/15 text-slate-950 dark:text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-900/6 dark:hover:bg-white/8'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Flying Birds Background Toggle */}
            <button
              type="button"
              onClick={onToggleBirds}
              aria-pressed={birdsEnabled}
              aria-label={
                birdsEnabled
                  ? 'Turn off flying birds background'
                  : 'Turn on flying birds background'
              }
              title={
                birdsEnabled
                  ? 'Flying Birds: ON (cursor interactive)'
                  : 'Flying Birds: OFF'
              }
              className={`h-8 sm:h-9 px-2.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition cursor-pointer ${
                birdsEnabled
                  ? 'bg-sky-500/15 dark:bg-sky-400/18 border border-sky-500/35 dark:border-sky-300/35 text-sky-700 dark:text-sky-200'
                  : 'glass-chip text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <Bird className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Birds</span>
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
              title={
                theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'
              }
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full glass-chip flex items-center justify-center text-slate-700 dark:text-amber-300 hover:text-slate-950 dark:hover:text-amber-200 hover:border-sky-500/40 dark:hover:border-sky-300/40 transition cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>

            <a
              href="#contact"
              className="glass-btn-primary rounded-full px-3.5 sm:px-4 py-1.5 text-xs font-semibold text-white dark:text-slate-950 inline-flex items-center gap-1.5"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full glass-chip flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {mobileOpen && (
          <>
            <div
              aria-hidden="true"
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 bg-slate-900/25 dark:bg-slate-950/50 backdrop-blur-xs -z-10"
            />
            <div className="lg:hidden mx-auto max-w-5xl mt-2 liquid-glass rounded-3xl p-3 animate-tab-reveal">
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {navItems.map((item) => {
                  const active = isNavItemActive(item);
                  const href = item.type === 'career' ? '#career' : `#${item.id}`;
                  return (
                    <li key={item.id}>
                      <a
                        href={href}
                        onClick={(e) => handleNavClick(e, item)}
                        className={`block px-3.5 py-2.5 rounded-2xl text-sm font-medium transition ${
                          active
                            ? 'bg-sky-500/15 dark:bg-sky-400/20 border border-sky-500/30 dark:border-sky-300/30 text-slate-950 dark:text-white'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-900/6 dark:hover:bg-white/8 hover:text-slate-950 dark:hover:text-white'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </>
        )}
      </header>
    </>
  );
}
