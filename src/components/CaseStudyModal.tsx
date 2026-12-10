import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import { useEffect } from 'react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onInquireSimilar: (category: string) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onSelectProject,
  onInquireSimilar,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = PROJECTS.findIndex((p) => p.id === project.id);
        onSelectProject(PROJECTS[(idx + 1) % PROJECTS.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = PROJECTS.findIndex((p) => p.id === project.id);
        onSelectProject(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onSelectProject]);

  if (!project) return null;

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-zinc-200 bg-[#F7F7F5] shadow-2xl dark:border-zinc-800 dark:bg-[#111114]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-zinc-200 bg-[#F7F7F5]/95 px-6 py-4 backdrop-blur-md dark:border-zinc-800 dark:bg-[#111114]/95">
          <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.organization}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-500"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          <h2
            id="case-study-title"
            className="max-w-2xl text-2xl font-semibold tracking-tight text-balance text-zinc-950 sm:text-3xl dark:text-zinc-50"
          >
            {project.title}
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
            {project.summary}
          </p>

          {/* Architectural Visual Preview */}
          <div className="mt-6 h-[260px] overflow-hidden rounded-xl border border-zinc-200 sm:h-[320px] dark:border-zinc-800">
            <ProjectVisual type={project.visualType} />
          </div>

          {/* 3-Column Highlights Strip */}
          <div className="mt-6 grid grid-cols-1 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-950">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="p-5">
                <div className="font-mono text-xl font-medium text-zinc-950 tabular-nums sm:text-2xl dark:text-zinc-50">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Metadata & Narrative Split */}
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="space-y-5 md:col-span-4">
              <div>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Role
                </div>
                <div className="mt-1 text-sm font-medium text-zinc-950 dark:text-zinc-100">
                  {project.role}
                </div>
              </div>
              <div>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Stack / Window
                </div>
                <div className="mt-1 font-mono text-sm text-zinc-950 tabular-nums dark:text-zinc-100">
                  {project.timeline}
                </div>
              </div>
              <div>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Key Contributions
                </div>
                <ul className="mt-2 space-y-1.5">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                    >
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6 md:col-span-8">
              <div>
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                  Context &amp; Technical Problem
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                  {project.challenge}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                  Implementation &amp; Execution
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                  {project.solution}
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onInquireSimilar(project.category)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  Discuss This Work
                </button>
              </div>
            </div>
          </div>

          {/* Prev / Next Navigation */}
          <div className="mt-10 flex items-center justify-between gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="group inline-flex min-h-[40px] items-center gap-2 text-left text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span className="max-w-[160px] truncate sm:max-w-xs">
                {prevProject.title}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="group inline-flex min-h-[40px] items-center gap-2 text-right text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              <span className="max-w-[160px] truncate sm:max-w-xs">
                {nextProject.title}
              </span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
