

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import ProjectDetail from './components/ProjectDetail';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { NAV_ITEMS, CONTACT_INFO, PORTFOLIO_PROJECTS, EXPERIENCE_DATA, SKILLS_DATA, EDUCATION_DATA } from './constants';
import { PortfolioProject, ThemeMode } from './types';
import { 
  getThemeByProjectId, 
  getThemeByClientId, 
  defaultLightTheme, 
  defaultDarkTheme, 
  ProjectThemeColors, 
} from './theme';

const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const [currentTheme, setCurrentTheme] = useState<ProjectThemeColors>(defaultLightTheme);
  const [activeSectionId, setActiveSectionId] = useState<string>(NAV_ITEMS[0].href.substring(1));


  const toggleThemeMode = () => {
    setThemeMode(prevMode => (prevMode === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    const baseTheme = themeMode === 'light' ? defaultLightTheme : defaultDarkTheme;
    if (selectedProject) {
      const projectSpecificTheme = getThemeByProjectId(selectedProject.id, themeMode) || getThemeByClientId(selectedProject.client, themeMode);
      setCurrentTheme(projectSpecificTheme);
    } else {
      setCurrentTheme(baseTheme);
    }
  }, [selectedProject, themeMode]);

  useEffect(() => {
    const selectionBgToUse = currentTheme.primary || (themeMode === 'light' ? defaultLightTheme.primary : defaultDarkTheme.primary);
    const selectionTextToUse = currentTheme.onPrimary || (themeMode === 'light' ? defaultLightTheme.onPrimary : defaultDarkTheme.onPrimary);

    document.documentElement.style.setProperty('--selection-bg', selectionBgToUse);
    document.documentElement.style.setProperty('--selection-text', selectionTextToUse);

    document.body.style.backgroundColor = currentTheme.background;
    document.body.style.color = currentTheme.onBackground;

  }, [currentTheme, themeMode]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const viewportHeight = window.innerHeight;
      let newActiveSectionId = NAV_ITEMS[0].href.substring(1); // Default to home

      // Threshold for activating a section when its top is within this portion of the viewport from the top
      const offset = viewportHeight * 0.4; 

      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const sectionId = NAV_ITEMS[i].href.substring(1);
        const element = document.getElementById(sectionId);
        if (element) {
          if (element.offsetTop <= scrollPosition + offset) {
            newActiveSectionId = sectionId;
            break; 
          }
        }
      }
      // Special case for "home" if nothing else is active and near top
      if (scrollPosition < viewportHeight * 0.5 && newActiveSectionId !== NAV_ITEMS[0].href.substring(1)) {
        const projectsSection = document.getElementById('projects');
        if (projectsSection && scrollPosition < projectsSection.offsetTop - viewportHeight / 2) {
             newActiveSectionId = NAV_ITEMS[0].href.substring(1);
        } else if (!document.getElementById(newActiveSectionId) || document.getElementById(newActiveSectionId)!.offsetTop > scrollPosition + offset) {
            // If the determined section is actually too far down, default to home when at top.
             newActiveSectionId = NAV_ITEMS[0].href.substring(1);
        }
      }


      setActiveSectionId(newActiveSectionId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check on load
    return () => window.removeEventListener('scroll', handleScroll);
  }, []); // Empty dependency array means this runs once on mount and cleans up on unmount


  const handleProjectSelect = (project: PortfolioProject) => {
    setSelectedProject(project);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseProjectView = (targetId: string = 'projects') => {
    setSelectedProject(null);
    setTimeout(() => {
      if (targetId === 'home' || targetId === '#home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveSectionId('home');
      } else {
        const sectionIdToScroll = targetId.startsWith('#') ? targetId.substring(1) : targetId;
        const section = document.getElementById(sectionIdToScroll);
        if (section) {
          section.scrollIntoView({ behavior: 'smooth' });
          setActiveSectionId(sectionIdToScroll); 
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          setActiveSectionId('home');
        }
      }
    }, 0);
  };

  const handleLogoClick = () => {
    if (selectedProject) {
      handleCloseProjectView('home');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSectionId('home');
    }
  };

  const handleNavItemClick = (targetId: string) => {
    const sectionIdToScroll = targetId.startsWith('#') ? targetId.substring(1) : targetId;
    if (selectedProject) {
      handleCloseProjectView(targetId);
    } else {
      const section = document.getElementById(sectionIdToScroll);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        setActiveSectionId(sectionIdToScroll);
      }
    }
  };

  const handleViewWorkClick = () => {
    handleNavItemClick('#projects');
  };


  return (
    <div
      className="min-h-screen font-sans transition-colors duration-300 ease-in-out"
      style={{
        backgroundColor: 'transparent', 
        color: currentTheme.onBackground,
      } as React.CSSProperties}
    >
      <Navbar
        navItems={NAV_ITEMS}
        theme={currentTheme}
        onLogoClick={handleLogoClick}
        onNavItemClick={handleNavItemClick}
        themeMode={themeMode}
        toggleThemeMode={toggleThemeMode}
        activeSectionId={activeSectionId}
      />
      <main className="pt-16 md:pt-18">
        {selectedProject ? (
          <ProjectDetail
            project={selectedProject}
            onBack={() => handleCloseProjectView('projects')}
            theme={currentTheme}
            themeMode={themeMode} // Pass themeMode
            allProjects={PORTFOLIO_PROJECTS}
            onProjectSelect={handleProjectSelect}
          />
        ) : (
          <>
            <Hero
              name={CONTACT_INFO.name}
              title={CONTACT_INFO.title}
              tagline={CONTACT_INFO.tagline}
              briefIntro={CONTACT_INFO.briefIntro}
              contactLinks={{
                email: CONTACT_INFO.email,
                phone: CONTACT_INFO.phone,
                linkedin: CONTACT_INFO.linkedin,
                linkedinDisplay: CONTACT_INFO.linkedinDisplay
              }}
              theme={currentTheme}
              onViewWorkClick={handleViewWorkClick} // Pass onViewWorkClick
            />
            <ProjectsSection
              projects={PORTFOLIO_PROJECTS}
              onProjectSelect={handleProjectSelect}
              theme={currentTheme}
              themeMode={themeMode}
            />
            <ExperienceSection experiences={EXPERIENCE_DATA} theme={currentTheme} />
            <SkillsSection skills={SKILLS_DATA} theme={currentTheme} />
            <EducationSection education={EDUCATION_DATA} theme={currentTheme} />
            <ContactSection
              contactInfo={{
                email: CONTACT_INFO.email,
                phone: CONTACT_INFO.phone,
                linkedin: CONTACT_INFO.linkedin,
                linkedinDisplay: CONTACT_INFO.linkedinDisplay
              }}
              theme={currentTheme}
            />
          </>
        )}
      </main>
      <Footer name={CONTACT_INFO.name} theme={currentTheme} />
    </div>
  );
};

export default App;
