import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  Info,
} from 'lucide-react';
import { PROFILE, RESUMES } from '../data/portfolio';

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || '';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Internship / Full-Time Role');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'mailto'>('idle');
  const [errorText, setErrorText] = useState('');

  const buildFormattedMessage = () =>
    `Hi Hasika,\n\nName: ${name || '(Not provided)'}\nEmail: ${email || '(Not provided)'}\nTopic: ${topic}\n\n${message}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard blocked in some non-HTTPS contexts
    }
  };

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(buildFormattedMessage());
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      // Ignore silently
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorText('Please fill in your name, email, and message.');
      setStatus('error');
      return;
    }

    // Real submission path when Formspree endpoint is configured
    if (FORMSPREE_ENDPOINT) {
      setStatus('submitting');
      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            topic,
            message: message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
      } catch {
        setStatus('error');
        setErrorText(
          'Could not submit through the configured endpoint. You can still email me directly at ippilihasika@gmail.com.'
        );
      }
      return;
    }

    // Transparent client-side mailto fallback (never fakes a server send!)
    const subject = encodeURIComponent(`[Portfolio] ${topic} — ${name.trim()}`);
    const body = encodeURIComponent(buildFormattedMessage());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus('mailto');
  };

  return (
    <section id="contact" className="pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Sophisticated Dark Accent Finale */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2.25rem] sm:rounded-[2.75rem] bg-ink-950 text-ivory-50 p-6 sm:p-10 lg:p-14 shadow-elevated"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-dark-grid opacity-55"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 left-10 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl"
          />

          <div className="relative z-10 grid gap-12 lg:grid-cols-12">
            {/* Left Info Column */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-400">
                  06 · Get in Touch
                </p>
                <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] leading-[1.1] text-white">
                  Have an interesting problem?{' '}
                  <span className="font-serif font-normal italic text-emerald-400">
                    Let’s build something.
                  </span>
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-ivory-200/75">
                  I’m open to software development, full-stack, data analytics, and AI/ML
                  internships or entry-level opportunities. Reach out directly or download either
                  version of my resume below.
                </p>

                {/* Direct Contact Actions */}
                <div className="mt-7 space-y-3">
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex items-center gap-3 min-w-0 text-[14px] font-medium text-white hover:text-emerald-300 transition-colors"
                    >
                      <Mail className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span className="truncate">{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono text-[11px] text-ivory-100 hover:bg-emerald-600 hover:border-emerald-500 transition-colors"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" /> Copy
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={PROFILE.phoneHref}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-[14px] font-medium text-white hover:border-emerald-400/50 hover:text-emerald-300 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>{PROFILE.phone}</span>
                  </a>
                </div>

                {/* Social Links */}
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-[13px] font-medium text-white hover:bg-white hover:text-ink-950 transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-[13px] font-medium text-white hover:bg-white hover:text-ink-950 transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={PROFILE.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-[13px] font-medium text-white hover:bg-white hover:text-ink-950 transition-colors"
                  >
                    LeetCode
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Resume Downloads */}
              <div className="border-t border-white/10 pt-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ivory-200/60">
                  Download Verified Resumes
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  {RESUMES.map((resume) => (
                    <a
                      key={resume.id}
                      href={resume.href}
                      download={resume.filename}
                      className="flex items-center justify-between rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-2.5 text-[13px] font-semibold text-emerald-100 hover:bg-emerald-600 hover:text-white transition-colors"
                    >
                      <span>{resume.label}</span>
                      <Download className="h-4 w-4 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 sm:p-8 backdrop-blur-md space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                  <h3 className="text-lg font-bold text-white">Send a message</h3>
                  <span className="font-mono text-[10.5px] text-emerald-300/90">
                    {FORMSPREE_ENDPOINT
                      ? 'Direct Formspree delivery enabled'
                      : 'Opens email client · Copyable draft'}
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-ivory-200/70 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter or Hiring Manager"
                      className="w-full rounded-xl border border-white/15 bg-ink-950/60 px-4 py-3 text-[14px] text-white placeholder:text-ivory-200/35 focus:border-emerald-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-ivory-200/70 mb-1.5"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/15 bg-ink-950/60 px-4 py-3 text-[14px] text-white placeholder:text-ivory-200/35 focus:border-emerald-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block font-mono text-[11px] uppercase tracking-wider text-ivory-200/70 mb-1.5"
                  >
                    Opportunity / Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-ink-950/80 px-4 py-3 text-[14px] text-white focus:border-emerald-400 focus:outline-none"
                  >
                    <option value="Internship / Full-Time Role">Internship / Full-Time Role</option>
                    <option value="Software / Full-Stack Opportunity">Software / Full-Stack Opportunity</option>
                    <option value="Data Analytics / BI Opportunity">Data Analytics / BI Opportunity</option>
                    <option value="AI / ML Collaboration">AI / ML Collaboration</option>
                    <option value="General Hello">General Hello</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-wider text-ivory-200/70 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a bit about the role, team, or problem you'd like to discuss..."
                    className="w-full resize-none rounded-xl border border-white/15 bg-ink-950/60 px-4 py-3 text-[14px] text-white placeholder:text-ivory-200/35 focus:border-emerald-400 focus:outline-none"
                  />
                </div>

                {/* Honest Configuration Hint */}
                {!FORMSPREE_ENDPOINT && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-[12px] text-ivory-200/75">
                    <Info className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                    <p>
                      Submitting opens your default email app pre-filled to{' '}
                      <strong className="text-white">{PROFILE.email}</strong>. To enable direct
                      in-page delivery when deploying, set{' '}
                      <code className="font-mono text-emerald-300">VITE_FORMSPREE_ENDPOINT</code>{' '}
                      in your environment.
                    </p>
                  </div>
                )}

                {status === 'error' && (
                  <p className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 text-[13px] text-rose-200">
                    {errorText}
                  </p>
                )}

                {status === 'success' && (
                  <p className="rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-2.5 text-[13px] text-emerald-200">
                    Message sent successfully via Formspree. Thank you for reaching out!
                  </p>
                )}

                {status === 'mailto' && (
                  <p className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2.5 text-[13px] text-emerald-200">
                    Opening your email client with a pre-filled draft. You can also copy the message
                    using the button below.
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-[14px] font-bold text-ink-950 transition-all hover:bg-emerald-400 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {status === 'submitting'
                      ? 'Sending...'
                      : FORMSPREE_ENDPOINT
                      ? 'Send Message'
                      : 'Open Email Draft'}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-[13px] font-semibold text-ivory-100 hover:bg-white/10 transition-colors"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
                        Draft Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy Draft
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </motion.div>

        {/* Minimal Footer */}
        <footer className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 px-2 text-[12.5px] text-ink-500">
          <p>
            © {new Date().getFullYear()} <strong className="text-ink-800">Ippili Hasika</strong>.
            Built with React, TypeScript, Tailwind CSS &amp; Framer Motion.
          </p>
          <p className="font-mono text-[11px] text-ink-400">
            All projects, metrics &amp; links verified from uploaded resumes.
          </p>
        </footer>
      </div>
    </section>
  );
};
