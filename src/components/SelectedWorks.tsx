import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface SelectedWorksProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: Array<'All Works' | ProjectCategory> = [
  'All Works',
  'Mobile & Python',
  'Software & APIs',
  'Systems & Linux',
  'Creative & Editorial',
];

export function SelectedWorks({ onSelectProject }: SelectedWorksProps) {
  const [activeFilter, setActiveFilter] = useState<'All Works' | ProjectCategory>('All Works');

  const filteredProjects =
    activeFilter === 'All Works'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const isAllView = activeFilter === 'All Works';

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
      {/* Section Header + Interactive Filter Controls */}
      <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-end dark:border-zinc-800">
        <div>
          <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
            Selected Work &amp; Engineering Experience
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance text-zinc-950 sm:text-4xl dark:text-zinc-50">
            Applications, APIs &amp; systems delivered
          </h2>
        </div>

        {/* Interactive Filter Segmented Control */}
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-zinc-200/70 p-1 dark:bg-zinc-900"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option;
            return (
              <button
                key={option}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveFilter(option)}
                className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:text-sm ${
                  isActive
                    ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Asymmetric Bento Grid (7+5, 6+6 in All Works) */}
      <div
        className={`mt-10 grid grid-cols-1 gap-6 ${
          isAllView ? 'lg:grid-cols-12' : 'md:grid-cols-2'
        }`}
      >
        {filteredProjects.map((project, index) => {
          let colSpanClass = '';
          let heightClass = 'h-[260px]';
          if (isAllView) {
            if (index === 0) {
              colSpanClass = 'lg:col-span-7';
              heightClass = 'h-[260px] sm:h-[300px]';
            } else if (index === 1) {
              colSpanClass = 'lg:col-span-5';
              heightClass = 'h-[260px] sm:h-[300px]';
            } else {
              colSpanClass = 'lg:col-span-6';
              heightClass = 'h-[250px]';
            }
          }

          return (
            <article
              key={project.id}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white transition-colors duration-200 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700 ${colSpanClass}`}
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                {/* Bespoke Architectural Preview Container */}
                <div className={`relative w-full overflow-hidden border-b border-zinc-100 dark:border-zinc-900 ${heightClass}`}>
                  <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                    <ProjectVisual type={project.visualType} compact={index === 1 && isAllView} />
                  </div>
                </div>

                {/* Editorial Card Content — Zero-Pill Metadata */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.organization}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB] dark:text-zinc-500 dark:group-hover:text-[#60A5FA]"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-[#2563EB] sm:text-xl dark:text-zinc-50 dark:group-hover:text-[#60A5FA]">
                      {project.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.summary}
                    </p>
                  </div>

                  {/* Single Key Proof Metric Footer */}
                  <div className="mt-5 flex items-baseline gap-2 border-t border-zinc-100 pt-4 dark:border-zinc-900">
                    <span className="font-mono text-sm font-medium text-zinc-950 tabular-nums dark:text-zinc-100">
                      {project.metrics[0].value}
                    </span>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      {project.metrics[0].label}
                    </span>
                  </div>
                </div>
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
