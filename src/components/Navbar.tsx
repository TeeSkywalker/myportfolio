import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onStartProject: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Background', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onStartProject }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-[#F7F7F5]/90 backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#0B0B0D]/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#"
          className="shrink-0 whitespace-nowrap text-lg font-semibold tracking-tight text-zinc-950 transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:text-zinc-50"
        >
          {PROFILE.shortName}
        </a>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative shrink-0 whitespace-nowrap py-1 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA button (+ mobile toggle on < md) */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onStartProject}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#111114] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] md:inline-flex dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-[#2563EB] dark:hover:text-white"
          >
            Get in Touch
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-900 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] md:hidden dark:border-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-900"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-[#F7F7F5] px-6 py-5 md:hidden dark:border-zinc-800 dark:bg-[#0B0B0D]">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center text-base font-medium text-zinc-800 transition-colors hover:text-[#2563EB] dark:text-zinc-200"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartProject();
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#111114] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-[#2563EB] dark:hover:text-white"
            >
              Get in Touch
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
