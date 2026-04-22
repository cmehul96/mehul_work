import React from 'react';
import { PortfolioProject } from '../../types';
import { ProjectThemeColors } from '../../theme';
import DetailItemCard from '../ui_elements/DetailItemCard';
import SectionHeading from '../ui_elements/SectionHeading';
import Paragraph from '../ui_elements/Paragraph';
import InsightCard from '../ui_elements/InsightCard';
import StyledCard from '../PixelCard';

import {
  SparklesIcon,
  InfoIcon,
  UsersGroupIcon,
  MicroscopeIcon, 
  StrategyIcon,
  CheckBadgeIcon,
  LightBulbIcon,
  BeakerIcon, 
} from '../../constants';


interface UberPoolDiaryStudyProjectDetailProps {
  project: PortfolioProject;
  themeColors: ProjectThemeColors;
}

const UberPoolDiaryStudyProjectDetail: React.FC<UberPoolDiaryStudyProjectDetailProps> = ({ project, themeColors: theme }) => {
  const hrClass = "my-10 md:my-12";

  // Theme for elements directly on page background
  const pageContextTheme = {
    ...theme,
    glassTextPrimary: theme.textColorPrimary,
    glassTextSecondary: theme.textColorSecondary,
    glassTextMuted: theme.textColorMuted,
    glassHeadingColor: theme.headingColor,
  };

  // --- Content Parsing & Summaries ---
  const problemLines = project.problem.split('\n').filter(line => line.trim() !== "");
  const problemPreamble = problemLines[0] || "The business relied on Pool as the go-to affordable commuting option, but anecdotal evidence suggested a growing gap between our product promise and the user's reality.";
  const challengeItemsData = [
    {
      icon: <SparklesIcon />,
      title: "Defining the 'Perfect' Pool",
      description: problemLines[1]?.replace(/^\d+\.\s*/, '').trim() || "What does a 'perfect' Pool commute actually look like from the user's perspective?",
      altText: "Visualizing the Ideal Commute",
      imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/Gemini_Generated_Image_vt5w8zvt5w8zvt5w.jpeg?raw=true"
    },
    {
      icon: <MicroscopeIcon />,
      title: "Identifying Core Pain Points",
      description: problemLines[2]?.replace(/^\d+\.\s*/, '').trim() || "What are the most significant pain points that erode trust and cause churn?",
      altText: "Mapping User Frustrations",
      imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/Gemini_Generated_Image_j03flbj03flbj03f.jpeg?raw=true"
    },
    {
      icon: <InfoIcon />,
      title: "Information Needs for Uber Lite",
      description: problemLines[3]?.replace(/^\d+\.\s*/, '').trim() || "In a map-less UI like Uber Lite, what is the absolute most critical information a commuter needs to feel in control?",
      altText: "Essential Info for Lite App",
      imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/Gemini_Generated_Image_8wva7n8wva7n8wva.jpeg?raw=true"
    }
  ];
  
  const methodItemsData = [
    {
      icon: <UsersGroupIcon />,
      title: "Rigorous Recruitment",
      description: "Screened 6,600+ users, recruiting 20 high-frequency Pool commuters from 9 Indian cities for a representative sample.",
      imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/Gemini_Generated_Image_f0zdcqf0zdcqf0zd.jpeg?raw=true",
      altText: "Diverse participant profiles arrayed for recruitment selection"
    },
    {
      icon: <MicroscopeIcon />,
      title: "Contextual Data Collection",
      description: "Collected rich qualitative data from 140 rides over 10 days via WhatsApp & Google Forms, capturing immediate post-trip insights.",
      imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/Gemini_Generated_Image_n7bdjn7bdjn7bdjn.jpeg?raw=true",
      altText: "Interface showing data being collected contextually"
    },
    {
      icon: <StrategyIcon />, 
      title: "Structured Analysis",
      description: "Synthesized data into core themes, built a 'Framework of Commute,' and created detailed user journey maps (best, typical, worst-case).",
      imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/Gemini_Generated_Image_kxdphwkxdphwkxdp.jpeg?raw=true",
      altText: "Visual representation of data analysis and thematic synthesis"
    }
  ];
  
  const keyLearningsParsed = project.keyLearnings.map((kl, index) => {
    const parts = kl.split(/—(.+)/s); 
    const title = parts[0]?.replace(/Insight \d+:\s*/, '').trim();
    const description = parts[1]?.trim();
    
    const imageUrls = [
        "https://github.com/cmehul96/Portfolio/blob/main/uber1.jpg?raw=true", // For "Affordability Paradox"
        "https://github.com/cmehul96/Portfolio/blob/main/uber2.jpeg?raw=true", // For "Reliability Gamble"
        "https://github.com/cmehul96/Portfolio/blob/main/uber3.jpeg?raw=true"  // For "Map-less UI Mandate"
    ];
    return { title, description, imageUrl: imageUrls[index] || `https://picsum.photos/seed/uberinsight${index}/600/338` };
  });

  const impactLines = project.impact.split('\n').filter(line => line.trim() !== "");
  const impactPreamble = impactLines[0] || "This study provided the first-ever detailed map of the Indian Pool commuter journey, creating a foundational understanding that influenced both product and design strategy.";
  
  const extractRecommendationDetail = (titleStart: string, fallback: string): string => {
    const line = impactLines.find(l => l.trim().startsWith(`- ${titleStart}`) || l.trim().startsWith(titleStart));
    if (line) {
        return line.substring(line.indexOf(':') + 1).trim();
    }
    return fallback;
  };
  
  const recommendationItemsData = [
    {
      icon: <CheckBadgeIcon />,
      title: "Solving for Reliability",
      description: extractRecommendationDetail("Solving for Reliability", "Proposed new trip models like \"Last In, First Out\" and a \"Priority Drop\" feature."),
      imageLabel: "Enhanced Reliability Features",
      imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/Gemini_Generated_Image_ezfuh9ezfuh9ezfu.jpeg?raw=true"
    },
    {
      icon: <LightBulbIcon />,
      title: "Innovating on Affordability",
      description: extractRecommendationDetail("Innovating on Affordability", "Ideated solutions like a \"Commute Subscription\" and \"Express Pool\"."),
      imageLabel: "New Affordability Models",
      imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/Gemini_Generated_Image_4o0jo04o0jo04o0j.jpeg?raw=true"
    },
    {
      icon: <InfoIcon />,
      title: "Clarifying In-Trip Information Hierarchy",
      description: "Identified that Estimated Time of Drop-off (ETD), drop order, and co-rider pickup details are paramount for in-cab riders. Clearly presenting this information is key to managing expectations, especially for frequent commuters and in map-less UIs.",
      imageLabel: "Visual of In-Trip Info Hierarchy",
      imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/Gemini_Generated_Image_2c8mhg2c8mhg2c8m.jpeg?raw=true"
    },
    {
      icon: <CheckBadgeIcon />,
      title: "Streamlined Hotspot Pickups",
      description: "Proposed assigning common pickup points and pre-defined times for users in high-density 'hotspot' areas, aiming to reduce detours, shorten wait times, and improve overall trip predictability.",
      imageLabel: "Strategy for Common Hotspot Pickups",
      imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/Gemini_Generated_Image_fshypefshypefshy.jpeg?raw=true"
    },
    {
      icon: <SparklesIcon />, 
      title: "Improving Comfort",
      description: extractRecommendationDetail("Improving Comfort", "Recommended prioritizing matching high-frequency commuters with top-rated drivers/cars."),
      imageLabel: "Better Commuter Matching",
      imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/Gemini_Generated_Image_slxq8dslxq8dslxq.jpeg?raw=true" 
    }
  ];

  return (
    <article className="mx-auto p-6 md:p-8 lg:p-10">
      <header className="text-center mb-10 md:mb-14 pt-2">
        <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-extrabold mb-3 tracking-tighter" style={{color: theme.headingColor}}>
          {project.title}
        </h1>
        <p className="text-md md:text-lg" style={{color: theme.textColorMuted}}>
          {project.client} &bull; {project.year}
        </p>
      </header>

      <div className="relative w-full mb-12 md:mb-16">
        <img
          src={project.imageUrl}
          alt={`Showcase image for ${project.title}`}
          className="w-full h-auto object-cover  shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          style={{ maxHeight: '500px', border: `1px solid ${theme.outlineVariant}` }}
          loading="lazy"
        />
        {project.tags && project.tags.length > 0 && (
          <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4 flex flex-wrap gap-2 bg-black/30  p-2 md:p-3 ">
            {project.tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="px-3 py-1.5 text-xs  font-medium" style={{backgroundColor: theme.primary, color: theme.onPrimary}}>
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>


      <section id="project-introduction" className="mb-10 md:mb-12">
        <SectionHeading theme={pageContextTheme}>Project Overview</SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary" className="mb-3">
          While "Commute" was the single largest use case for Uber Pool in India, accounting for 55% of trips, we faced a critical knowledge gap. We didn't have a deep, contextual understanding of the daily user's journey—their frustrations, motivations, and evolving needs.
        </Paragraph>
      </section>

      <hr className={hrClass} style={{borderColor: theme.outlineVariant}}/>

      <section id="challenge-objectives" className="mb-10 md:mb-12">
        <SectionHeading theme={pageContextTheme}>The Challenge & Research Questions</SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary" className="mb-6">
          {problemPreamble} The research needed to answer fundamental questions:
        </Paragraph>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {challengeItemsData.map((item, index) => (
            <DetailItemCard 
              key={`challenge-${index}`}
              icon={item.icon}
              title={item.title}
              description={item.description}
              theme={theme} 
              className="h-full"
            >
              <img
                src={item.imageUrl}
                alt={item.altText}
                className="w-full aspect-square object-cover "
                style={{ border: `1px solid ${theme.outlineVariant}` }}
                loading="lazy"
              />
            </DetailItemCard>
          ))}
        </div>
      </section>
      
      <hr className={hrClass} style={{borderColor: theme.outlineVariant}}/>

      <section id="methodology-deep-dive" className="mb-10 md:mb-12">
        <SectionHeading theme={pageContextTheme}>Methodology: A Deep Dive</SectionHeading>
        
        <StyledCard theme={theme} className="mb-8 p-5 md:p-6" elevation="md"> 
            <div className="flex items-center mb-4">
                <span className="mr-3 p-2.5 " style={{backgroundColor: theme.primaryContainer, color: theme.onPrimaryContainer}}>
                    <BeakerIcon className="w-5 h-5 md:w-6 md:h-6"/>
                </span>
                <h4 className="text-xl md:text-2xl font-semibold" style={{ color: theme.glassHeadingColor }}>
                    Core Method: Longitudinal Diary Study
                </h4>
            </div>
            <Paragraph theme={theme} variant="primary" className="mb-4"> 
              To gain an authentic, in-depth understanding of daily commute experiences, we employed a 10-day longitudinal diary study. This method allowed us to capture rich, contextual data directly from users immediately after their Uber Pool rides, minimizing recall bias and revealing nuanced patterns over time.
            </Paragraph>
            <img 
              src="https://github.com/cmehul96/Portfolio/blob/main/Frame%2038.jpg?raw=true" 
              alt="Visual representation of the Longitudinal Diary Study process" 
              className="w-full h-auto object-contain  mt-4"
              style={{ border: `1px solid ${theme.outlineVariant}` }}
              loading="lazy"
            />
        </StyledCard>
        
        <Paragraph theme={pageContextTheme} variant="secondary" className="mb-6 font-medium text-lg md:text-xl">
            Key phases of our diary study included:
        </Paragraph>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {methodItemsData.map((item, index) => (
            <DetailItemCard
              key={`method-${index}`}
              icon={item.icon}
              title={item.title}
              description={item.description}
              theme={theme} 
              className="h-full"
            >
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  alt={item.altText || item.title}
                  className="w-full h-40 md:h-48 object-cover "
                  style={{ border: `1px solid ${theme.outlineVariant}` }}
                  loading="lazy"
                />
              )}
            </DetailItemCard>
          ))}
        </div>
      </section>
      
      <hr className={hrClass} style={{borderColor: theme.outlineVariant}}/>

      <section id="key-insights" className="mb-10 md:mb-12">
        <SectionHeading theme={pageContextTheme}>Key Insights Uncovered</SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary" className="mb-8">
          My analysis revealed a fundamental tension between the product's value proposition and the user's daily experience. These core insights became the bedrock for future product strategy.
        </Paragraph>
        <div className="space-y-6 md:space-y-8">
            {keyLearningsParsed.map((insight, index) => {
                const title = insight.title || `Insight ${index + 1}`;
                return (
                  <InsightCard
                    key={index}
                    index={index} 
                    title={title}
                    description={insight.description || "Detailed explanation of this key learning."}
                    theme={theme} 
                    icon={<LightBulbIcon />}
                  >
                    {insight.imageUrl && (
                      <img
                        src={insight.imageUrl}
                        alt={`Visual for ${insight.title || `Insight ${index + 1}`}`}
                        className="w-full aspect-video object-cover  shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mt-3"
                        style={{ border: `1px solid ${theme.imageBorderColor}` }}
                        loading="lazy"
                      />
                    )}
                  </InsightCard>
                );
            })}
        </div>
      </section>
      
      <hr className={hrClass} style={{borderColor: theme.outlineVariant}} />

      <section id="impact-recommendations" className="mb-10 md:mb-12">
        <SectionHeading theme={pageContextTheme}>Impact & Strategic Recommendations</SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary" className="mb-6">
          {impactPreamble}
        </Paragraph>
        <div className="relative w-full mb-8">
          <img
            src="https://github.com/cmehul96/Portfolio/blob/main/dsafsv.png?raw=true"
            alt="Uber's 'Framework of Commute' - Illustrating user priorities"
            className="w-full h-auto object-contain  shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            style={{ border: `1px solid ${theme.outlineVariant}` }}
            loading="lazy"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8"> 
          {recommendationItemsData.map((item, index) => (
            <DetailItemCard
              key={`recommendation-${index}`}
              icon={item.icon}
              title={item.title}
              description={item.description}
              theme={theme} 
              className="h-full"
            >
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  alt={item.imageLabel}
                  className="w-full h-40 md:h-48 object-cover "
                  style={{ border: `1px solid ${theme.outlineVariant}` }}
                  loading="lazy"
                />
              )}
            </DetailItemCard>
          ))}
        </div>
      </section>

       <div className="mt-12 md:mt-16 text-center">
        <Paragraph theme={pageContextTheme} variant="primary" className="text-xl md:text-2xl font-semibold">✨ Thank You for Reviewing! ✨</Paragraph>
      </div>
    </article>
  );
};

export default UberPoolDiaryStudyProjectDetail;
