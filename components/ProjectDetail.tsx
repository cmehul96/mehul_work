

import React from 'react';
import { PortfolioProject, ThemeMode } from '../types'; 
import { ChevronLeftIcon } from '../constants';
import { ProjectThemeColors } from '../theme';
import CompactProjectCard from './CompactProjectCard';

import IndihoodProjectDetail from './project_details/IndihoodProjectDetail';
import DefaultProjectLayout from './project_details/DefaultProjectLayout';
import FlipkartCreditCardProjectDetail from './project_details/FlipkartCreditCardProjectDetail';
import UberPoolDiaryStudyProjectDetail from './project_details/UberPoolDiaryStudyProjectDetail';
import SwiggyHFUsersProjectDetail from './project_details/SwiggyHFUsersProjectDetail';
import GoogleSearchGenZProjectDetail from './project_details/GoogleSearchGenZProjectDetail';
import ForesiteCommandCenterProjectDetail from './project_details/ForesiteCommandCenterProjectDetail';
import AIInvestingProjectDetail from './project_details/AIInvestingProjectDetail';


interface ProjectDetailProps {
  project: PortfolioProject;
  onBack: () => void;
  theme: ProjectThemeColors; 
  themeMode: ThemeMode; // Added themeMode prop
  allProjects: PortfolioProject[];
  onProjectSelect: (project: PortfolioProject) => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack, theme, themeMode, allProjects, onProjectSelect }) => {
  const useWideLayout = [
    "project-ai-investing-report",
    "project-foresite-command-center",
    "project-indihood-saas-ux",
    "project-flipkart-credit-card",
    "project-uber-pool-diary-study",
    "project-swiggy-hf-users",
    "project-google-search-genz"
  ].includes(project.id);

  const renderProjectContent = () => {
    const projectSpecificTheme = theme; 

    switch (project.id) {
      case "project-ai-investing-report":
        return <AIInvestingProjectDetail project={project} themeColors={projectSpecificTheme} />;
      case "project-foresite-command-center":
        return <ForesiteCommandCenterProjectDetail project={project} themeColors={projectSpecificTheme} />;
      case "project-indihood-saas-ux":
      case "project-avanti-banking":
        return <IndihoodProjectDetail project={project} themeColors={projectSpecificTheme} />;
      case "project-flipkart-credit-card":
      case "project-flipkart-fintech":
        return <FlipkartCreditCardProjectDetail project={project} themeColors={projectSpecificTheme} />;
      case "project-uber-pool-diary-study":
        return <UberPoolDiaryStudyProjectDetail project={project} themeColors={projectSpecificTheme} />;
      case "project-swiggy-hf-users":
      case "project-india-next-swiggy":
        return <SwiggyHFUsersProjectDetail project={project} themeColors={projectSpecificTheme} />;
      case "project-google-search-genz":
        return <GoogleSearchGenZProjectDetail project={project} themeColors={projectSpecificTheme} />;
      default:
        return <DefaultProjectLayout project={project} themeColors={projectSpecificTheme} />;
    }
  };

  const otherProjects = allProjects.filter(p => p.id !== project.id).slice(0, 3);

  return (
    <div style={{ backgroundColor: 'transparent' }} className="pb-32 pt-12 md:pt-16 transition-colors duration-300">
      <div className={`container mx-auto px-6 sm:px-8 lg:px-12 ${useWideLayout ? 'max-w-[1400px]' : 'max-w-4xl'}`}>
        
        <div className="flex justify-start mb-12">
          <button
            onClick={onBack}
            className="flex items-center gap-3 px-6 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 backdrop-blur-xl border border-white/10 shadow-2xl group active:scale-95"
            style={{ 
              backgroundColor: `${theme.primary}15`,
              color: theme.primary,
            }}
          >
            <ChevronLeftIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to Case Studies
          </button>
        </div>

        <div className="relative">
          {renderProjectContent()}
        </div>

        {otherProjects.length > 0 && (
          <section className="mt-40 pt-24" style={{borderTop: `1px solid ${theme.glassBorder}`}}>
            <h3 className="text-4xl md:text-5xl font-black mb-20 text-center tracking-tighter" style={{color: theme.glassHeadingColor}}>
              Next Case Studies
            </h3>
            <div className={`grid grid-cols-1 ${otherProjects.length === 2 ? 'sm:grid-cols-2' : ''} ${otherProjects.length >= 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : ''} gap-8`}>
              {otherProjects.map(p => (
                <CompactProjectCard
                  key={p.id}
                  project={p}
                  onProjectSelect={onProjectSelect}
                  themeMode={themeMode}
                />
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
};

export default ProjectDetail;
