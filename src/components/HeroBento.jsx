import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  FileText,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import GlassCard from './GlassCard';
import { profileData, statsData } from '../data/portfolioData';

export default function HeroBento({ onNavigateCareer, onOpenResume, onNotify }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      onNotify?.(`Copied ${profileData.email} to clipboard`);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify?.(`Email: ${profileData.email}`);
    }
  };

  return (
    <section id="overview" className="pt-28 sm:pt-32 pb-10 scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* Main Hero Liquid Glass Bento Tile */}
        <GlassCard className="lg:col-span-8 p-6 sm:p-9 flex flex-col justify-between overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-sky-400/20 dark:bg-sky-400/14 blur-3xl"
          />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-chip text-xs font-medium text-slate-800 dark:text-sky-100/95 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 dark:bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 dark:bg-emerald-400" />
              </span>
              <span>{profileData.availability}</span>
            </div>

            <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-700 dark:text-sky-300/90 mb-3">
              {profileData.role}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.06] mb-5">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-sky-600 via-cyan-600 to-indigo-600 dark:from-sky-200 dark:via-cyan-300 dark:to-indigo-300 bg-clip-text text-transparent">
                {profileData.name}
              </span>
              <span className="text-sky-600 dark:text-sky-300">.</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-800 dark:text-slate-100/90 font-medium max-w-2xl leading-relaxed mb-4">
              {profileData.tagline}
            </p>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300/85 max-w-2xl leading-relaxed mb-8">
              {profileData.bio}
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="glass-btn-primary rounded-full px-6 py-3 text-sm font-semibold text-white dark:text-slate-950 inline-flex items-center gap-2"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#career"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateCareer?.('projects');
                }}
                className="glass-chip rounded-full px-5 py-3 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-white/90 dark:hover:bg-white/12 transition inline-flex items-center gap-2"
              >
                <span>View Projects</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="glass-chip rounded-full px-5 py-3 text-sm font-medium text-sky-700 dark:text-sky-200 hover:bg-white/90 dark:hover:bg-white/12 hover:border-sky-500/40 dark:hover:border-sky-300/40 transition inline-flex items-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Resume / CV</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={profileData.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full glass-chip flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:border-sky-500/40 dark:hover:border-sky-300/40 transition"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profileData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full glass-chip flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:border-sky-500/40 dark:hover:border-sky-300/40 transition"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={profileData.socials.email}
                aria-label="Email"
                className="w-10 h-10 rounded-full glass-chip flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:border-sky-500/40 dark:hover:border-sky-300/40 transition"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </GlassCard>

        {/* Spatial Identity & Quick Connect Bento Tile */}
        <GlassCard className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500 dark:text-slate-300/80">
                Developer Profile
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-sky-700 dark:text-sky-300 bg-sky-500/10 border border-sky-500/20 dark:border-sky-300/20 px-2.5 py-1 rounded-full">
                <Sparkles className="w-3 h-3" />
                2026–27 Stack
              </span>
            </div>

            <div className="relative mx-auto w-32 h-32 my-4 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-sky-400/35 via-indigo-400/25 to-cyan-300/35 blur-xl" />
              <div className="relative w-28 h-28 rounded-full border border-slate-900/12 dark:border-white/20 bg-gradient-to-b from-white/90 to-sky-100/75 dark:from-white/15 dark:to-slate-900/70 backdrop-blur-xl shadow-[inset_0_2px_0_rgba(255,255,255,0.9),0_14px_32px_rgba(15,23,42,0.14)] dark:shadow-[inset_0_2px_0_rgba(255,255,255,0.35),0_16px_40px_rgba(2,6,23,0.75)] flex flex-col items-center justify-center">
                <span className="font-display text-3xl font-bold tracking-tight bg-gradient-to-b from-slate-900 to-sky-700 dark:from-white dark:to-sky-200 bg-clip-text text-transparent">
                  {profileData.initials}
                </span>
                <span className="font-mono text-[10px] tracking-widest uppercase text-sky-700 dark:text-sky-300/90 mt-0.5">
                  Web Dev
                </span>
              </div>
            </div>

            <div className="text-center mt-4 mb-6">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                {profileData.name}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300/80 mt-1 flex items-center justify-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-sky-600 dark:text-sky-300/80" />
                <span>{profileData.location}</span>
              </p>
            </div>
          </div>

          <div className="relative z-10 space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <div className="glass-chip rounded-2xl px-3 py-2.5">
                <div className="flex items-center gap-1.5 text-sky-700 dark:text-sky-300 text-xs font-medium">
                  <Globe className="w-3.5 h-3.5" />
                  <span>WordPress</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300/75 mt-0.5">
                  PHP &amp; CMS Stack
                </p>
              </div>
              <div className="glass-chip rounded-2xl px-3 py-2.5">
                <div className="flex items-center gap-1.5 text-indigo-700 dark:text-indigo-300 text-xs font-medium">
                  <Code2 className="w-3.5 h-3.5" />
                  <span>React &amp; JS</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300/75 mt-0.5">
                  Modern Frontend
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full glass-chip rounded-2xl px-3.5 py-2.5 flex items-center justify-between text-xs text-slate-700 dark:text-slate-200 hover:bg-white/90 dark:hover:bg-white/10 hover:border-sky-500/40 dark:hover:border-sky-300/35 transition cursor-pointer"
            >
              <span className="font-mono truncate pr-2 text-slate-700 dark:text-slate-200">
                {profileData.email}
              </span>
              <span className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-300 font-medium shrink-0">
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-600 dark:text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </span>
            </button>
          </div>
        </GlassCard>

        {/* Stats & Experience Highlights Row */}
        {statsData.map((stat) => (
          <GlassCard
            key={stat.label}
            className="sm:col-span-6 lg:col-span-3 p-5 sm:p-6 flex flex-col justify-between"
          >
            <div className="flex items-baseline justify-between gap-2">
              <span
                className={`font-display text-3xl sm:text-4xl font-bold bg-gradient-to-r ${stat.accent} bg-clip-text text-transparent brightness-90 dark:brightness-100`}
              >
                {stat.value}
              </span>
              <span className="w-2 h-2 rounded-full bg-slate-900/15 dark:bg-white/25" />
            </div>
            <div className="mt-4">
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                {stat.label}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300/80 mt-1 leading-relaxed">
                {stat.detail}
              </p>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
