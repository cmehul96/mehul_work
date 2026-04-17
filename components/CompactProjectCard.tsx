// components/CompactProjectCard.tsx
import React from 'react';
import { PortfolioProject, ThemeMode } from '../types'; // Added ThemeMode
import StyledCard from './GlassCard';
import { getThemeByProjectId, getThemeByClientId, defaultLightTheme, defaultDarkTheme } from '../theme';
import { ArrowRightIcon } from '../constants';
import { ForesightMascot } from './ui/foresight-mascot';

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
      className="h-full flex flex-col group cursor-pointer transition-all duration-300 ease-in-out hover:-translate-y-1 focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-transparent"
      onClick={() => onProjectSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onProjectSelect(project); }}
      aria-label={`View details for project ${project.title}`}
      elevation="md"
      style={{ '--tw-ring-color': projectSpecificTheme.primary, '--tw-ring-offset-color': projectSpecificTheme.glassBg } as React.CSSProperties}
    >
      <div className="h-40 w-full overflow-hidden rounded-t-lg relative flex items-center justify-center bg-black/5"> {/* Slightly smaller image height */}
        {isForesite ? (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a]">
            <ForesightMascot 
              isVisible={true} 
              isThinking={true}
              size="md"
              brandColor={projectSpecificTheme.primary}
              className="scale-125 transition-transform duration-300 group-hover:scale-[1.35]"
            />
          </div>
        ) : (
          <img
            src={project.imageUrl}
            alt={`Visual for ${project.title}`}
            className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
            loading="lazy"
          />
        )}
      </div>
      <div className="flex-grow flex flex-col p-4 md:p-5"> {/* Standard padding */}
        <h3
          className="text-lg lg:text-xl font-semibold mb-2 tracking-tight group-hover:text-opacity-90 line-clamp-2" // Title styling
          style={{ color: projectSpecificTheme.glassHeadingColor, minHeight: '2.5em' /* Approx 2 lines */ }}
        >
          {project.title}
        </h3>

        {/* Tags section - limited to 2-3 tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.tags.slice(0, 2).map((tag, index) => (
            <span
              key={index}
              className="px-2.5 py-1 text-xs font-medium rounded-full"
              style={{ backgroundColor: projectSpecificTheme.primaryContainer, color: projectSpecificTheme.onPrimaryContainer }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer with client/year and view project link */}
        <div className="mt-auto pt-3 border-t" style={{ borderColor: projectSpecificTheme.glassBorder }}>
          <div className="text-xs flex justify-between items-center" style={{ color: projectSpecificTheme.glassTextMuted }}>
            <span>{project.client} &bull; {project.year}</span>
            <span className="flex items-center font-medium transition-colors duration-200 group-hover:text-opacity-90" style={{ color: projectSpecificTheme.primary }}>
              View
              <ArrowRightIcon className="ml-1 h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </div>
    </StyledCard>
  );
};

export default CompactProjectCard;
