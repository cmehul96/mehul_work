// components/CompactProjectCard.tsx
import React from 'react';
import { PortfolioProject, ThemeMode } from '../types'; // Added ThemeMode
import StyledCard from './PixelCard';
import { getThemeByProjectId, getThemeByClientId, defaultLightTheme, defaultDarkTheme } from '../theme';
import { ArrowRightIcon } from '../constants';
import { ForesightMascot } from './ui/foresight-mascot';

import UserInterviewIllustration from './illustrations/UserInterview';
import FieldResearchIllustration from './illustrations/FieldResearch';
import AffinityMappingIllustration from './illustrations/AffinityMapping';
import PrototypingIllustration from './illustrations/Prototyping';
import MetricsIllustration from './illustrations/Metrics';
import PersonaIllustration from './illustrations/Persona';
import SurveyIllustration from './illustrations/Survey';
import DataAnalysisIllustration from './illustrations/DataAnalysis';
import UserJourneyIllustration from './illustrations/UserJourney';

interface CompactProjectCardProps {
  project: PortfolioProject;
  onProjectSelect: (project: PortfolioProject) => void;
  themeMode: ThemeMode; // Added themeMode prop
}

const CompactProjectCard: React.FC<CompactProjectCardProps> = ({ project, onProjectSelect, themeMode }) => {
  // Fetch theme considering the current themeMode
  const projectSpecificTheme = getThemeByProjectId(project.id, themeMode) || 
                               getThemeByClientId(project.client, themeMode) || 
                               (themeMode === 'light' ? defaultLightTheme : defaultDarkTheme);

  const isForesite = project.id === 'project-foresite-command-center';

  return (
    <StyledCard
      theme={projectSpecificTheme}
      className="h-full flex flex-col group cursor-pointer"
      onClick={() => onProjectSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onProjectSelect(project); }}
      aria-label={`View details for project ${project.title}`}
      elevation="md"
    >
      <div className="h-40 w-full overflow-hidden relative flex items-center justify-center bg-black/5">
        {isForesite ? (
          <div className="w-full h-full flex items-center justify-center bg-black">
            <ForesightMascot 
              isVisible={true} 
              isThinking={true}
              size="md"
              brandColor="#4285F4"
              className="scale-[1.5] transition-transform duration-300 group-hover:scale-[1.7]"
            />
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-white p-6 opacity-40 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-300 group-hover:scale-110">
            {project.id === 'project-indihood-saas-ux' && <FieldResearchIllustration primaryColor={projectSpecificTheme.primary} />}
            {project.id === 'project-flipkart-credit-card' && <MetricsIllustration primaryColor={projectSpecificTheme.primary} />}
            {project.id === 'project-uber-pool-diary-study' && <UserJourneyIllustration />}
            {project.id === 'project-swiggy-hf-users' && <DataAnalysisIllustration />}
            {project.id === 'project-google-search-genz' && <UserInterviewIllustration />}
            {project.id === 'project-ai-investing-report' && <AffinityMappingIllustration primaryColor={projectSpecificTheme.primary} />}
          </div>
        )}
      </div>
      <div className="flex-grow flex flex-col p-4 md:p-5 bg-white">
        <h3
          className="text-lg lg:text-xl font-black mb-3 tracking-tighter uppercase line-clamp-2"
          style={{ color: 'black', minHeight: '2.5em' }}
        >
          {project.title}
        </h3>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.slice(0, 2).map((tag, index) => (
            <span
              key={index}
              className="px-2.5 py-1 text-[10px] font-black uppercase tracking-widest border-2 border-black bg-white"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-4 border-t-2 border-black">
          <div className="text-[10px] font-black uppercase tracking-widest flex justify-between items-center" style={{ color: 'black' }}>
            <span>{project.client} &bull; {project.year}</span>
            <span
              className="flex items-center text-white px-3 py-1 border-2 border-black"
              style={{ backgroundColor: projectSpecificTheme.primary }}
            >
              Explore
              <ArrowRightIcon className="ml-1 h-3 w-3" />
            </span>
          </div>
        </div>
      </div>
    </StyledCard>
  );
};

export default CompactProjectCard;
