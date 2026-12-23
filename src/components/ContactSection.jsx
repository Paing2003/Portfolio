import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import GlassCard from './GlassCard';
import { profileData } from '../data/portfolioData';

const projectTypes = [
  'WordPress Website',
  'React / Frontend UI',
  'Redesign & Speed Fix',
  'Full-Time / Collaboration',
];

export default function ContactSection({ onNotify }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: projectTypes[0],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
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

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill in your name, email address, and project details.');
      return;
    }
    setError('');
    setSubmitted(true);
    onNotify?.('Message prepared — ready to send via email');
  };

  const mailtoHref = `mailto:${profileData.email}?subject=${encodeURIComponent(
    `[${formData.projectType}] Inquiry from ${formData.name || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(
    `Hi Paing Lin Hein,\n\n${formData.message}\n\n— ${formData.name} (${formData.email})`
  )}`;

  return (
    <section id="contact" className="py-12 sm:py-16 scroll-mt-24">
      <div className="mb-7">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-700 dark:text-sky-300/90 mb-2">
          Get In Touch
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
          Let&apos;s Build Something Great
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* Direct Links & Socials Bento Column */}
        <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
          <GlassCard className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 dark:border-emerald-400/25 px-3 py-1 rounded-full mb-5">
                <Clock className="w-3.5 h-3.5" />
                Usually replies within 24 hours
              </span>

              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-3">
                Have a website or team role in mind?
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300/85 leading-relaxed mb-6">
                Whether you need a custom WordPress website, a modern React interface, or a dependable developer for your team, I&apos;d love to hear from you.
              </p>
            </div>

            <div className="space-y-3">
              <div className="glass-chip rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/12 border border-sky-500/20 dark:border-sky-300/20 flex items-center justify-center text-sky-600 dark:text-sky-300 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                      Direct Email
                    </p>
                    <a
                      href={profileData.socials.email}
                      className="text-sm font-medium text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-sky-300 transition truncate block"
                    >
                      {profileData.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="px-3 py-1.5 rounded-full bg-slate-900/8 dark:bg-white/8 hover:bg-slate-900/12 dark:hover:bg-white/14 text-xs font-medium text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition"
                >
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
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-chip rounded-2xl p-4 flex items-center justify-between hover:bg-white/90 dark:hover:bg-white/10 hover:border-sky-500/40 dark:hover:border-sky-300/35 transition group"
                >
                  <div className="flex items-center gap-2.5">
                    <Github className="w-4 h-4 text-slate-800 dark:text-slate-200" />
                    <span className="text-sm font-medium text-slate-900 dark:text-white">
                      GitHub
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 dark:text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-300 transition" />
                </a>

                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-chip rounded-2xl p-4 flex items-center justify-between hover:bg-white/90 dark:hover:bg-white/10 hover:border-sky-500/40 dark:hover:border-sky-300/35 transition group"
                >
                  <div className="flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4 text-sky-600 dark:text-sky-300" />
                    <span className="text-sm font-medium text-slate-900 dark:text-white">
                      LinkedIn
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 dark:text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-300 transition" />
                </a>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Interactive Contact Form Glass Card */}
        <GlassCard interactive={false} className="lg:col-span-7 p-6 sm:p-8">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10 px-4 animate-tab-reveal">
              <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center text-emerald-600 dark:text-emerald-300 mb-5">
                <Check className="w-7 h-7" />
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-2">
                Message Ready to Send!
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md leading-relaxed mb-6">
                Thanks,{' '}
                <span className="text-slate-900 dark:text-white font-medium">
                  {formData.name}
                </span>
                . Your message for{' '}
                <span className="text-sky-700 dark:text-sky-300">
                  {formData.projectType}
                </span>{' '}
                has been prepared. Click below to open it in your email app.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={mailtoHref}
                  className="glass-btn-primary rounded-full px-6 py-2.5 text-sm font-semibold text-white dark:text-slate-950 inline-flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Open in Email App</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      projectType: projectTypes[0],
                      message: '',
                    });
                  }}
                  className="glass-chip rounded-full px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-white/90 dark:hover:bg-white/10 transition cursor-pointer"
                >
                  Send Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300/80 mb-2.5">
                  What are we building?
                </label>
                <div className="flex flex-wrap gap-2">
                  {projectTypes.map((type) => {
                    const selected = formData.projectType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          setFormData((prev) => ({ ...prev, projectType: type }))
                        }
                        className={`px-3.5 py-2 rounded-full text-xs font-medium transition cursor-pointer ${
                          selected
                            ? 'bg-gradient-to-r from-sky-500/20 to-indigo-500/20 dark:from-sky-400/25 dark:to-indigo-400/25 border border-sky-500/50 dark:border-sky-300/55 text-sky-900 dark:text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]'
                            : 'glass-chip text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Alex Chen"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="glass-input w-full rounded-2xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="glass-input w-full rounded-2xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="Tell me about your website, goals, or timeline..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, message: e.target.value }))
                  }
                  className="glass-input w-full rounded-2xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-xs text-rose-700 dark:text-rose-200 bg-rose-500/12 border border-rose-500/30 rounded-xl px-3.5 py-2"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-slate-500 dark:text-slate-300/75">
                  Direct &amp; confidential — no spam ever.
                </p>
                <button
                  type="submit"
                  className="glass-btn-primary rounded-full px-6 py-3 text-sm font-semibold text-white dark:text-slate-950 inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </GlassCard>
      </div>
    </section>
  );
}
