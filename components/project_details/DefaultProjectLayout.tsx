
import React from 'react';
import { PortfolioProject } from '../../types';
import { ProjectThemeColors } from '../../theme';
import Paragraph from '../ui_elements/Paragraph';
import StyledList from '../ui_elements/StyledList';
import UserInterviewIllustration from '../illustrations/UserInterview';
import DataAnalysisIllustration from '../illustrations/DataAnalysis';
import UserJourneyIllustration from '../illustrations/UserJourney';
import MetricsIllustration from '../illustrations/Metrics';
import FieldResearchIllustration from '../illustrations/FieldResearch';

interface DefaultProjectLayoutProps {
  project: PortfolioProject;
  themeColors: ProjectThemeColors; 
}

const DefaultProjectLayout: React.FC<DefaultProjectLayoutProps> = ({ project, themeColors: theme }) => {
  const pageContextTheme = {
    ...theme,
    glassTextPrimary: theme.textColorPrimary,
    glassTextSecondary: theme.textColorSecondary,
    glassTextMuted: theme.textColorMuted,
    glassHeadingColor: theme.headingColor,
  };

  return (
    <div className="animate-in fade-in duration-700">
      {/* Cinematic Header */}
      <header className="mb-24 space-y-10">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-12 h-[1px]" style={{ backgroundColor: theme.primary }}></span>
            <span className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color: theme.primary }}>
              {project.client} &bull; {project.year}
            </span>
          </div>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.85] py-4" style={{ color: theme.headingColor }}>
            {project.title.split('–')[0]}
          </h1>
        </div>

        <div className="relative w-full aspect-[21/9] border-8 border-black overflow-hidden group bg-white flex items-center justify-center p-12" style={{ boxShadow: '16px 16px 0px 0px rgba(0,0,0,1)' }}>
          <div className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110">
             <MetricsIllustration primaryColor={theme.primary} secondaryColor={theme.secondary} />
          </div>
          <div className="absolute inset-0 bg-black/5" />
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        
        {/* Sidebar: Role & Tags */}
        <aside className="lg:col-span-4 space-y-12">
          <div className="space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest opacity-40">Role & Focus</h3>
            <p className="text-xl font-bold tracking-tight">{project.role || "Lead UX Researcher"}</p>
          </div>

          <div className="space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest opacity-40">Methodologies</h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, i) => (
                <span key={i} className="px-4 py-2  text-sm font-semibold border" style={{ borderColor: theme.glassBorder, backgroundColor: `${theme.primary}05` }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </aside>

        {/* Storytelling Narrative */}
        <main className="lg:col-span-8 space-y-32">
          
          <section id="overview" className="space-y-8">
            <h2 className="text-3xl font-black tracking-tight" style={{ color: theme.glassHeadingColor }}>Executive Summary</h2>
            <Paragraph theme={pageContextTheme} variant="primary" className="text-2xl md:text-3xl leading-snug font-medium opacity-90">
              {project.shortDescription}
            </Paragraph>
          </section>

          <section id="challenge" className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 " style={{ backgroundColor: theme.primary }}></div>
              <h2 className="text-xs font-bold uppercase tracking-widest opacity-40">The Challenge</h2>
            </div>
            <div className="prose prose-invert prose-lg max-w-none">
              <Paragraph theme={pageContextTheme} variant="primary" isHtml className="text-lg md:text-xl leading-relaxed">
                {project.problem}
              </Paragraph>
            </div>
          </section>

          <section id="approach" className="space-y-12 p-10 md:p-14 border-4 border-black" style={{ backgroundColor: 'white', boxShadow: '12px 12px 0px 0px rgba(0,0,0,1)' }}>
            <div className="space-y-8">
              <h2 className="text-3xl font-black tracking-tight uppercase" style={{ color: 'black' }}>Strategic Approach</h2>
              <Paragraph theme={pageContextTheme} variant="primary" isHtml className="text-lg md:text-xl leading-relaxed font-bold opacity-80">
                {project.solution}
              </Paragraph>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t-4 border-black">
              <div className="space-y-4">
                 <div className="aspect-square border-4 border-black p-4 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <UserInterviewIllustration />
                 </div>
                 <p className="text-xs font-black uppercase tracking-widest text-center">User Research</p>
              </div>
              <div className="space-y-4">
                 <div className="aspect-square border-4 border-black p-4 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <DataAnalysisIllustration />
                 </div>
                 <p className="text-xs font-black uppercase tracking-widest text-center">Data Analysis</p>
              </div>
              <div className="space-y-4">
                 <div className="aspect-square border-4 border-black p-4 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <UserJourneyIllustration />
                 </div>
                 <p className="text-xs font-black uppercase tracking-widest text-center">Journey Mapping</p>
              </div>
            </div>

            {project.detailedMethodology && project.detailedMethodology.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8">
                {project.detailedMethodology.map((m, i) => (
                  <div key={i} className="p-8 border-2 border-black bg-[#F8F9FA] transition-all hover:bg-white">
                    <p className="text-lg font-black tracking-tighter mb-2 uppercase" style={{ color: 'black' }}>{m.split(':')[0]}</p>
                    <p className="text-sm opacity-60 leading-relaxed font-bold">{m.split(':')[1] || m}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section id="impact" className="space-y-10">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 " style={{ backgroundColor: theme.secondary }}></div>
              <h2 className="text-xs font-bold uppercase tracking-widest opacity-40">Impact & Results</h2>
            </div>
            <Paragraph theme={pageContextTheme} variant="primary" isHtml className="text-4xl md:text-5xl font-black tracking-tighter leading-tight" style={{ color: theme.primary }}>
              {project.impact}
            </Paragraph>
            
            {project.keyLearnings && project.keyLearnings.length > 0 && (
              <div className="pt-12">
                 <h3 className="text-xl font-bold mb-8">Key Insights</h3>
                 <StyledList items={project.keyLearnings} theme={pageContextTheme} paragraphVariant="primary" />
              </div>
            )}
          </section>

        </main>
      </div>

      <footer className="mt-48 text-center space-y-8">
        <div className="h-16 w-[1px] mx-auto bg-gradient-to-b from-transparent to-white/20"></div>
        <p className="text-xs font-bold uppercase tracking-[0.5em] opacity-30">End of Case Study</p>
      </footer>
    </div>
  );
};

export default DefaultProjectLayout;
