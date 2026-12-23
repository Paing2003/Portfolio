import { useRef, useState } from 'react';
import {
  Blocks,
  Code2,
  Cpu,
  Database,
  Gauge,
  Layers,
  Wrench,
} from 'lucide-react';
import GlassCard from './GlassCard';
import { coreSkills, skillCategories, toolDock } from '../data/portfolioData';

const iconMap = {
  WordPress: Blocks,
  'React.js': Cpu,
  'JavaScript (ES6+)': Code2,
  'HTML5, CSS3 & Tailwind': Layers,
  'PHP & MySQL': Database,
  'Performance & SEO': Gauge,
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const tabRefs = useRef([]);

  const getCategoryCount = (category) =>
    category === 'All'
      ? coreSkills.length
      : coreSkills.filter((skill) => skill.category === category).length;

  const filteredSkills =
    selectedCategory === 'All'
      ? coreSkills
      : coreSkills.filter((skill) => skill.category === selectedCategory);

  const handleKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % skillCategories.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + skillCategories.length) % skillCategories.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = skillCategories.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextCategory = skillCategories[nextIndex];
      setSelectedCategory(nextCategory);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const gridColsClass =
    filteredSkills.length === 1
      ? 'grid-cols-1'
      : filteredSkills.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section id="skills" className="py-12 sm:py-16 scroll-mt-24">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-700 dark:text-sky-300/90 mb-2">
            Capabilities &amp; Stack
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Skills &amp; Tech Stack
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300/80 mt-2 max-w-xl">
            Filter by discipline to explore my core WordPress, front-end, and server-side capabilities.
          </p>
        </div>

        {/* Clean Accessible Liquid Glass Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="liquid-pill rounded-2xl sm:rounded-full p-1.5 inline-flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full self-start lg:self-auto"
        >
          {skillCategories.map((category, idx) => {
            const active = selectedCategory === category;
            const count = getCategoryCount(category);
            return (
              <button
                key={category}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`skill-tab-${idx}`}
                role="tab"
                type="button"
                tabIndex={active ? 0 : -1}
                aria-selected={active}
                aria-controls="skills-tabpanel"
                onClick={() => setSelectedCategory(category)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`shrink-0 px-3.5 sm:px-4 py-2 rounded-xl sm:rounded-full text-xs font-medium inline-flex items-center gap-2 transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-sky-500 to-indigo-500 dark:from-sky-400 dark:to-indigo-400 text-white dark:text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_6px_20px_-6px_rgba(14,165,233,0.65)]'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-900/6 dark:hover:bg-white/8'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full leading-none ${
                    active
                      ? 'bg-white/20 dark:bg-slate-950/15 text-white dark:text-slate-950'
                      : 'bg-slate-900/8 dark:bg-white/8 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Balanced Bento Grid of Skills */}
      <div
        id="skills-tabpanel"
        role="tabpanel"
        key={selectedCategory}
        className={`animate-tab-reveal grid ${gridColsClass} gap-4 sm:gap-5`}
      >
        {filteredSkills.map((skill) => {
          const Icon = iconMap[skill.name] || Code2;
          const isSingle = filteredSkills.length === 1;

          return (
            <GlassCard
              key={skill.name}
              className={`p-6 sm:p-7 flex flex-col justify-between ${
                isSingle ? 'md:flex-row md:items-center md:gap-8' : ''
              }`}
            >
              <div className={isSingle ? 'md:flex-1' : ''}>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-2xl glass-chip flex items-center justify-center text-sky-600 dark:text-sky-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 dark:border-sky-300/20 text-sky-700 dark:text-sky-200">
                    {skill.level}
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-white mb-2">
                  {skill.name}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300/85 leading-relaxed mb-5 md:mb-0">
                  {skill.summary}
                </p>
              </div>

              <div className={isSingle ? 'md:w-80 shrink-0' : 'mt-5'}>
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-1.5">
                  <span>{skill.category}</span>
                  <span className="text-sky-700 dark:text-sky-300 font-semibold">
                    {skill.proficiency}%
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-900/10 dark:bg-slate-800/90 overflow-hidden mb-4">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 via-cyan-400 to-indigo-500 dark:from-sky-400 dark:via-cyan-300 dark:to-indigo-400"
                    style={{ width: `${skill.proficiency}%` }}
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-900/[0.05] dark:bg-white/[0.05] border border-slate-900/[0.09] dark:border-white/[0.09] text-slate-700 dark:text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Workflow & Tools Liquid Glass Dock */}
      <GlassCard
        interactive={false}
        className="mt-4 sm:mt-5 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-2xl glass-chip flex items-center justify-center text-indigo-600 dark:text-indigo-300">
            <Wrench className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Daily Workflow &amp; Tooling
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300/75">
              Production CMS, version control &amp; deployment stack
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {toolDock.map((tool) => (
            <span
              key={tool}
              className="glass-chip rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-sky-500/40 dark:hover:border-sky-300/40 hover:text-slate-950 dark:hover:text-white transition"
            >
              {tool}
            </span>
          ))}
        </div>
      </GlassCard>
    </section>
  );
}
