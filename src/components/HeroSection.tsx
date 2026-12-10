import { ArrowDownRight, FileText } from 'lucide-react';
import { PROFILE, PROOF_METRICS } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:px-8 lg:pt-16 lg:pb-20">
      {/* Split-Screen Hero */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        {/* Left Column: Typographic Hierarchy */}
        <div className="flex flex-col justify-between lg:col-span-7 lg:py-2">
          <div>
            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
              {PROFILE.headlineRole} · {PROFILE.location}
            </p>

            <h1 className="mt-6 max-w-2xl text-[clamp(2.3rem,4.3vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-balance text-zinc-950 dark:text-zinc-50">
              Building data-driven software with{' '}
              <span className="font-serif font-normal italic text-[#2563EB] dark:text-[#60A5FA]">
                reliable architecture
              </span>{' '}
              and clean execution.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
              {PROFILE.summary}
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#111114] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-[#2563EB] dark:hover:text-white"
            >
              Explore Selected Work
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:border-zinc-900 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-500 dark:hover:bg-zinc-800"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              View CV &amp; PDF
            </button>
          </div>
        </div>

        {/* Right Column: Editorial Illustrated Avatar */}
        <div className="lg:col-span-5">
          <div className="relative flex h-full min-h-[380px] flex-col items-center justify-end overflow-hidden rounded-2xl border border-zinc-200/90 bg-[#ECECE8] pt-8 dark:border-zinc-800 dark:bg-[#141418]">
            {/* Subtle architectural studio grid lines */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full opacity-40 dark:opacity-20"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="hero-avatar-grid"
                  width="36"
                  height="36"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 36 0 L 0 0 0 36"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.75"
                    className="text-zinc-300 dark:text-zinc-700"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hero-avatar-grid)" />
            </svg>

            {/* Editorial Flat-Vector Developer Avatar */}
            <svg
              viewBox="0 0 360 390"
              className="relative z-10 h-[320px] w-auto sm:h-[360px]"
              role="img"
              aria-label="Illustrated editorial avatar of Terry Mutheu Salee"
            >
              {/* Soft architectural halo arch behind figure */}
              <path
                d="M 60 390 L 60 170 A 120 120 0 0 1 300 170 L 300 390 Z"
                fill="#E0E3EB"
                className="dark:fill-zinc-800/70"
              />

              {/* Shoulders & Dark Navy Collared Shirt */}
              <path
                d="M 52 390 C 56 322, 92 290, 146 280 L 214 280 C 268 290, 304 322, 308 390 Z"
                fill="#162238"
              />
              {/* Inner dark tee layer */}
              <path d="M 152 280 L 180 330 L 208 280 Z" fill="#111114" />
              {/* Crisp shirt collar folds */}
              <path d="M 142 276 L 178 326 L 154 338 L 122 296 Z" fill="#1E2F4D" />
              <path d="M 218 276 L 182 326 L 206 338 L 238 296 Z" fill="#1E2F4D" />
              {/* Shirt placket & subtle button */}
              <path d="M 178 326 L 182 326 L 182 390 L 178 390 Z" fill="#111A2B" />
              <circle cx="180" cy="358" r="4" fill="#94A3B8" />

              {/* Neck */}
              <path
                d="M 158 232 L 202 232 L 204 286 C 192 294, 168 294, 156 286 Z"
                fill="#7D4E38"
              />
              {/* Chin shadow */}
              <path
                d="M 158 240 C 170 256, 190 256, 202 240 L 202 252 C 188 264, 172 264, 158 252 Z"
                fill="#653B27"
                opacity="0.55"
              />

              {/* Braided Hair Back Silhouette */}
              <path
                d="M 116 172 C 112 108, 138 66, 180 66 C 222 66, 248 108, 244 172 C 244 198, 236 220, 226 230 L 134 230 C 124 220, 116 198, 116 172 Z"
                fill="#18181B"
              />

              {/* Ears & Subtle Hoop */}
              <ellipse cx="124" cy="176" rx="9" ry="15" fill="#7D4E38" />
              <ellipse cx="236" cy="176" rx="9" ry="15" fill="#7D4E38" />
              <circle
                cx="121"
                cy="191"
                r="4.5"
                fill="none"
                stroke="#D4D4D8"
                strokeWidth="1.6"
              />

              {/* Face Contour */}
              <path
                d="M 128 148 C 128 102, 150 86, 180 86 C 210 86, 232 102, 232 148 C 232 204, 212 246, 180 246 C 148 246, 128 204, 128 148 Z"
                fill="#8C5941"
              />

              {/* Hairline & Braided Crown Texture */}
              <path
                d="M 124 148 C 126 106, 148 74, 180 74 C 212 74, 234 106, 236 148 C 231 124, 212 102, 180 102 C 148 102, 129 124, 124 148 Z"
                fill="#18181B"
              />
              {/* Subtle Braid Ridge Strokes */}
              <path
                d="M 142 84 C 154 78, 166 76, 180 76 C 194 76, 206 78, 218 84"
                fill="none"
                stroke="#27272A"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="6 6"
              />
              <path
                d="M 126 118 C 134 100, 148 90, 164 86"
                fill="none"
                stroke="#27272A"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="5 5"
              />
              <path
                d="M 234 118 C 226 100, 212 90, 196 86"
                fill="none"
                stroke="#27272A"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="5 5"
              />

              {/* Eyebrows */}
              <path
                d="M 143 147 Q 155 142, 167 147"
                fill="none"
                stroke="#1C1917"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M 193 147 Q 205 142, 217 147"
                fill="none"
                stroke="#1C1917"
                strokeWidth="3.2"
                strokeLinecap="round"
              />

              {/* Eyes */}
              <ellipse cx="155" cy="162" rx="9" ry="5.5" fill="#FAFAF9" />
              <circle cx="156" cy="162" r="4.5" fill="#1C1917" />
              <circle cx="157.5" cy="160.5" r="1.4" fill="#FFFFFF" />

              <ellipse cx="205" cy="162" rx="9" ry="5.5" fill="#FAFAF9" />
              <circle cx="204" cy="162" r="4.5" fill="#1C1917" />
              <circle cx="205.5" cy="160.5" r="1.4" fill="#FFFFFF" />

              {/* Nose */}
              <path
                d="M 180 164 L 176 186 Q 180 192, 188 187"
                fill="none"
                stroke="#633925"
                strokeWidth="2.4"
                strokeLinecap="round"
              />

              {/* Calm Smile */}
              <path
                d="M 164 209 Q 180 218, 196 209"
                fill="none"
                stroke="#583020"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 171 217 Q 180 220, 189 217"
                fill="none"
                stroke="#6D3F2C"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>

            {/* Bottom Caption Strip */}
            <div className="relative z-20 flex w-full items-center justify-between border-t border-zinc-200/80 bg-white/85 px-5 py-3.5 backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-950/85">
              <div>
                <p className="text-xs font-semibold text-zinc-950 dark:text-zinc-100">
                  {PROFILE.name}
                </p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {PROFILE.location}
                </p>
              </div>
              <span className="font-mono text-[11px] font-medium text-[#2563EB] dark:text-[#60A5FA]">
                Python · Java · SQL
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Quantitative Proof Strip */}
      <div className="mt-12 grid grid-cols-2 border-y border-zinc-200 dark:border-zinc-800 lg:grid-cols-4">
        {PROOF_METRICS.map((metric, idx) => (
          <div
            key={metric.label}
            className={`py-6 pr-4 ${
              idx % 2 === 1 ? 'pl-6 border-l border-zinc-200 dark:border-zinc-800 lg:pl-8' : ''
            } ${
              idx >= 2 ? 'border-t border-zinc-200 dark:border-zinc-800 lg:border-t-0 lg:border-l lg:pl-8' : ''
            }`}
          >
            <div className="font-mono text-2xl font-medium tracking-tight text-zinc-950 tabular-nums sm:text-3xl dark:text-zinc-50">
              {metric.value}
            </div>
            <div className="mt-1 text-xs font-medium text-zinc-600 sm:text-sm dark:text-zinc-400">
              {metric.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
