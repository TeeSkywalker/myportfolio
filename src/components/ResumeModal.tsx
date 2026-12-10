import { Download, FileText, Printer, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  REFERENCES,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<'formatted' | 'pdf'>('formatted');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-[#111114]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
          <div>
            <h2
              id="resume-modal-title"
              className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              {PROFILE.name}
            </h2>
            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
              {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Switch between Structured CV and Embedded Original PDF */}
            <div className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900">
              <button
                type="button"
                onClick={() => setViewMode('formatted')}
                className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  viewMode === 'formatted'
                    ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                Formatted CV
              </button>
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`inline-flex min-h-[34px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  viewMode === 'pdf'
                    ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Original PDF
              </button>
            </div>

            <a
              href={PROFILE.cvPdfPath}
              download="Terry_Salee_Junior_Software_Engineer_CV.pdf"
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#111114] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2563EB] dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-[#2563EB] dark:hover:text-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </a>

            {viewMode === 'formatted' && (
              <button
                type="button"
                onClick={() => window.print()}
                className="hidden min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-50 sm:inline-flex dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                Print
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Content */}
        {viewMode === 'pdf' ? (
          <div className="h-[72vh] w-full bg-zinc-100 dark:bg-zinc-950">
            <iframe
              src={PROFILE.cvPdfPath}
              title="Terry Mutheu Salee CV PDF"
              className="h-full w-full border-0"
            />
          </div>
        ) : (
          <div className="overflow-y-auto p-6 sm:p-10">
            <div className="space-y-8">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Profile
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {PROFILE.summary} {PROFILE.extendedBio}
                </p>
              </div>

              <div className="border-t border-zinc-200 pt-6 dark:border-zinc-800">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Education
                </h3>
                <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                    {EDUCATION.degree} — {EDUCATION.institution}
                  </span>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                    {EDUCATION.period}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Coursework: {EDUCATION.coursework.join(', ')}
                </p>
              </div>

              <div className="border-t border-zinc-200 pt-6 dark:border-zinc-800">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Experience
                </h3>
                <div className="mt-4 divide-y divide-zinc-200 dark:divide-zinc-800">
                  {EXPERIENCE.map((item) => (
                    <div key={item.period} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                          {item.role} — {item.company}
                        </span>
                        <span className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                          {item.period}
                        </span>
                      </div>
                      <ul className="mt-2 space-y-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {item.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 border-t border-zinc-200 pt-6 sm:grid-cols-2 dark:border-zinc-800">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Projects
                  </h3>
                  <ul className="mt-3 space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
                    {PROJECTS.filter(
                      (p) => p.id === 'myglooco-diabetes-app' || p.id === 'picturebook-storytelling'
                    ).map((p) => (
                      <li key={p.id}>
                        <span className="font-semibold text-zinc-950 dark:text-zinc-100">
                          {p.title}
                        </span>
                        <p className="mt-0.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {p.summary}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Skills &amp; Certifications
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                    <strong className="font-semibold text-zinc-950 dark:text-zinc-100">
                      Technical:{' '}
                    </strong>
                    Python, Java, SQL, MySQL and Firebase, Windows and Ubuntu Linux, Microsoft Office, IT &amp; hardware support, Networking, Git and GitHub.
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                    <strong className="font-semibold text-zinc-950 dark:text-zinc-100">
                      Certifications:{' '}
                    </strong>
                    {CERTIFICATIONS.map((c) => `${c.title} (${c.issuer})`).join(' · ')}
                  </p>
                </div>
              </div>

              <div className="border-t border-zinc-200 pt-6 dark:border-zinc-800">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  References
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {REFERENCES.map((r) => (
                    <div key={r.name} className="text-xs text-zinc-600 dark:text-zinc-400">
                      <div className="font-semibold text-zinc-950 dark:text-zinc-100">
                        {r.name}
                      </div>
                      <div>{r.role}</div>
                      <div>{r.organization}</div>
                      <div className="mt-1 font-mono tabular-nums">{r.phone}</div>
                      {r.email && <div className="truncate font-mono">{r.email}</div>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
