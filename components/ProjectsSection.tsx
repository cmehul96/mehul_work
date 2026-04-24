import React from 'react';
import { PortfolioProject, ThemeMode } from '../types';
import Section from './Section';
import { ProjectThemeColors, getThemeByProjectId } from '../theme';
import { ArrowRightIcon } from '../constants';
import StyledCard from './PixelCard';

// New Pixel Art Illustrations
import IndihoodMap from './illustrations/IndihoodMap';
import UberPoolIllustration from './illustrations/UberPoolIllustration';
import SwiggyAnalytics from './illustrations/SwiggyAnalytics';
import FlipkartPayments from './illustrations/FlipkartPayments';
import InvestingInsights from './illustrations/InvestingInsights';
import HeroIllustration from './illustrations/HeroIllustration';

interface ProjectCardProps {
  project: PortfolioProject;
  onProjectSelect: (project: PortfolioProject) => void;
  themeMode: ThemeMode;
  span: 'featured' | 'tall' | 'wide' | 'regular';
}

const ProjectCardComponent: React.FC<ProjectCardProps> = ({ project, onProjectSelect, themeMode, span }) => {
  const projectTheme = getThemeByProjectId(project.id, themeMode);

  const spanClasses = {
    featured: 'md:col-span-2 md:row-span-2 min-h-[500px]',
    tall: 'md:row-span-2 min-h-[500px]',
    wide: 'md:col-span-2 min-h-[300px]',
    regular: 'col-span-1 min-h-[300px]'
  };

  const renderIllustration = () => {
    const props = { primaryColor: projectTheme.primary, className: "w-full h-full object-contain p-8" };
    if (project.id.includes('foresite-command-center')) return <HeroIllustration {...props} />;
    if (project.id.includes('ai-investing')) return <InvestingInsights {...props} />;
    if (project.id.includes('indihood')) return <IndihoodMap {...props} />;
    if (project.id.includes('swiggy')) return <SwiggyAnalytics {...props} />;
    if (project.id.includes('uber')) return <UberPoolIllustration {...props} />;
    if (project.id.includes('flipkart')) return <FlipkartPayments {...props} />;
    return <HeroIllustration {...props} />;
  };

  return (
    <StyledCard
        theme={projectTheme}
        elevation={span === 'featured' ? "xl" : "lg"}
        className={`group relative overflow-hidden cursor-pointer ${spanClasses[span]}`}
        onClick={() => onProjectSelect(project)}
    >
      <div className="w-full h-full flex flex-col">
        {/* Illustration Area */}
        <div className="flex-grow bg-white border-b-4 border-black relative overflow-hidden flex items-center justify-center">
           <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
              {renderIllustration()}
           </div>
           <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        </div>
        
        {/* Content Area */}
        <div className="p-6 md:p-8 bg-white">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.slice(0, 2).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 text-[10px] font-black uppercase tracking-widest border-2 border-black"
                style={{ backgroundColor: projectTheme.primaryContainer, color: projectTheme.onPrimaryContainer }}
              >
                {tag}
              </span>
            ))}
          </div>
          
          <h3 className="text-xl md:text-2xl font-black text-black leading-tight mb-2 tracking-tighter uppercase">
            {project.title.split(':')[0]}
          </h3>
          
          <p className="text-black/70 text-sm line-clamp-2 mb-6 font-bold">
            {project.shortDescription}
          </p>

          <div className="flex items-center justify-between">
            <span className="text-black/50 text-[10px] font-black uppercase tracking-widest">
              {project.client}
            </span>
            <div 
              className="px-4 py-2 text-[10px] font-black uppercase tracking-widest border-4 border-black flex items-center gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1"
              style={{ backgroundColor: projectTheme.primary, color: 'white' }}
            >
              Case Study
              <ArrowRightIcon className="h-3 w-3" />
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
  // Balanced 3-column bento layout
  const spans: ('featured' | 'tall' | 'wide' | 'regular')[] = [
    'featured', // Foresite
    'tall',     // AI Investing
    'regular',  // Indihood
    'regular',  // Swiggy
    'wide',     // Uber
    'regular',  // Flipkart
  ];

  return (
    <Section
      id="projects"
      title="Strategic Research Case Studies"
      className="!py-24 md:!py-40"
      containerClassName="max-w-[1400px]"
      titleClassName="!text-5xl md:!text-7xl !font-black !tracking-tighter !mb-24 !text-center uppercase"
      style={{ backgroundColor: 'transparent' }}
      theme={theme}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {projects.map((project, index) => (
          <ProjectCardComponent 
            key={project.id} 
            project={project} 
            onProjectSelect={onProjectSelect} 
            themeMode={themeMode}
            span={spans[index % spans.length]}
          />
        ))}
      </div>
    </Section>
  );
};

export default ProjectsSection;
