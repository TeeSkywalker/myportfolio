import { ArrowUp, Check, Copy, MapPin, Moon, Phone, Send, Sun } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface ContactFooterProps {
  preselectedScope?: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

const SCOPE_OPTIONS = [
  'Mobile & Python',
  'Software & APIs',
  'Systems & Linux',
  'Creative & Editorial',
];
const ENGAGEMENT_OPTIONS = ['Full-Time Role', 'Internship / Fellowship', 'Contract Build'];

export function ContactFooter({
  preselectedScope,
  isDark,
  onToggleTheme,
}: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState(preselectedScope || 'Software & APIs');
  const [engagement, setEngagement] = useState('Full-Time Role');
  const [brief, setBrief] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedScope && SCOPE_OPTIONS.includes(preselectedScope)) {
      setScope(preselectedScope);
      setSubmitted(false);
    }
  }, [preselectedScope]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !brief.trim()) {
      setErrorMsg('Please complete your name, email address, and a brief note.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <footer
      id="contact"
      className="border-t border-zinc-200 bg-[#111114] text-zinc-100 dark:border-zinc-800 dark:bg-[#070709]"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Correspondence */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#60A5FA]">
                Open to Junior Software Engineering Roles &amp; Collaborations
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
                Let’s build reliable, data-driven software together.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
                Available for junior software engineering, backend/SQL development, and Linux systems opportunities in Kenya or remote teams worldwide.
              </p>

              {/* Direct Contact Details */}
              <div className="mt-8 space-y-5">
                <div>
                  <span className="block text-xs font-medium text-zinc-400">
                    Email Address
                  </span>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-base font-medium text-white underline decoration-zinc-700 underline-offset-4 transition-colors hover:decoration-[#60A5FA]"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy Email
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 text-sm text-zinc-300">
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 font-mono text-xs tabular-nums transition-colors hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                    {PROFILE.phone}
                  </a>
                  <span className="inline-flex items-center gap-2 text-xs text-zinc-400">
                    <MapPin className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                    {PROFILE.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6 text-sm text-zinc-400">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                GitHub
              </a>
              <a
                href={PROFILE.cvPdfPath}
                download="Terry_Salee_Junior_Software_Engineer_CV.pdf"
                className="transition-colors hover:text-white"
              >
                Download CV (PDF)
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Contact / Opportunity Form */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex min-h-[360px] flex-col items-start justify-center">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB]/20 text-[#60A5FA]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
                  Message sent, {name.trim()}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-300">
                  Thank you for reaching out regarding a <span className="text-white">{engagement}</span> ({scope}). Terry will review your message and follow up at <span className="text-white">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setBrief('');
                  }}
                  className="mt-6 inline-flex min-h-[40px] items-center rounded-lg border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-800"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <span className="block text-xs font-medium text-zinc-300">
                    Area of Focus
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {SCOPE_OPTIONS.map((item) => {
                      const active = scope === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setScope(item)}
                          className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? 'bg-[#2563EB] text-white'
                              : 'border border-zinc-700 bg-zinc-950/60 text-zinc-300 hover:border-zinc-500 hover:text-white'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-zinc-300">
                    Engagement Type
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {ENGAGEMENT_OPTIONS.map((item) => {
                      const active = engagement === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setEngagement(item)}
                          className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? 'bg-zinc-100 text-zinc-950'
                              : 'border border-zinc-700 bg-zinc-950/60 text-zinc-300 hover:border-zinc-500 hover:text-white'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Mwangi"
                      className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#60A5FA] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@organization.co.ke"
                      className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#60A5FA] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-brief"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Message or Role Details
                  </label>
                  <textarea
                    id="contact-brief"
                    rows={3}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Share role expectations, team stack, or project timeline..."
                    className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#60A5FA] focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-rose-400">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Minimal Quiet Footer */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-zinc-800/90 pt-8 text-xs text-zinc-400 sm:flex-row sm:items-center">
          <p>© 2026 {PROFILE.name}. Juja, Kiambu, Kenya.</p>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light gallery theme' : 'Switch to dark studio theme'}
              className="inline-flex min-h-[36px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  Light Mode
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  Dark Mode
                </>
              )}
            </button>

            <a
              href="#"
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap text-zinc-300 transition-colors hover:text-white"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
