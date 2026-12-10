import { Activity, BookOpen, CheckCircle2, Database, GitBranch, Server, ShieldCheck } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  type: ProjectItem['visualType'];
  compact?: boolean;
}

export function ProjectVisual({ type, compact = false }: ProjectVisualProps) {
  if (type === 'myglooco') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#E0E7FF] p-5 dark:from-[#111827] dark:via-[#0F172A] dark:to-[#1E293B]">
        <div className="grid w-full max-w-md grid-cols-12 gap-3">
          {/* Mobile Glucose Insight Card */}
          <div className="col-span-7 rounded-xl border border-zinc-200/90 bg-white p-4 shadow-xs dark:border-zinc-700/80 dark:bg-zinc-900">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Glucose Insights
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                In Target Range
              </span>
            </div>

            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="font-mono text-2xl font-semibold text-zinc-950 tabular-nums dark:text-zinc-50">
                108
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">mg/dL</span>
            </div>

            {/* Clean SVG Sparkline */}
            <svg
              viewBox="0 0 200 56"
              className="mt-3 h-12 w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="glucoseFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M 4 40 Q 28 32, 48 34 T 94 22 T 142 28 T 196 16 L 196 54 L 4 54 Z"
                fill="url(#glucoseFill)"
              />
              <path
                d="M 4 40 Q 28 32, 48 34 T 94 22 T 142 28 T 196 16"
                fill="none"
                stroke="#2563EB"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="196" cy="16" r="3.5" fill="#2563EB" />
            </svg>
          </div>

          {/* Right Side Stacked Telemetry */}
          <div className="col-span-5 flex flex-col gap-3">
            <div className="flex-1 rounded-xl border border-zinc-200/90 bg-white p-3.5 shadow-xs dark:border-zinc-700/80 dark:bg-zinc-900">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                <Activity className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                Activity Trend
              </div>
              <div className="mt-1.5 font-mono text-lg font-semibold text-zinc-950 tabular-nums dark:text-zinc-50">
                42 min
              </div>
              <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                Brisk walk logged
              </div>
            </div>

            {!compact && (
              <div className="rounded-xl border border-zinc-200/90 bg-[#111114] p-3.5 text-white shadow-xs dark:border-zinc-700 dark:bg-zinc-950">
                <div className="text-[11px] font-medium text-zinc-400">
                  Python Risk Engine
                </div>
                <div className="mt-1 text-xs font-medium text-zinc-100">
                  Low Glycemic Drift · Synced
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'jhub-backend') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#111114] p-5 text-zinc-100 dark:bg-[#0D0D10]">
        <div className="w-full max-w-sm space-y-3">
          {/* SQL & API Flow Card */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/90 p-4">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5 font-mono text-zinc-200">
                <Database className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                SQL &amp; API Pipeline
              </span>
              <span className="font-mono text-[11px] text-emerald-400">Validated</span>
            </div>

            <div className="mt-3 space-y-2 font-mono text-[11px]">
              <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2">
                <span className="text-zinc-300">POST /api/v1/records/validate</span>
                <span className="text-emerald-400">200 OK</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2">
                <span className="text-zinc-300">SELECT * FROM app_metrics</span>
                <span className="text-[#60A5FA]">Indexed</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-2.5 text-xs">
            <span className="inline-flex items-center gap-2 text-zinc-300">
              <GitBranch className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
              GitHub Feature Branch
            </span>
            <span className="font-mono text-[11px] text-zinc-400">Tests Passing</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'supreme-court-ict') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-zinc-100 to-zinc-200/80 p-5 dark:from-zinc-900 dark:to-zinc-950">
        <div className="w-full max-w-sm rounded-xl border border-zinc-200/90 bg-white p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              <Server className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              Workstation &amp; VPN Ops
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              Ubuntu &amp; Win
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-zinc-50 p-2.5 dark:bg-zinc-950">
              <div className="font-mono text-base font-semibold text-zinc-950 tabular-nums dark:text-zinc-50">
                150+
              </div>
              <div className="mt-0.5 text-[10px] text-zinc-500 dark:text-zinc-400">
                Assets Audited
              </div>
            </div>
            <div className="rounded-lg bg-zinc-50 p-2.5 dark:bg-zinc-950">
              <div className="font-mono text-base font-semibold text-zinc-950 tabular-nums dark:text-zinc-50">
                30+
              </div>
              <div className="mt-0.5 text-[10px] text-zinc-500 dark:text-zinc-400">
                Tickets Closed
              </div>
            </div>
            <div className="rounded-lg bg-zinc-50 p-2.5 dark:bg-zinc-950">
              <div className="font-mono text-base font-semibold text-zinc-950 tabular-nums dark:text-zinc-50">
                15+
              </div>
              <div className="mt-0.5 text-[10px] text-zinc-500 dark:text-zinc-400">
                Nodes Active
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between rounded-lg border border-zinc-100 bg-zinc-50/80 px-3 py-2 text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
            <span>Virtual Court Multimedia</span>
            <span className="font-mono font-medium text-zinc-900 dark:text-zinc-200">
              VPN Verified
            </span>
          </div>
        </div>
      </div>
    );
  }

  // picturebook
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#EFECE6] p-5 dark:bg-zinc-900">
      <div className="grid w-full max-w-sm grid-cols-2 overflow-hidden rounded-xl border border-stone-300/80 bg-[#FAF8F5] shadow-xs dark:border-zinc-700 dark:bg-zinc-950">
        {/* Left Page Illustration */}
        <div className="flex flex-col items-center justify-center border-r border-stone-200 p-5 dark:border-zinc-800">
          <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
            <circle cx="60" cy="48" r="24" fill="#F59E0B" fillOpacity="0.22" />
            <circle cx="60" cy="48" r="14" fill="#D97706" fillOpacity="0.35" />
            <path
              d="M 16 92 Q 42 74, 62 88 T 104 82"
              fill="none"
              stroke="#57534E"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 24 102 Q 52 90, 96 98"
              fill="none"
              stroke="#A8A29E"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Right Page Typography */}
        <div className="flex flex-col justify-between p-4">
          <div className="flex items-center gap-1.5 text-[10px] font-medium text-stone-500 dark:text-zinc-400">
            <BookOpen className="h-3 w-3" aria-hidden="true" />
            Chapter I
          </div>
          <div>
            <p className="font-serif text-sm italic leading-snug text-stone-800 dark:text-zinc-200">
              “Stories shaped for curious young minds.”
            </p>
            <div className="mt-3 space-y-1.5">
              <div className="h-1.5 w-full rounded bg-stone-200 dark:bg-zinc-800" />
              <div className="h-1.5 w-4/5 rounded bg-stone-200 dark:bg-zinc-800" />
              <div className="h-1.5 w-3/5 rounded bg-stone-200 dark:bg-zinc-800" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
