import React, { useState, useEffect } from 'react';
import { Navbar, navItems } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProcessSection } from './components/ProcessSection';
import { Footer } from './components/Footer';

export function App() {
  const [activeSection, setActiveSection] = useState('hero');

  // Handle section scroll navigation
  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Intersection Observer to highlight active navbar section during scroll
  useEffect(() => {
    const sectionIds = navItems.map((item) => item.sectionId);
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0,
    };

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-transparent text-textPrimary selection:bg-accent selection:text-white font-sans antialiased">
      {/* 1. Navbar */}
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      {/* 2. Hero Section */}
      <HeroSection onExploreProjects={() => scrollToSection('work')} />

      {/* 3. About Section */}
      <AboutSection />

      {/* 4. Skills Section */}
      <SkillsSection />

      {/* 5. Projects Section (Selected Work) */}
      <ProjectsSection />

      {/* 6. Experience Section */}
      <ExperienceSection />

      {/* 7. Process Section (My Process) */}
      <ProcessSection />

      {/* 8. Contact & Footer */}
      <Footer />
    </div>
  );
}

export default App;
