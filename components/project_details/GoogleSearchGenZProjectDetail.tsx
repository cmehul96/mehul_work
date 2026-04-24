
import React from 'react';
import { PortfolioProject } from '../../types';
import { ProjectThemeColors } from '../../theme';
import DetailItemCard from '../ui_elements/DetailItemCard'; // Import DetailItemCard
import { BeakerIcon } from '../../constants'; // For methodology icon
import UserInterviewIllustration from '../illustrations/UserInterview';
import FieldResearchIllustration from '../illustrations/FieldResearch';
import AffinityMappingIllustration from '../illustrations/AffinityMapping';
import PrototypingIllustration from '../illustrations/Prototyping';
import MetricsIllustration from '../illustrations/Metrics';
import PersonaIllustration from '../illustrations/Persona';
import SurveyIllustration from '../illustrations/Survey';

// Import shared UI elements
import SectionHeading from '../ui_elements/SectionHeading';
import Paragraph from '../ui_elements/Paragraph';
import StyledList from '../ui_elements/StyledList';
import ImagePlaceholder from '../ui_elements/ImagePlaceholder';


interface GoogleSearchGenZProjectDetailProps {
  project: PortfolioProject;
  themeColors: ProjectThemeColors;
}


const GoogleSearchGenZProjectDetail: React.FC<GoogleSearchGenZProjectDetailProps> = ({ project, themeColors: theme }) => {
  const hrClass = "my-8 md:my-10";

  // Theme for elements directly on page background
  const pageContextTheme = {
    ...theme,
    glassTextPrimary: theme.textColorPrimary,
    glassTextSecondary: theme.textColorSecondary,
    glassTextMuted: theme.textColorMuted,
    glassHeadingColor: theme.headingColor,
  };

  return (
    <article 
        className="mx-auto p-6 md:p-8 lg:p-10"
    >
      <header className="text-center mb-10 md:mb-14 pt-2">
        <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-extrabold mb-3 tracking-tighter" style={{color: theme.headingColor}}>
          {project.title}
        </h1>
        <p className="text-md md:text-lg" style={{color: theme.textColorMuted}}>
          {project.client} &bull; {project.year}
        </p>
      </header>
      
      <div className="relative w-full mb-10 md:mb-14 aspect-[21/9] bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center overflow-hidden">
        <UserInterviewIllustration />
        {project.tags && project.tags.length > 0 && (
          <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4 flex flex-wrap gap-2 bg-black/30  p-2 md:p-3 ">
            {project.tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="px-3 py-1.5 text-xs  font-black border-2 border-black" style={{backgroundColor: theme.primary, color: theme.onPrimary}}>
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      
      <section id="overview" className="mb-8 md:mb-10">
         <SectionHeading theme={pageContextTheme}>Overview</SectionHeading>
        <Paragraph theme={pageContextTheme} variant="secondary" className="text-lg md:text-xl italic">
            {project.shortDescription}
        </Paragraph>
      </section>

      <hr className={hrClass} style={{borderColor: theme.outlineVariant}} />

      <section id="problem" className="mb-8 md:mb-10">
        <SectionHeading theme={pageContextTheme}>The Problem</SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary" isHtml>
            {project.problem}
        </Paragraph>
      </section>
      
      <hr className={hrClass} style={{borderColor: theme.outlineVariant}} />

      <section id="solution" className="mb-8 md:mb-10">
        <SectionHeading theme={pageContextTheme}>My Approach & Solution</SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary" isHtml>
            {project.solution}
        </Paragraph>
      </section>
            
      {project.detailedMethodology && project.detailedMethodology.length > 0 && (
        <>
          <hr className={hrClass} style={{borderColor: theme.outlineVariant}} />
          <section id="methodology" className="mb-8 md:mb-10">
            <SectionHeading theme={pageContextTheme}>Methodologies Used</SectionHeading>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {project.detailedMethodology.map((method, index) => (
                <DetailItemCard 
                  key={index} 
                  icon={<BeakerIcon />}
                  title={method} // Use the methodology string as the title
                  description="" // Set description to empty
                  theme={theme} 
                  className="h-full" 
                />
              ))}
            </div>
          </section>
        </>
      )}

      <hr className={hrClass} style={{borderColor: theme.outlineVariant}} />

      <section id="impact" className="mb-8 md:mb-10">
        <SectionHeading theme={pageContextTheme}>Results & Impact</SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary" isHtml>
            {project.impact}
        </Paragraph>
        <div className="mt-6 w-full aspect-video bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center">
            <MetricsIllustration primaryColor={theme.primary} secondaryColor={theme.secondary} className="w-1/3 h-1/2" />
        </div>
      </section>

      {project.keyLearnings && project.keyLearnings.length > 0 && (
        <>
          <hr className={hrClass} style={{borderColor: theme.outlineVariant}} />
          <section id="key-learnings" className="mb-8 md:mb-10">
            <SectionHeading theme={pageContextTheme}>Key Learnings</SectionHeading>
            <StyledList 
                theme={pageContextTheme} 
                paragraphVariant="secondary"
                items={project.keyLearnings} 
                itemClassName="mb-1.5"
            />
          </section>
        </>
      )}
      
      <div className="mt-12 md:mt-16 text-center">
        <Paragraph theme={pageContextTheme} variant="primary" className="text-xl md:text-2xl font-semibold">✨ Thank You for Reviewing! ✨</Paragraph>
      </div>
    </article>
  );
};

export default GoogleSearchGenZProjectDetail;
