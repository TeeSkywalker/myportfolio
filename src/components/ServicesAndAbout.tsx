import { Award, GraduationCap, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SKILL_GROUPS,
} from '../data/portfolioData';

export function MarqueeDivider() {
  const items = [
    'Python Engineering',
    'Java OOP',
    'SQL & MySQL',
    'Ubuntu Linux',
    'Firebase & FlutterFlow',
    'APIs & Backend Services',
    'Git & GitHub',
  ];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-zinc-200 bg-white/60 py-4 dark:border-zinc-800 dark:bg-zinc-950/60"
    >
      <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
        {[...items, ...items, ...items].map((label, idx) => (
          <span key={idx} className="flex shrink-0 items-center gap-8 whitespace-nowrap">
            <span>{label}</span>
            <span className="text-zinc-300 dark:text-zinc-700">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function ServicesAndAbout() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <>
      {/* Technical & Professional Skills */}
      <section
        id="skills"
        className="border-t border-zinc-200 bg-white/50 py-16 lg:py-24 dark:border-zinc-800 dark:bg-zinc-950/40"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Sticky Left Column */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
                  Technical &amp; Professional Skills
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance text-zinc-950 sm:text-4xl dark:text-zinc-50">
                  From SQL schemas to Linux systems
                </h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {PROFILE.extendedBio}
                </p>
              </div>
            </div>

            {/* Right Column: Editorial Numbered Accordion */}
            <div className="divide-y divide-zinc-200 border-y border-zinc-200 lg:col-span-7 dark:divide-zinc-800 dark:border-zinc-800">
              {SKILL_GROUPS.map((group, idx) => {
                const isOpen = expandedIndex === idx;
                return (
                  <div key={group.number} className="py-6">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpandedIndex(isOpen ? null : idx)}
                      className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span className="font-mono text-sm font-medium text-zinc-400 tabular-nums dark:text-zinc-500">
                          {group.number}
                        </span>
                        <h3 className="text-lg font-semibold tracking-tight text-zinc-950 sm:text-xl dark:text-zinc-50">
                          {group.title}
                        </h3>
                      </div>

                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:text-zinc-300">
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="mt-4 pl-9 sm:pl-12">
                        <p className="max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                          {group.summary}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-zinc-500 dark:text-zinc-400">
                          <span className="font-medium text-zinc-900 dark:text-zinc-200">
                            Competencies:
                          </span>
                          {group.items.map((item, iIdx) => (
                            <span key={item} className="inline-flex items-center gap-3">
                              <span>{item}</span>
                              {iIdx < group.items.length - 1 && (
                                <span aria-hidden="true">·</span>
                              )}
                            </span>
                          ))}
                        </div>

                        <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                          {group.context}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Education, Experience, Certifications & References */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
              Education &amp; Experience
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance text-zinc-950 sm:text-4xl dark:text-zinc-50">
              Academic foundation &amp; real-world practice
            </h2>
          </div>

          {/* Education & Certifications Block */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  Education
                </span>
                <span className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                  {EDUCATION.period}
                </span>
              </div>
              <h3 className="mt-3 text-base font-semibold text-zinc-950 dark:text-zinc-50">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {EDUCATION.institution}
              </p>
              <p className="mt-4 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                <span className="font-medium text-zinc-800 dark:text-zinc-200">
                  Coursework:{' '}
                </span>
                {EDUCATION.coursework.join(' · ')}
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex items-center gap-2 text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                <Award className="h-4 w-4" aria-hidden="true" />
                Certifications
              </div>
              <div className="mt-3 space-y-4">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.title}>
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {cert.issuer}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {cert.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Career Experience Ledger */}
        <div className="mt-14 border-t border-zinc-200 dark:border-zinc-800">
          {EXPERIENCE.map((item) => (
            <div
              key={`${item.company}-${item.period}`}
              className="grid grid-cols-1 gap-4 border-b border-zinc-200 py-7 md:grid-cols-12 md:items-start md:gap-6 dark:border-zinc-800"
            >
              <div className="font-mono text-xs font-medium text-zinc-500 tabular-nums md:col-span-3 dark:text-zinc-400">
                {item.period}
              </div>
              <div className="md:col-span-4">
                <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                  {item.role}
                </h3>
                <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
                  {item.company} · {item.location}
                </p>
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-zinc-600 md:col-span-5 dark:text-zinc-300">
                {item.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
