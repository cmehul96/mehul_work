import React from 'react';
import type { FC } from 'react';
import type { PortfolioProject } from '../../types';
import type { ProjectThemeColors } from '../../theme';

// Import shared UI elements
import SectionHeading from '../ui_elements/SectionHeading';
import Paragraph from '../ui_elements/Paragraph';
import StyledList from '../ui_elements/StyledList';
import InsightCard from '../ui_elements/InsightCard';
import ImagePlaceholder from '../ui_elements/ImagePlaceholder';
import UserInterviewIllustration from '../illustrations/UserInterview';
import FieldResearchIllustration from '../illustrations/FieldResearch';
import AffinityMappingIllustration from '../illustrations/AffinityMapping';
import PrototypingIllustration from '../illustrations/Prototyping';
import MetricsIllustration from '../illustrations/Metrics';
import PersonaIllustration from '../illustrations/Persona';
import SurveyIllustration from '../illustrations/Survey';
import DataAnalysisIllustration from '../illustrations/DataAnalysis';

interface SwiggyHFUsersProjectDetailProps {
  project: PortfolioProject;
  themeColors: ProjectThemeColors;
}

const SwiggyHFUsersProjectDetail: FC<SwiggyHFUsersProjectDetailProps> = ({ project, themeColors: theme }) => {
  const hrClass = "my-8 md:my-10";

  // Theme for elements directly on page background
  const pageContextTheme = {
    ...theme,
    glassTextPrimary: theme.textColorPrimary,
    glassTextSecondary: theme.textColorSecondary,
    glassTextMuted: theme.textColorMuted,
    glassHeadingColor: theme.headingColor,
  };

  const approachPreamble = project.solution.split('\n')[0];
  const approachDetails = project.solution.split('\n').slice(1).map((item: string) => item.replace(/^\d+\.\s*/, ''));


  const formattedKeyLearnings = project.keyLearnings.map((kl: string) => {
    const insightMatch = kl.match(/Insight\s*\d+\s*:\s*(.*?)\.\s*(?:\((.*?)\)|(.*))/i);
    if (insightMatch) {
        const title = insightMatch[1]?.trim();
        const description = (insightMatch[2] || insightMatch[3])?.trim();
        if (title && description) {
            return { title: title, description: description };
        } else if (title) {
            return { title: title, description: "" };
        }
    }
    const genericInsightPattern = kl.match(/Insight \d: (.*?)\.(.*)/s);
    if (genericInsightPattern) {
        return {
            title: genericInsightPattern[1].trim(),
            description: genericInsightPattern[2] ? genericInsightPattern[2].trim() : ""
        };
    }
    return { title: "Key Learning", description: kl };
  });
  
  const impactPreamble = project.impact.split('\n')[0];
  const impactRecommendations = project.impact.split('\n').slice(1).map((rec: string) => rec.replace(/^\d+\.\s*/, ''));


  return (
    <article 
        className="mx-auto p-6 md:p-8 lg:p-10"
    >
      <header className="text-center mb-10 md:mb-14">
        <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-extrabold mb-3 tracking-tighter" style={{color: theme.headingColor}}>
          {project.title}
        </h1>
        <p className="text-md md:text-lg" style={{color: theme.textColorMuted}}>
          {project.client} &bull; {project.year}
        </p>
      </header>
      
      <div className="relative w-full mb-10 md:mb-14 aspect-[21/9] bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center overflow-hidden">
        <DataAnalysisIllustration />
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

      <section id="business-problem" className="mb-8 md:mb-10">
        <SectionHeading theme={pageContextTheme}>The Business Problem</SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary">
          {project.problem}
        </Paragraph>
        <div className="w-full aspect-video bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mt-6 flex items-center justify-center p-8">
            <PersonaIllustration primaryColor={theme.primary} secondaryColor={theme.secondary} />
        </div>
      </section>
      
      <hr className={hrClass} style={{borderColor: theme.outlineVariant}} />
      
      <section id="approach-methods" className="mb-8 md:mb-10">
        <SectionHeading theme={pageContextTheme}>My Approach: Deconstructing the Decision-Making Process</SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary" className="mb-5">
            {approachPreamble}
        </Paragraph>
        <StyledList
          theme={pageContextTheme} 
          paragraphVariant="secondary"
          items={approachDetails}
          itemClassName="mb-1.5"
        />
        <div className="w-full aspect-video bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mt-6 flex items-center justify-center p-8">
            <UserInterviewIllustration />
        </div>
      </section>
      
      <hr className={hrClass} style={{borderColor: theme.outlineVariant}} />

      <section id="key-insights" className="mb-8 md:mb-10">
        <SectionHeading theme={pageContextTheme}>Key Insights Uncovered</SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary" className="mb-6">
          My analysis revealed that HF users were caught in a unique \"exploration-exploitation\" loop that our current experience failed to support.
        </Paragraph>
        <div className="space-y-6 md:space-y-8">
            {formattedKeyLearnings.map((insight, index) => {
                const title = insight.title;
                return (
                  <InsightCard 
                    key={index}
                    index={index} 
                    title={title}
                    description={insight.description}
                    theme={theme}
                  >
                    <div className="aspect-video bg-white border-t-4 border-black flex items-center justify-center p-8 mt-3">
                        {index % 3 === 0 ? <AffinityMappingIllustration primaryColor={theme.primary} /> :
                         index % 3 === 1 ? <UserInterviewIllustration /> :
                         <MetricsIllustration primaryColor={theme.primary} />}
                    </div>
                  </InsightCard>
                );
            })}
        </div>
      </section>
      
      <hr className={hrClass} style={{borderColor: theme.outlineVariant}} />

      <section id="impact" className="mb-8 md:mb-10">
        <SectionHeading theme={pageContextTheme}>Impact: A Strategic Framework for a Smarter Experience</SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary" className="mb-5">
          {impactPreamble} My recommendations were structured around three core opportunities:
        </Paragraph>
        <StyledList
          theme={pageContextTheme} 
          paragraphVariant="secondary"
          items={impactRecommendations.map((item, idx) => (
            <Paragraph key={idx} theme={pageContextTheme} variant="secondary">
              {item}
            </Paragraph>
          ))}
          itemClassName="mb-1.5"
        />
        <div className="w-full aspect-video bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mt-6 flex items-center justify-center p-8">
            <PrototypingIllustration primaryColor={theme.primary} secondaryColor={theme.secondary} />
        </div>
      </section>
      
      <div className="mt-12 md:mt-16 text-center">
        <Paragraph theme={pageContextTheme} variant="primary" className="text-xl md:text-2xl font-semibold">✨ Thank You for Reviewing! ✨</Paragraph>
      </div>
    </article>
  );
};

export default SwiggyHFUsersProjectDetail;
