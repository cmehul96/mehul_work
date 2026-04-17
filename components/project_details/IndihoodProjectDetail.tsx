import React, { useState } from 'react';
import { PortfolioProject, IconProps } from '../../types';
import { ProjectThemeColors } from '../../theme';
import StyledCard from '../GlassCard';
import Paragraph from '../ui_elements/Paragraph';
import StyledList from '../ui_elements/StyledList';
import InsightCard from '../ui_elements/InsightCard';
import SectionHeading from '../ui_elements/SectionHeading';
import DetailItemCard from '../ui_elements/DetailItemCard';
import PrivacyOverlay from '../ui_elements/PrivacyOverlay';
import RedactedText from '../ui_elements/RedactedText'; // Import RedactedText


import {
  UserCircleIcon, DocumentTextIcon, CheckBadgeIcon, BeakerIcon,
  UsersGroupIcon, LightBulbIcon, ChatBubbleBottomCenterTextIcon,
  SparklesIcon,
  ArrowPathIcon,
  ClockIcon,
  Squares2X2IconConst as Squares2X2Icon,
  LockClosedIcon, // For unlock button
  LockOpenIcon,   // For unlock button
} from '../../constants';


interface IndihoodProjectDetailProps {
  project: PortfolioProject;
  themeColors: ProjectThemeColors;
}

const IndihoodProjectDetail: React.FC<IndihoodProjectDetailProps> = ({ project, themeColors: theme }) => {
  const [isRedacted, setIsRedacted] = useState(true);
  const [showPasswordPrompt, setShowPasswordPrompt] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const CONFIDENTIAL_PASSWORD = "Foresight2025";

  const handleUnlockToggle = () => {
    if (isRedacted) {
      setShowPasswordPrompt(true);
    } else {
      setIsRedacted(true); // Re-lock the content
      setPasswordError(''); // Clear any previous error
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === CONFIDENTIAL_PASSWORD) {
      setIsRedacted(false);
      setShowPasswordPrompt(false);
      setPasswordInput('');
      setPasswordError('');
    } else {
      setPasswordError('Incorrect password. Please try again.');
      setPasswordInput('');
    }
  };

  const handlePasswordCancel = () => {
    setShowPasswordPrompt(false);
    setPasswordInput('');
    setPasswordError('');
  };


  const parseRecruitmentData = (methodologyItems: string[]) => {
    const recruitmentString = methodologyItems.find(item => item.startsWith("RECRUITMENT_TABLE_DATA:"));
    if (!recruitmentString) return { tableData: [], otherMethodologies: methodologyItems };

    const dataPart = recruitmentString.replace("RECRUITMENT_TABLE_DATA:", "").trim();
    const rows = dataPart.split("||").map(rowStr => {
      const [geography, gender, number, experience] = rowStr.trim().split("|").map(s => s.trim());
      return { geography, gender, number, experience };
    });

    return {
      tableData: rows,
      otherMethodologies: methodologyItems.filter(item => !item.startsWith("RECRUITMENT_TABLE_DATA:"))
    };
  };

  const { tableData: avantiRecruitmentData, otherMethodologies } =
     parseRecruitmentData(project.detailedMethodology);

  const avantiMethodologiesData = [
    {
      title: "Direct Interviews",
      description: otherMethodologies[0] || "Direct Interviews to understand in depth about their day to day tasks and background along with challenges.",
      imageLabel: "Researcher field notes and observation setup",
      imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/indi3.jpeg?raw=true"
    },
    {
      title: "Shadowing & Contextual Inquiry",
      description: otherMethodologies[1] || "This was followed up with shadowing to get a real world sense of their activities and also help with triangulation.",
      imageLabel: "Agent interaction during shadowing observation",
      imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/indi4.jpeg?raw=true"
    }
  ];

  const pageContextTheme = {
    ...theme,
    glassTextPrimary: theme.textColorPrimary,
    glassTextSecondary: theme.textColorSecondary,
    glassTextMuted: theme.textColorMuted,
    glassHeadingColor: theme.headingColor,
  };

  const hrClass = "my-10 md:my-12";

  const brainstormingAreas = [
    {
        title: "1. Re-imagining the Repayments Flow",
        tags: ["Simplify Submission", "Enable In-Situ Usage", "Eliminate External Tools"],
        oldApproach: {
            title: "Old Approach",
            descriptionItems: ["Individually search for each borrower.", "Navigate into their profile to access the QR code.", "Manually tap 'Initiate Repayment' and fill details to log payment."],
            imageLabel: "Visual of Old Repayment Process",
            imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/indi8.jpg?raw=true",
            icon: <ArrowPathIcon />
        },
        newProposal: {
            title: "New Proposal",
            descriptionItems: ["Dedicated 'Repayments' page with an exhaustive, searchable list of all borrowers.", "Tapping UPI icon flips to reveal QR code for instant scanning.", "Payment registers automatically upon successful transaction via integrated SDK."],
            imageLabel: "Visual of New, Streamlined Repayment Flow",
            imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/indi9.jpg?raw=true",
            icon: <SparklesIcon />
        }
    },
    {
        title: "2. Crafting a Homepage Dashboard for Agents",
        tags: ["Access All Relevant Flows", "Provide Comprehensive Overview", "Quick Task Initiation"],
        oldApproach: {
            title: "Old Approach",
            descriptionItems: ["Displayed a simple list of all applications submitted.", "A single floating action button (FAB) to initiate new applications."],
            imageLabel: "Visual of Old Homepage Layout",
            imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/indi10.jpg?raw=true",
            icon: <ArrowPathIcon />
        },
        newProposal: {
            title: "New Proposal",
            descriptionItems: ["Prominent 'Collections' card at the top for immediate focus.", "Performance tracking cards for collections and submissions.", "'Recently Added' card to monitor the status of new applications directly."],
            imageLabel: "Visual of New Agent Dashboard Homepage",
            imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/indi11.jpg?raw=true",
            icon: <SparklesIcon />
        }
    }
  ];

  const coreInsightImageUrls = [
    "https://github.com/cmehul96/Portfolio/blob/main/indi5.jpeg?raw=true",
    "https://github.com/cmehul96/Portfolio/blob/main/indi6.jpg?raw=true",
    "https://github.com/cmehul96/Portfolio/blob/main/indi7.jpeg?raw=true",
  ];

  const generatePicsumUrl = (label: string, width: number = 400, height: number = 400) => {
    const seed = label.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '');
    return `https://picsum.photos/seed/${seed}/${width}/${height}`;
  };

  const overallImpactBulletPoints = [
    "Uncovered critical agent needs, directly informing the Avanti platform's strategic redesign and feature prioritization.",
    "Significantly improved operational efficiency by streamlining repayment processes and enabling on-the-spot data entry, reducing manual work.",
    "Enhanced agent productivity and satisfaction by transforming the homepage into a valuable task-oriented dashboard, aligning with Indihood's user-centric SaaS goals."
  ];


  return (
    <article className="mx-auto p-6 md:p-8 lg:p-10">
      <div className="flex justify-end items-center mb-6 md:mb-8">
        <button
          onClick={handleUnlockToggle}
          className="flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2"
          style={{
              backgroundColor: theme.primaryContainer,
              color: theme.onPrimaryContainer,
              '--tw-ring-color': theme.primary,
              '--tw-ring-offset-color': theme.background,
              boxShadow: theme.shadows.md,
          } as React.CSSProperties & { '--tw-ring-color': string; '--tw-ring-offset-color': string; }}
          onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = theme.primary;
              e.currentTarget.style.color = theme.onPrimary;
          }}
          onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = theme.primaryContainer;
              e.currentTarget.style.color = theme.onPrimaryContainer;
          }}
          aria-label={isRedacted ? "Reveal confidential content" : "Hide confidential content"}
          aria-pressed={!isRedacted}
        >
          {isRedacted ? (
            <>
              <LockClosedIcon className="w-4 h-4 mr-2" />
              Unlock Project
            </>
          ) : (
            <>
              <LockOpenIcon className="w-4 h-4 mr-2" />
              Lock Project
            </>
          )}
        </button>
      </div>

      {showPasswordPrompt && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <StyledCard
            theme={theme}
            elevation="xl"
            className="w-full max-w-md"
            style={{
                backgroundColor: theme.surfaceContainerLowest, 
            }}
          >
            <form onSubmit={handlePasswordSubmit}>
              <h3 className="text-xl font-semibold mb-4" style={{color: theme.glassHeadingColor}}>Enter Password</h3>
              <p className="text-sm mb-4" style={{color: theme.glassTextSecondary}}>To view confidential details, please enter the password.</p>
              
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Password"
                className="w-full px-4 py-2.5 border rounded-lg mb-4 focus:ring-2 focus:outline-none text-base"
                style={{
                    borderColor: passwordError ? theme.secondary : theme.outline, 
                    color: theme.onSurface,
                    backgroundColor: theme.surfaceBright,
                    '--tw-ring-color': theme.primary,
                } as React.CSSProperties & { '--tw-ring-color': string}}
                aria-label="Password input"
                autoFocus
              />
              {passwordError && <p className="text-sm mb-4" style={{ color: theme.secondary }}>{passwordError}</p>}
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={handlePasswordCancel}
                  className="px-5 py-2.5 text-sm font-medium rounded-lg transition-colors"
                  style={{ backgroundColor: theme.surfaceContainerHigh, color: theme.onSurfaceVariant }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-medium rounded-lg transition-colors"
                  style={{ backgroundColor: theme.primary, color: theme.onPrimary }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = theme.secondary }
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = theme.primary }
                >
                  Unlock
                </button>
              </div>
            </form>
          </StyledCard>
        </div>
      )}

      <header className="mb-10 md:mb-14 text-center"> {/* Removed pt-4 as spacing is now handled by button's margin-bottom */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 tracking-tighter" style={{color: theme.headingColor}}>
          {project.title}
        </h1>
        <p className="text-md md:text-lg" style={{color: theme.textColorMuted}}>
          {project.client} &bull; {project.year}
        </p>
      </header>
       {project.imageUrl && (
          <div className="relative w-full mb-10 md:mb-14">
            <img
              src={project.imageUrl} 
              alt={`Showcase image for ${project.title}`}
              className="w-full h-auto object-cover rounded-xl shadow-lg"
              style={{ maxHeight: '480px', border: `1px solid ${theme.outlineVariant}` }}
              loading="lazy"
            />
            {project.tags && project.tags.length > 0 && (
              <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4 flex flex-wrap gap-2 bg-black/30 backdrop-blur-sm p-2 md:p-3 rounded-lg">
                {project.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 text-xs rounded-full font-medium"
                    style={{backgroundColor: theme.primary, color: theme.onPrimary}}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

      <section id="indihood-impact-overview" className="mb-10 md:mb-12">
        <SectionHeading theme={pageContextTheme} className="flex items-center">
          <SparklesIcon className="w-7 h-7 mr-3" style={{color: pageContextTheme.primary}}/>
          Key Impact Highlights
        </SectionHeading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <DetailItemCard
            icon={<ClockIcon />}
            title="Repayment Efficiency Transformed"
            description={
              <Paragraph theme={theme} variant="secondary">
                Insights fueled a redesigned repayments experience, drastically reducing task time from <strong style={{color: theme.primary}}>1 minute</strong> to an astonishing <strong style={{color: theme.primary}}>5 seconds</strong> per transaction.
              </Paragraph>
            }
            theme={theme}
            className="h-full"
          >
            <div className="relative w-full aspect-video">
              <img src="https://github.com/cmehul96/Portfolio/blob/main/indi13.jpg?raw=true" alt="Efficiency Boost Visual" className="w-full h-full object-cover rounded-md"/>
              <PrivacyOverlay theme={theme} />
            </div>
          </DetailItemCard>
          <DetailItemCard
            icon={<Squares2X2Icon />}
            title="Streamlined Agent Workflow"
            description={
              <Paragraph theme={theme} variant="secondary">
                A new, intuitive dashboard now provides agents with immediate access to critical routine tasks, eliminating approximately <strong style={{color: theme.primary}}>20 seconds</strong> of previous search and navigation time.
              </Paragraph>
            }
            theme={theme}
            className="h-full"
          >
            <div className="relative w-full aspect-video">
              <img src="https://github.com/cmehul96/Portfolio/blob/main/indi11.jpg?raw=true" alt="New Agent Dashboard Homepage" className="w-full h-full object-cover rounded-md"/>
              <PrivacyOverlay theme={theme} />
            </div>
          </DetailItemCard>
        </div>
      </section>
      <hr className={hrClass} style={{borderColor: theme.outlineVariant}}/>


      <section id="indihood-introduction" className="mb-10 md:mb-12">
        <SectionHeading theme={pageContextTheme} className="flex items-center">
            <DocumentTextIcon className="w-7 h-7 mr-3" style={{color: pageContextTheme.primary}}/>
            Introduction
        </SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary">
          One of Indihood's signature product is a <strong style={{color: pageContextTheme.primary}}>SaaS platform</strong> for micro finance institutions. Micro finance institutions typically involve:
        </Paragraph>
        <StyledList
          items={[
            "Small loans typically range from ₹10,000 to ₹50,000, supporting income-generating activities like farming or small businesses.",
            "Collateral-free lending which often involve groups of 5-10 members guaranteeing each other's repayment.",
            "Focus on underserved communities, especially women, fostering self-reliance and economic growth."
          ]}
          theme={pageContextTheme}
          paragraphVariant="primary"
          className="my-5 md:my-6"
        />
        <Paragraph theme={pageContextTheme} variant="primary" className="mt-4">
          The industry has been using legacy cloud based solutions, Indihood aims to disrupt this industry by providing best in class B2B and B2B2C solutions.
        </Paragraph>
        <div className="mt-6 md:mt-8 flex justify-center">
          <img
            src="https://github.com/cmehul96/Portfolio/blob/main/indi1.jpeg?raw=true"
            alt="Indihood - Empowering Microfinance"
            className="w-full md:w-10/12 lg:w-9/12 h-auto object-cover rounded-lg shadow-md"
            style={{ border: `1px solid ${theme.imageBorderColor}` }}
            loading="lazy"
          />
        </div>
      </section>

      <hr className={hrClass} style={{borderColor: theme.outlineVariant}}/>

      <section id="indihood-background-context" className="mb-10 md:mb-12">
        <SectionHeading theme={pageContextTheme} className="flex items-center">
            <UserCircleIcon className="w-7 h-7 mr-3" style={{color: pageContextTheme.primary}}/>
            Background Context
        </SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary">
          The initial product was a <strong style={{color: pageContextTheme.primary}}>functional platform</strong> which solved for the tasks at hand. Agents could fill and submit loan applications and file in the EMI repayments. My primary objective was to understand the <strong style={{color: pageContextTheme.primary}}>essential jobs to be done (JTBD)</strong> by them and identify their <strong style={{color: pageContextTheme.primary}}>major points of strain</strong> within their daily workflows.
        </Paragraph>
        <div className="mt-6 md:mt-8 flex justify-center">
            <img
                src="https://github.com/cmehul96/Portfolio/blob/main/indi2.jpeg?raw=true"
                alt="App Screenshot - New Loan Application (Existing)"
                className="w-full md:w-10/12 lg:w-9/12 h-auto object-contain rounded-lg shadow-md"
                style={{ border: `1px solid ${theme.imageBorderColor}` }}
                loading="lazy"
            />
        </div>
      </section>

      <hr className={hrClass} style={{borderColor: theme.outlineVariant}}/>

      <section id="indihood-research-objectives" className="mb-10 md:mb-12">
        <SectionHeading theme={pageContextTheme} className="flex items-center">
            <CheckBadgeIcon className="w-7 h-7 mr-3" style={{color: pageContextTheme.primary}}/>
            Research Objectives
        </SectionHeading>
        <StyledList
          items={[
            "Understand the end-to-end onboarding journey of a loan applicant facilitated by an agent.",
            "Map the repayments journey from both the agent's and the borrower's perspectives.",
            "Gain insights into the typical operational dynamics of a microfinance loan branch."
          ]}
          theme={pageContextTheme}
          paragraphVariant="primary"
        />
      </section>

      <hr className={hrClass} style={{borderColor: theme.outlineVariant}}/>

      <section id="indihood-methodology" className="mb-10 md:mb-12">
          <SectionHeading theme={pageContextTheme} className="flex items-center">
            <BeakerIcon className="w-7 h-7 mr-3" style={{color: pageContextTheme.primary}}/>
            Methodology Adopted
          </SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {avantiMethodologiesData.map((method, index) => (
                <DetailItemCard
                  key={`methodology-${index}`}
                  icon={<BeakerIcon />}
                  title={method.title}
                  description={method.description}
                  theme={theme}
                  className="h-full"
                >
                  <img
                    src={method.imageUrl}
                    alt={method.imageLabel}
                    className="!my-0 w-full aspect-square object-cover rounded-md"
                    style={{ border: `1px solid ${theme.imageBorderColor}` }}
                    loading="lazy"
                  />
                </DetailItemCard>
            ))}
         </div>
      </section>

      <hr className={hrClass} style={{borderColor: theme.outlineVariant}}/>

      <section id="indihood-participant-recruitment" className="mb-10 md:mb-12">
        <SectionHeading theme={pageContextTheme} className="flex items-center">
            <UsersGroupIcon className="w-7 h-7 mr-3" style={{color: pageContextTheme.primary}}/>
            Participant Recruitment
        </SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary">
          The recruitment strategy focused on engaging both <strong style={{color: pageContextTheme.primary}}>new and experienced</strong> agents who were active (submitting {'>20'} loan applications/month). This approach aimed to capture a comprehensive spectrum of tasks and pain points.
        </Paragraph>
        <Paragraph theme={pageContextTheme} variant="primary" className="mt-3 md:mt-4">
          Data analysis helped identify <strong style={{color: pageContextTheme.primary}}>geographies with active agent populations</strong>. We selected <strong style={{color: pageContextTheme.primary}}>one city in Southern India</strong> and <strong style={{color: pageContextTheme.primary}}>one in Northern India</strong> to account for potential geographical and gender-based distinctions. The Southern branch was an all-women branch, while the Northern branch comprised all male agents.
        </Paragraph>
        {avantiRecruitmentData.length > 0 && (
          <div
            className="mt-6 md:mt-8 overflow-x-auto p-1 rounded-lg"
            style={{
                backgroundColor: theme.surfaceContainer, 
                border: `1px solid ${theme.outlineVariant}`,
                boxShadow: theme.shadows.sm,
                color: theme.onSurface, 
            }}
          >
            <table className="min-w-full text-sm md:text-base">
              <thead style={{backgroundColor: theme.surfaceContainerHigh }}>
                <tr>
                  <th className="p-3 md:p-4 text-left font-semibold" style={{borderBottom: `2px solid ${theme.outline}`, color: theme.onSurface}}>Geography</th>
                  <th className="p-3 md:p-4 text-left font-semibold" style={{borderBottom: `2px solid ${theme.outline}`, color: theme.onSurface}}>Gender</th>
                  <th className="p-3 md:p-4 text-left font-semibold" style={{borderBottom: `2px solid ${theme.outline}`, color: theme.onSurface}}>Participants</th>
                  <th className="p-3 md:p-4 text-left font-semibold" style={{borderBottom: `2px solid ${theme.outline}`, color: theme.onSurface}}>Experience Level</th>
                </tr>
              </thead>
              <tbody>
                {avantiRecruitmentData.map((row, idx) => (
                  <tr key={idx} style={{backgroundColor: idx % 2 === 0 ? theme.surfaceContainerLow : theme.surfaceContainer, borderBottom: `1px solid ${theme.outlineVariant}`}} className="hover:opacity-80 transition-opacity">
                    <td className="p-3 md:p-4" style={{color: theme.onSurface}}>{row.geography}</td>
                    <td className="p-3 md:p-4" style={{color: theme.onSurface}}>{row.gender}</td>
                    <td className="p-3 md:p-4" style={{color: theme.onSurface}}>{row.number}</td>
                    <td className="p-3 md:p-4" style={{color: theme.onSurface}}>{row.experience}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <hr className={hrClass} style={{borderColor: theme.outlineVariant}}/>

      <section id="indihood-core-insights" className="mb-10 md:mb-12">
        <SectionHeading theme={pageContextTheme} className="flex items-center">
            <LightBulbIcon className="w-7 h-7 mr-3" style={{color: pageContextTheme.primary}}/>
            Core Research Insights
        </SectionHeading>
        <div className="space-y-6 md:space-y-8">
          {project.keyLearnings.map((insightText, index) => (
            <InsightCard
                key={`insight-${index}`}
                index={index}
                description={<RedactedText text={insightText} isRedacted={isRedacted} />}
                theme={theme}
                icon={<LightBulbIcon />}
            >
              <img
                src={coreInsightImageUrls[index] || generatePicsumUrl(`Visual for Insight ${index + 1}`)}
                alt={`Visual for Insight ${index + 1}`}
                className="!my-0 w-full object-cover rounded-md aspect-video"
                style={{ border: `1px solid ${theme.imageBorderColor}` }}
                loading="lazy"
              />
            </InsightCard>
          ))}
        </div>
      </section>

      <hr className={hrClass} style={{borderColor: theme.outlineVariant}}/>

      <section id="indihood-brainstorming" className="mb-10 md:mb-12">
        <SectionHeading theme={pageContextTheme} className="flex items-center">
            <ChatBubbleBottomCenterTextIcon className="w-7 h-7 mr-3" style={{color: pageContextTheme.primary}}/>
            Brainstorming & Strategic Impact
        </SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary" className="mb-6">
            <RedactedText
                text="Based on the research insights, collaborative brainstorming sessions led to proposals for two key areas of improvement aimed at significantly enhancing agent efficiency and platform utility."
                isRedacted={isRedacted}
            />
        </Paragraph>
        <div className="space-y-8 md:space-y-10">
            {brainstormingAreas.map((area, areaIndex) => (
                <StyledCard
                    key={`brainstorm-area-${areaIndex}`}
                    theme={theme}
                    elevation="md"
                    className="p-5 md:p-6"
                >
                    <h4 className="text-xl md:text-2xl font-semibold mb-3" style={{color: theme.glassHeadingColor}}>{area.title}</h4>
                    <div className="flex flex-wrap gap-2.5 mb-6">
                        {area.tags.map(tag => (
                            <span key={tag} className="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-full" style={{backgroundColor: theme.primary, color: theme.onPrimary}}>{tag}</span>
                        ))}
                    </div>
                    <div className="grid md:grid-cols-2 gap-5 md:gap-6">
                        <DetailItemCard
                            icon={area.oldApproach.icon}
                            title={area.oldApproach.title}
                            description={
                                <StyledList
                                    items={area.oldApproach.descriptionItems.map((item, i) =>
                                        <RedactedText key={i} text={item} isRedacted={isRedacted} />
                                    )}
                                    theme={theme}
                                    paragraphVariant="secondary"
                                />
                            }
                            theme={theme}
                            className="h-full"
                        >
                           <div className="relative w-full aspect-square">
                                <img
                                  src={area.oldApproach.imageUrl}
                                  alt={area.oldApproach.imageLabel}
                                  className="w-full h-full object-cover rounded-md"
                                  style={{ border: `1px solid ${theme.imageBorderColor}` }}
                                  loading="lazy"
                                />
                                <PrivacyOverlay theme={theme} />
                            </div>
                        </DetailItemCard>
                        <DetailItemCard
                            icon={area.newProposal.icon}
                            title={area.newProposal.title}
                            description={
                                <StyledList
                                    items={area.newProposal.descriptionItems.map((item, i) =>
                                        <RedactedText key={i} text={item} isRedacted={isRedacted} />
                                    )}
                                    theme={theme}
                                    paragraphVariant="secondary"
                                />
                            }
                            theme={theme}
                            className="h-full"
                             style={{backgroundColor: theme.secondaryContainer, border: `1px solid ${theme.secondary}`}}
                        >
                            <div className="relative w-full aspect-square">
                                <img
                                  src={area.newProposal.imageUrl}
                                  alt={area.newProposal.imageLabel}
                                  className="w-full h-full object-cover rounded-md"
                                  style={{ border: `1px solid ${theme.onSecondaryContainer}` }}
                                  loading="lazy"
                                />
                                <PrivacyOverlay theme={theme} />
                            </div>
                        </DetailItemCard>
                    </div>
                </StyledCard>
            ))}
        </div>
      </section>

      <hr className={hrClass} style={{borderColor: theme.outlineVariant}}/>

      <section id="indihood-impact-summary" className="mb-10 md:mb-12">
        <SectionHeading theme={pageContextTheme} className="flex items-center">
            <SparklesIcon className="w-7 h-7 mr-3" style={{color: pageContextTheme.primary}}/>
            Overall Impact
        </SectionHeading>
        <StyledList
            items={overallImpactBulletPoints.map((item, i) =>
                <RedactedText key={i} text={item} isRedacted={isRedacted} />
            )}
            theme={pageContextTheme}
            paragraphVariant="primary"
            className="my-5 md:my-6"
        />
         <img
            src="https://github.com/cmehul96/Portfolio/blob/main/indi13.jpg?raw=true"
            alt="Visual of Platform Transformation or Agent Satisfaction Metrics"
            className="w-full h-auto object-cover rounded-lg shadow-md mt-6"
            style={{ border: `1px solid ${theme.imageBorderColor}` }}
            loading="lazy"
        />
      </section>

      <div className="mt-12 md:mt-16 text-center">
        <Paragraph theme={pageContextTheme} variant="primary" className="text-xl md:text-2xl font-semibold">✨ Thank You for Reviewing! ✨</Paragraph>
      </div>
    </article>
  );
};

export default IndihoodProjectDetail;
