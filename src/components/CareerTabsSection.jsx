import { useRef } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Code2,
  Download,
  ExternalLink,
  FileText,
  FolderGit2,
  Gauge,
  Github,
  Globe,
  GraduationCap,
  Server,
  Sparkles,
} from 'lucide-react';
import GlassCard from './GlassCard';
import {
  educationData,
  experienceData,
  projectsData,
  servicesData,
} from '../data/portfolioData';
import { downloadResumePdf, RESUME_PDF_FILE_NAME } from '../utils/downloadResumePdf';

const careerTabs = [
  {
    id: 'projects',
    label: 'Projects & Websites',
    shortLabel: 'Projects',
    icon: FolderGit2,
    count: projectsData.length,
    subtitle:
      'Live WordPress websites and web projects built and maintained for real-world use.',
  },
  {
    id: 'experience',
    label: 'Work Experience',
    shortLabel: 'Experience',
    icon: Briefcase,
    count: experienceData.length,
    subtitle: '1+ year of hands-on WordPress & web development experience.',
  },
  {
    id: 'services',
    label: 'Services',
    shortLabel: 'Services',
    icon: Sparkles,
    count: servicesData.length,
    subtitle:
      'WordPress sites, custom PHP enhancements, and modern React front-end solutions.',
  },
  {
    id: 'education',
    label: 'Education',
    shortLabel: 'Education',
    icon: GraduationCap,
    count: educationData.length,
    subtitle:
      'NCC Education UK — Level 4 & Level 5 Diplomas in Computing.',
  },
];

const serviceIcons = {
  wordpress: Globe,
  cms: Server,
  frontend: Code2,
  optimization: Gauge,
};

export default function CareerTabsSection({ activeTab, onChangeTab, onOpenResume, onNotify }) {
  const tabRefs = useRef([]);
  const currentTabMeta =
    careerTabs.find((t) => t.id === activeTab) || careerTabs[0];

  const handleKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % careerTabs.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + careerTabs.length) % careerTabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = careerTabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      onChangeTab(careerTabs[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="career" className="py-12 sm:py-16 scroll-mt-24">
      {/* Header + Clean 4-Tab Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-700 dark:text-sky-300/90 mb-2">
            Portfolio &amp; Credentials
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            {currentTabMeta.label}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300/80 mt-2 max-w-xl">
            {currentTabMeta.subtitle}
          </p>
        </div>

        {/* Simple, Tactile Liquid Glass UI Tabs */}
        <div
          role="tablist"
          aria-label="Explore Projects, Experience, Services, and Education"
          className="liquid-pill rounded-2xl sm:rounded-full p-1.5 inline-flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full shrink-0 self-start lg:self-auto"
        >
          {careerTabs.map((tab, idx) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`career-tab-${tab.id}`}
                role="tab"
                type="button"
                tabIndex={active ? 0 : -1}
                aria-selected={active}
                aria-controls={`career-panel-${tab.id}`}
                onClick={() => onChangeTab(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`shrink-0 px-3.5 sm:px-4 py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-sky-500 to-indigo-500 dark:from-sky-400 dark:to-indigo-400 text-white dark:text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_6px_20px_-6px_rgba(14,165,233,0.65)]'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-900/6 dark:hover:bg-white/8'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.shortLabel}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full leading-none ${
                    active
                      ? 'bg-white/20 dark:bg-slate-950/15 text-white dark:text-slate-950'
                      : 'bg-slate-900/8 dark:bg-white/8 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Panel: Working Websites & Projects */}
      {activeTab === 'projects' && (
        <div
          id="career-panel-projects"
          role="tabpanel"
          aria-labelledby="career-tab-projects"
          key="projects"
          className={`animate-tab-reveal grid ${
            projectsData.length === 4
              ? 'grid-cols-1 md:grid-cols-2'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          } gap-4 sm:gap-5`}
        >
          {projectsData.map((project) => (
            <GlassCard
              key={project.title}
              className="p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-sky-500/12 border border-sky-500/25 dark:border-sky-300/25 text-sky-700 dark:text-sky-200">
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {project.status}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-1">
                  {project.title}
                </h3>
                {project.domain && (
                  <p className="font-mono text-xs text-sky-700 dark:text-sky-300/90 mb-3">
                    {project.domain}
                  </p>
                )}
                <p className="text-sm text-slate-600 dark:text-slate-300/85 leading-relaxed mb-5">
                  {project.summary}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-slate-900/[0.05] dark:bg-white/[0.05] border border-slate-900/[0.09] dark:border-white/[0.09] text-slate-700 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-900/8 dark:border-white/8">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="glass-btn-primary rounded-full px-4 py-2 text-xs font-semibold text-white dark:text-slate-950 inline-flex items-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Website</span>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="glass-chip rounded-full px-4 py-2 text-xs font-medium text-slate-800 dark:text-slate-100 hover:bg-white/90 dark:hover:bg-white/12 transition inline-flex items-center gap-1.5"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {/* Tab Panel: Work Experience */}
      {activeTab === 'experience' && (
        <div
          id="career-panel-experience"
          role="tabpanel"
          aria-labelledby="career-tab-experience"
          key="experience"
          className="animate-tab-reveal grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5"
        >
          {experienceData.map((exp, index) => {
            const isSingle = experienceData.length === 1;
            return (
              <GlassCard
                key={exp.role}
                className={`${
                  isSingle
                    ? 'lg:col-span-12'
                    : index === 0
                      ? 'lg:col-span-7'
                      : 'lg:col-span-5'
                } p-6 sm:p-8`}
              >
                <div
                  className={
                    isSingle
                      ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start'
                      : 'flex flex-col justify-between h-full'
                  }
                >
                  <div className={isSingle ? 'lg:col-span-5 flex flex-col justify-between h-full' : ''}>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-5">
                        <span className="inline-flex items-center gap-2 font-mono text-xs text-sky-700 dark:text-sky-300 bg-sky-500/10 border border-sky-500/20 dark:border-sky-300/20 px-3 py-1 rounded-full">
                          <Briefcase className="w-3.5 h-3.5" />
                          {exp.period}
                        </span>
                        {exp.current && (
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 dark:border-emerald-400/25 px-2.5 py-1 rounded-full">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                            Core Experience
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-sky-700 dark:text-sky-200/90 font-medium mt-1.5">
                        {exp.company}{' '}
                        <span className="text-slate-400 dark:text-slate-500">·</span>{' '}
                        <span className="text-slate-600 dark:text-slate-300/80 font-normal">
                          {exp.type}
                        </span>
                      </p>

                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mt-4 mb-6">
                        {exp.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-900/8 dark:border-white/8">
                      <div className="flex flex-wrap gap-1.5">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-slate-900/[0.05] dark:bg-white/[0.05] border border-slate-900/[0.09] dark:border-white/[0.09] text-slate-700 dark:text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={onOpenResume}
                          className="glass-chip rounded-full px-4 py-2 text-xs font-medium text-slate-800 dark:text-slate-100 hover:bg-white/90 dark:hover:bg-white/12 transition inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Preview CV</span>
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              const source = await downloadResumePdf();
                              onNotify?.(
                                source === 'static'
                                  ? `Downloading ${RESUME_PDF_FILE_NAME}`
                                  : `Downloading ${RESUME_PDF_FILE_NAME} (generated PDF)`
                              );
                            } catch {
                              onNotify?.('Unable to download — open the résumé preview and use Print');
                            }
                          }}
                          className="glass-btn-primary rounded-full px-4 py-2 text-xs font-semibold text-white dark:text-slate-950 inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download PDF</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className={isSingle ? 'lg:col-span-7 lg:border-l lg:border-slate-900/8 lg:dark:border-white/8 lg:pl-8' : 'mt-5'}>
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                      Key Contributions &amp; Responsibilities
                    </p>
                    <ul className="space-y-3.5">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300/95 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}

      {/* Tab Panel: Services */}
      {activeTab === 'services' && (
        <div
          id="career-panel-services"
          role="tabpanel"
          aria-labelledby="career-tab-services"
          key="services"
          className="animate-tab-reveal grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
        >
          {servicesData.map((service, index) => {
            const Icon = serviceIcons[service.id] || Sparkles;
            return (
              <GlassCard
                key={service.id}
                className="p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl glass-chip flex items-center justify-center text-sky-600 dark:text-sky-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300/85 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-900/8 dark:border-white/8">
                  {service.deliverables.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 dark:border-sky-300/20 text-sky-800 dark:text-sky-100"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}

      {/* Tab Panel: Education (NCC Level 4 & Level 5) */}
      {activeTab === 'education' && (
        <div
          id="career-panel-education"
          role="tabpanel"
          aria-labelledby="career-tab-education"
          key="education"
          className="animate-tab-reveal grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5"
        >
          {educationData.map((item, idx) => {
            const Icon = idx === 0 ? GraduationCap : Award;
            return (
              <GlassCard
                key={item.title}
                className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <div className="w-12 h-12 rounded-2xl glass-chip flex items-center justify-center text-sky-600 dark:text-sky-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs px-3 py-1 rounded-full bg-indigo-500/12 dark:bg-indigo-400/15 border border-indigo-500/25 dark:border-indigo-300/25 text-indigo-700 dark:text-indigo-200">
                      {item.status}
                    </span>
                  </div>

                  <p className="font-mono text-xs text-sky-700 dark:text-sky-300/90 mb-1.5">
                    {item.period}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-200 font-medium mt-1">
                    {item.institution}
                  </p>

                  <p className="text-sm text-slate-600 dark:text-slate-300/85 leading-relaxed mt-4 mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-900/8 dark:border-white/8">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-slate-300/80 mb-3">
                    <BookOpen className="w-3.5 h-3.5 text-sky-600 dark:text-sky-300" />
                    <span>Key Modules &amp; Focus</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.coursework.map((course) => (
                      <span
                        key={course}
                        className="text-xs px-3 py-1.5 rounded-full bg-slate-900/[0.05] dark:bg-white/[0.05] border border-slate-900/[0.09] dark:border-white/[0.09] text-slate-700 dark:text-slate-200"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}
    </section>
  );
}
