import { useEffect } from 'react';
import {
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Printer,
  X,
} from 'lucide-react';
import {
  educationData,
  experienceData,
  profileData,
  projectsData,
} from '../data/portfolioData';
import {
  downloadResumePdf,
  RESUME_PDF_FILE_NAME,
  RESUME_PDF_PATH,
} from '../utils/downloadResumePdf';

const resumeSkillGroups = [
  {
    label: 'CMS & E-Commerce',
    items: 'WordPress, Custom Themes, Elementor, Gutenberg, ACF, Custom Post Types, WooCommerce',
  },
  {
    label: 'Backend & Database',
    items: 'PHP 8, WordPress Hooks & Custom Templates, MySQL, REST APIs',
  },
  {
    label: 'Frontend',
    items: 'React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Responsive Web Design',
  },
  {
    label: 'Tools & Workflow',
    items: 'Git, GitHub, Vite, npm, WP-CLI, cPanel / Hosting, Technical SEO, Core Web Vitals',
  },
];

function buildPlainTextResume() {
  const lines = [
    profileData.name.toUpperCase(),
    profileData.role,
    `${profileData.location} | ${profileData.email} | ${profileData.socials.github} | ${profileData.socials.linkedin}`,
    '',
    'PROFESSIONAL SUMMARY',
    profileData.bio,
    '',
    'WORK EXPERIENCE',
    ...experienceData.flatMap((exp) => [
      `${exp.role} — ${exp.company} (${exp.period})`,
      ...exp.highlights.map((h) => `• ${h}`),
      `Tech Stack: ${exp.stack.join(', ')}`,
      '',
    ]),
    'TECHNICAL SKILLS',
    ...resumeSkillGroups.map((g) => `• ${g.label}: ${g.items}`),
    '',
    'PROJECTS',
    ...projectsData.map((p) => {
      const links = [p.liveUrl, p.githubUrl].filter(Boolean).join(' | ');
      return `• ${p.title} (${p.category}) — ${p.summary}${links ? ` [${links}]` : ''}`;
    }),
    '',
    'EDUCATION',
    ...educationData.map(
      (ed) => `• ${ed.title} — ${ed.institution} (${ed.period})`
    ),
  ];
  return lines.join('\n');
}

export default function ResumeModal({ open, onClose, onNotify }) {
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    try {
      const source = await downloadResumePdf();
      onNotify?.(
        source === 'static'
          ? `Downloading ${RESUME_PDF_FILE_NAME}`
          : `Downloading ${RESUME_PDF_FILE_NAME} (generated PDF)`
      );
    } catch {
      onNotify?.('Unable to download directly — use Print to save PDF');
    }
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextResume());
      onNotify?.('Copied plain-text resume to clipboard');
    } catch {
      onNotify?.('Unable to copy automatically — use Print / Save PDF');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Paing Lin Hein Resume"
      className="resume-print-overlay fixed inset-0 z-[70] bg-slate-950/75 backdrop-blur-md overflow-y-auto p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Floating Top Action Bar (hidden when printing) */}
      <div className="no-print sticky top-2 z-20 mx-auto max-w-[840px] mb-4 liquid-pill rounded-full px-3 sm:px-4 py-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 pl-1 min-w-0">
          <span className="w-8 h-8 rounded-full bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-600 dark:text-sky-300 shrink-0">
            <FileText className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <p className="font-display text-xs sm:text-sm font-semibold text-slate-900 dark:text-white truncate">
              {profileData.name} — Resume
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-300/80 hidden sm:block">
              ATS-friendly layout · Save as PDF via Print
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopyText}
            className="glass-chip rounded-full px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white inline-flex items-center gap-1.5 cursor-pointer transition"
          >
            <Copy className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Copy Text</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="glass-chip rounded-full px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white inline-flex items-center gap-1.5 cursor-pointer transition"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print</span>
          </button>

          <a
            href={RESUME_PDF_PATH}
            target="_blank"
            rel="noreferrer"
            title="Open the résumé PDF in a new tab"
            className="glass-chip rounded-full px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hidden sm:inline-flex items-center gap-1.5 transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open PDF</span>
          </a>

          <button
            type="button"
            onClick={handleDownloadPdf}
            className="glass-btn-primary rounded-full px-4 py-1.5 text-xs font-semibold text-white dark:text-slate-950 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="w-8 h-8 rounded-full glass-chip flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white cursor-pointer transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Crisp White Paper A4 Resume Sheet */}
      <article
        id="printable-resume"
        className="mx-auto max-w-[840px] bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200 p-6 sm:p-10 md:p-12 animate-tab-reveal"
      >
        {/* Header */}
        <header className="border-b-2 border-slate-900 pb-5 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                {profileData.name}
              </h1>
              <p className="text-sm sm:text-base font-semibold text-sky-700 mt-1">
                {profileData.role}
              </p>
            </div>
            <div className="text-xs text-slate-600 flex flex-wrap sm:flex-col sm:items-end gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-sky-700" />
                {profileData.location}
              </span>
              <a
                href={profileData.socials.email}
                className="inline-flex items-center gap-1.5 hover:text-sky-700"
              >
                <Mail className="w-3.5 h-3.5 text-sky-700" />
                {profileData.email}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 mt-3 text-xs text-slate-600">
            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-sky-700"
            >
              <Github className="w-3.5 h-3.5 text-slate-700" />
              <span>{profileData.socials.github.replace('https://', '')}</span>
            </a>
            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-sky-700"
            >
              <Linkedin className="w-3.5 h-3.5 text-sky-700" />
              <span>{profileData.socials.linkedin.replace('https://', '')}</span>
            </a>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="mb-6">
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-sky-800 border-b border-slate-200 pb-1.5 mb-2.5">
            Professional Summary
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            {profileData.bio}
          </p>
        </section>

        {/* Work Experience */}
        <section className="mb-6">
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-sky-800 border-b border-slate-200 pb-1.5 mb-3">
            Work Experience
          </h2>
          <div className="space-y-4">
            {experienceData.map((exp) => (
              <div key={exp.role}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-950">
                      {exp.role}
                    </h3>
                    <p className="text-xs font-medium text-slate-600">
                      {exp.company} · {exp.type}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-sky-800 bg-sky-50 border border-sky-200 px-2.5 py-0.5 rounded-full">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-2.5 space-y-1.5 list-disc pl-5 text-sm text-slate-700 leading-relaxed">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <p className="mt-2 text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">Technologies:</span>{' '}
                  {exp.stack.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mb-6">
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-sky-800 border-b border-slate-200 pb-1.5 mb-3">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {resumeSkillGroups.map((group) => (
              <div key={group.label} className="leading-relaxed">
                <span className="font-semibold text-slate-900">{group.label}: </span>
                <span className="text-slate-700">{group.items}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mb-6">
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-sky-800 border-b border-slate-200 pb-1.5 mb-3">
            Selected Projects
          </h2>
          <div className="space-y-3">
            {projectsData.map((project) => (
              <div key={project.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-slate-950">
                    {project.title}{' '}
                    <span className="font-normal text-xs text-slate-500">
                      ({project.category})
                    </span>
                  </h3>
                  <div className="flex items-center gap-3 text-xs">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sky-700 hover:underline font-mono"
                      >
                        <Globe className="w-3 h-3" />
                        <span>{project.domain || 'Live'}</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-slate-700 hover:text-sky-700 hover:underline"
                      >
                        <Github className="w-3 h-3" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mt-0.5">
                  {project.summary}
                </p>
                <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                  Stack: {project.stack.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section>
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-sky-800 border-b border-slate-200 pb-1.5 mb-3">
            Education
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {educationData.map((ed) => (
              <div
                key={ed.title}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
              >
                <p className="font-mono text-[11px] font-medium text-sky-800">
                  {ed.period}
                </p>
                <h3 className="font-display text-sm font-bold text-slate-950 mt-0.5">
                  {ed.title}
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">{ed.institution}</p>
                <p className="text-[11px] text-slate-600 mt-2 leading-relaxed">
                  <span className="font-semibold text-slate-800">Key Modules:</span>{' '}
                  {ed.coursework.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
