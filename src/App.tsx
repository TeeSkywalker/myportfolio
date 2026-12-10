import { useEffect, useState } from 'react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactFooter } from './components/ContactFooter';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ResumeModal } from './components/ResumeModal';
import { SelectedWorks } from './components/SelectedWorks';
import { MarqueeDivider, ServicesAndAbout } from './components/ServicesAndAbout';
import { ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [preselectedScope, setPreselectedScope] = useState<string | undefined>(undefined);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('portfolio_theme') === 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('portfolio_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('portfolio_theme', 'light');
    }
  }, [isDark]);

  const scrollToContact = (scope?: string) => {
    if (scope) {
      setPreselectedScope(scope);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#111114] transition-colors duration-200 dark:bg-[#0B0B0D] dark:text-[#F4F4F2]">
      <Navbar onStartProject={() => scrollToContact()} />

      <main>
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <MarqueeDivider />
        <SelectedWorks onSelectProject={setSelectedProject} />
        <ServicesAndAbout />
      </main>

      <ContactFooter
        preselectedScope={preselectedScope}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        onInquireSimilar={(category) => {
          setSelectedProject(null);
          scrollToContact(category);
        }}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
