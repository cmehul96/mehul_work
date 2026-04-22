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

import StyledCard from './PixelCard';

export const ProjectCardComponent: React.FC<ProjectCardProps & { isFeatured?: boolean }> = ({ project, onProjectSelect, themeMode, isFeatured }) => {
  const isForesite = project.id === 'project-foresite-command-center';
  const projectTheme = getThemeByProjectId(project.id, themeMode);

  return (
    <StyledCard
        theme={projectTheme}
        elevation={isFeatured ? "xl" : "lg"}
        className={`group relative overflow-hidden cursor-pointer ${isFeatured ? 'md:col-span-2 md:row-span-2' : 'col-span-1'}`}
        onClick={() => onProjectSelect(project)}
    >
      <div className={`${isFeatured ? 'h-[400px] md:h-[500px]' : 'h-64'} w-full overflow-hidden relative flex items-center justify-center bg-black/5`}>
        {isForesite ? (
          <div className="w-full h-full flex items-center justify-center bg-black">
            <ForesightMascot 
              isVisible={true} 
              isThinking={true}
              size="lg"
              brandColor="#4285F4"
              className="scale-[2] transition-transform duration-700 group-hover:scale-[2.2]"
            />
          </div>
        ) : (
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-transform duration-700 ease-out group-hover:scale-110"
            loading="lazy"
          />
        )}
        <div className="absolute inset-0 bg-black/40 transition-opacity duration-500 group-hover:opacity-20" />
        
        <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black via-transparent to-transparent">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 text-[10px] font-black uppercase tracking-widest border-2 border-white bg-black text-white"
              >
                {tag}
              </span>
            ))}
          </div>
          
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-black text-white leading-tight mb-2 tracking-tighter uppercase">
            {project.id === 'project-foresite-command-center' ? 'Foresite' : project.title.split('–')[0]}
          </h3>
          
          <p className="text-white/90 text-sm md:text-base line-clamp-2 max-w-lg mb-4 font-bold">
            {project.shortDescription}
          </p>

          <div className="flex items-center justify-between mt-2">
            <span className="text-white/70 text-[10px] font-black uppercase tracking-widest bg-black px-2 py-1 border border-white/20">
              {project.client} &bull; {project.year}
            </span>
            <div 
              className="text-white px-6 py-3 text-xs font-black uppercase tracking-widest border-2 border-black flex items-center gap-2"
              style={{ backgroundColor: projectTheme.primary }}
            >
              Explore Case
              <ArrowRightIcon className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>
    </StyledCard>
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
