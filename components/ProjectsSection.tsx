import React from 'react';
import { PortfolioProject, ThemeMode } from '../types';
import Section from './Section';
import { ProjectThemeColors, getThemeByProjectId, getThemeByClientId, defaultLightTheme, defaultDarkTheme } from '../theme';
import { ArrowRightIcon } from '../constants';
import { ForesightMascot } from './ui/foresight-mascot';

interface ProjectCardProps {
  project: PortfolioProject;
  onProjectSelect: (project: PortfolioProject) => void;
  themeMode: ThemeMode; // Added themeMode
}

export const ProjectCardComponent: React.FC<ProjectCardProps & { isFeatured?: boolean }> = ({ project, onProjectSelect, themeMode, isFeatured }) => {
  const projectSpecificTheme = getThemeByProjectId(project.id, themeMode) || 
                               getThemeByClientId(project.client, themeMode) || 
                               (themeMode === 'light' ? defaultLightTheme : defaultDarkTheme); 

  const isForesite = project.id === 'project-foresite-command-center';

  return (
    <div
        className={`group relative rounded-[2rem] overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-[1.02] cursor-pointer ${isFeatured ? 'md:col-span-2 md:row-span-2' : 'col-span-1'}`}
        onClick={() => onProjectSelect(project)}
        style={{ 
          backgroundColor: projectSpecificTheme.surfaceContainerLow,
          boxShadow: projectSpecificTheme.shadows.xl
        }}
    >
      <div className={`${isFeatured ? 'h-[400px] md:h-full' : 'h-64'} w-full overflow-hidden relative flex items-center justify-center bg-black/5`}>
        {isForesite ? (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a]">
            <ForesightMascot 
              isVisible={true} 
              isThinking={true}
              size="lg"
              brandColor={projectSpecificTheme.primary}
              className="scale-[2] transition-transform duration-700 group-hover:scale-[2.2]"
            />
          </div>
        ) : (
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
            loading="lazy"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
        
        <div className="absolute inset-0 p-8 flex flex-col justify-end">
          <div className="flex flex-wrap gap-2 mb-4 transform translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            {project.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full backdrop-blur-md"
                style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' }}
              >
                {tag}
              </span>
            ))}
          </div>
          
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-black text-white leading-tight mb-2 tracking-tight">
            {project.id === 'project-foresite-command-center' ? 'Foresite' : project.title.split('–')[0]}
          </h3>
          
          <p className="text-white/70 text-sm md:text-base line-clamp-2 max-w-lg mb-4 transform translate-y-4 opacity-0 transition-all duration-500 delay-75 group-hover:translate-y-0 group-hover:opacity-100">
            {project.shortDescription}
          </p>

          <div className="flex items-center justify-between mt-2">
            <span className="text-white/50 text-[10px] font-bold uppercase tracking-[0.2em]">
              {project.client} &bull; {project.year}
            </span>
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group-hover:w-32"
              style={{ backgroundColor: projectSpecificTheme.primary }}
            >
              <div className="flex items-center px-4 overflow-hidden whitespace-nowrap">
                <span className="text-xs font-bold text-white mr-2 hidden group-hover:inline">Explore Case</span>
                <ArrowRightIcon className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ProjectsSectionProps {
  projects: PortfolioProject[];
  onProjectSelect: (project: PortfolioProject) => void;
  theme: ProjectThemeColors;
  themeMode: ThemeMode; 
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects, onProjectSelect, theme, themeMode }) => {
  return (
    <Section
      id="projects"
      title="Selected Works"
      className="!py-24 md:!py-40"
      containerClassName="max-w-[1400px]"
      titleClassName="!text-5xl md:!text-7xl !font-black !tracking-tighter !mb-20 !text-center"
      style={{ backgroundColor: 'transparent' }}
      theme={theme}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {projects.map((project, index) => (
          <ProjectCardComponent 
            key={project.id} 
            project={project} 
            onProjectSelect={onProjectSelect} 
            themeMode={themeMode}
            isFeatured={index === 0}
          />
        ))}
      </div>
    </Section>
  );
};

export default ProjectsSection;
