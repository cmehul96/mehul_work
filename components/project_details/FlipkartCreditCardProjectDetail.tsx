import React, { useState, ChangeEvent, MouseEvent, FormEvent } from 'react';
import { PortfolioProject } from '../../types';
import { ProjectThemeColors } from '../../theme';

// Import shared UI elements
import SectionHeading from '../ui_elements/SectionHeading';
import Paragraph from '../ui_elements/Paragraph';
import StyledList from '../ui_elements/StyledList';
import InsightCard from '../ui_elements/InsightCard';
import DetailItemCard from '../ui_elements/DetailItemCard';
import RedactedText from '../ui_elements/RedactedText';
import {
    InfoIcon,
    SparklesIcon,
    DiscussionIcon,
    CheckBadgeIcon,
    UsersGroupIcon,
    LightBulbIcon,
    StrategyIcon,
    AcademicCapIcon,
    LockClosedIcon,
    LockOpenIcon
} from '../../constants';


interface FlipkartCreditCardProjectDetailProps {
  project: PortfolioProject;
  themeColors: ProjectThemeColors;
}

// Define InsightCard titles as constants
const insightCardTitle1 = "For NTC users, credit is a source of anxiety, not aspiration.";
const insightCardTitle2 = "Experienced users are pragmatic; they don't \"apply,\" they are \"offered.\"";
const insightCardTitle3 = "The concept of a \"Co-Branded Card\" is poorly understood and met with skepticism.";


const FlipkartCreditCardProjectDetail: React.FC<FlipkartCreditCardProjectDetailProps> = ({ project, themeColors: theme }) => {
  const [isRedacted, setIsRedacted] = useState(true);
  const [showPasswordPrompt, setShowPasswordPrompt] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const CONFIDENTIAL_PASSWORD = "Foresight2025";

  const handleUnlockToggle = () => {
    if (isRedacted) {
      setShowPasswordPrompt(true);
    } else {
      setIsRedacted(true);
      setPasswordError('');
    }
  };

  const handlePasswordSubmit = (e: FormEvent<HTMLFormElement>) => {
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

  const hrClass = "my-8 md:my-10";

  // Theme for elements directly on page background
  const pageContextTheme = {
    ...theme,
    glassTextPrimary: theme.textColorPrimary,
    glassTextSecondary: theme.textColorSecondary,
    glassTextMuted: theme.textColorMuted,
    glassHeadingColor: theme.headingColor,
  };

  // Insight content extracted for clarity
  const insight1Desc = "New users were highly apprehensive, viewing credit cards as a path to debt. This fear was rooted in misconceptions about hidden fees, high-interest rates, and the potential for a negative impact on their CIBIL (credit) score. They felt their debit cards already offered sufficient benefits, making the leap to a credit card seem risky and unnecessary.";
  const insight1Quote = "CC is the most expensive loan, late fee, EMI interest, lots of expenses, so it's best to avoid it.";

  const insight2Desc = "The research revealed that almost no experienced cardholders had proactively applied for their first card. Instead, they were typically offered a free card by their bank, usually in conjunction with a salary account. This insight fundamentally challenged the assumption of an active, application-driven user journey. For this segment, the primary drivers for adoption were tangible benefits like No-Cost EMIs and financial independence, not brand prestige.";

  const insight3Desc = "There was low awareness of what a co-branded card is. Users perceived these cards as restrictive, believing the benefits would only apply to a single platform, like Flipkart. This indicated a critical educational gap and a barrier to communicating the card's wider value proposition.";
  const insight3Quote = "Amazon, Fk and Paytm have their cards but we are restricted to buy on that platform only as offers are only there.";

  const newOverviewParagraph = "As Lead UX Researcher, I spearheaded foundational research for the Flipkart-Axis Bank co-branded credit card. In a competitive Indian financial market, critical unknowns existed regarding user perceptions and barriers to credit adoption. My goal was to uncover deep insights from both New-to-Credit and Existing-to-Credit users, evaluate existing product messaging on the store page, and ultimately inform a data-driven product and marketing strategy.";


  const challengeNTCDescription = "Understand the deep-seated apprehensions and deterrents that prevent New-to-Credit (NTC) users from adopting a credit card. This involved exploring their fears, misconceptions, and perceived value of credit.";
  const challengeETCDescription = "Identify the specific value propositions and incentives that would motivate Existing-to-Credit (ETC) users to adopt a new card in a market already saturated with various credit card options.";

  const approachFGDDescription = "Conducted 8 in-depth focus group sessions with 42 participants in Bangalore and Jaipur. This method allowed for capturing diverse perspectives from both metro and Tier-2 cities, with groups segmented by age, gender, and credit experience (NTC vs. ETC) to gather rich qualitative data on attitudes and behaviors.";
  const approachUTDescription = "Tested the current store page for the co-branded credit card within the focus group sessions. This helped to identify comprehension gaps, usability issues, and the effectiveness of the existing messaging in conveying the card's value proposition to potential users.";

  const impactPillarsData = [
    {
      icon: <AcademicCapIcon />,
      title: "Pillar 1: Education & Trust Building",
      description: "Counter fear and misinformation for NTC users by demystifying credit card usage, fees, and benefits, building trust and positioning the card as a safe, smart financial tool.",
      imageLabel: "Visual for Education Pillar",
      imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/f20.jpeg?raw=true"
    },
    {
      icon: <SparklesIcon />,
      title: "Pillar 2: Redefining & Communicating Value",
      description: "Address gaps in store page communication. Redesign to clearly demonstrate benefits (e.g., savings calculator), as users misunderstood cashback and terms like 'lounge access'.",
      imageLabel: "Visual for Redefining Value Pillar",
      imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/f9.jpeg?raw=true"
    },
    {
      icon: <UsersGroupIcon />,
      title: "Pillar 3: Strategic & Targeted Acquisition",
      description: "For high-potential ETC users, proposed a 'card-on-card' strategy. For NTC users (especially working women), focused on hyper-relevant offers.",
      imageLabel: "Visual for Targeted Acquisition Pillar",
      imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/f3.jpeg?raw=true"
    },
    {
      icon: <StrategyIcon />,
      title: "Pillar 4: Enhancing Engagement & Retention",
      description: "Improve in-app card management to be a one-stop-shop for payments, expense tracking, and offer discovery, increasing engagement and retention.",
      imageLabel: "Visual for Enhancing Retention Pillar",
      imageUrl: "https://github.com/cmehul96/Portfolio/blob/main/f2.jpeg?raw=true"
    }
  ];

  return (
    <article
        className="mx-auto p-6 md:p-8 lg:p-10"
    >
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
          onMouseEnter={(e: MouseEvent<HTMLButtonElement>) => {
              e.currentTarget.style.backgroundColor = theme.primary;
              e.currentTarget.style.color = theme.onPrimary;
          }}
          onMouseLeave={(e: MouseEvent<HTMLButtonElement>) => {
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
          <div
            className="w-full max-w-md bg-white dark:bg-neutral-900 rounded-xl shadow-2xl p-8"
            style={{ backgroundColor: theme.surfaceContainerLowest }}
          >
            <form onSubmit={handlePasswordSubmit}>
              <h3 className="text-xl font-semibold mb-4" style={{color: theme.glassHeadingColor}}>Enter Password</h3>
              <p className="text-sm mb-4" style={{color: theme.glassTextSecondary}}>To view confidential details, please enter the password.</p>
              <input
                type="password"
                value={passwordInput}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setPasswordInput(e.target.value)}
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
                  onMouseEnter={(e: MouseEvent<HTMLButtonElement>) => e.currentTarget.style.opacity = '0.8'}
                  onMouseLeave={(e: MouseEvent<HTMLButtonElement>) => e.currentTarget.style.opacity = '1'}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-medium rounded-lg transition-colors"
                  style={{ backgroundColor: theme.primary, color: theme.onPrimary }}
                  onMouseEnter={(e: MouseEvent<HTMLButtonElement>) => e.currentTarget.style.backgroundColor = theme.secondary }
                  onMouseLeave={(e: MouseEvent<HTMLButtonElement>) => e.currentTarget.style.backgroundColor = theme.primary }
                >
                  Unlock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      <header className="text-center mb-10 md:mb-14 pt-2">
        <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-extrabold mb-3 tracking-tighter" style={{color: theme.headingColor}}>
          {project.title}
        </h1>
        <p className="text-md md:text-lg" style={{color: theme.textColorMuted}}>
          {project.client} &bull; {project.year}
        </p>
      </header>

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
              <span key={index} className="px-3 py-1.5 text-xs rounded-full font-medium" style={{backgroundColor: theme.primary, color: theme.onPrimary}}>
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <section id="overview" className="mb-8 md:mb-10">
        <SectionHeading theme={pageContextTheme}>Overview</SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary" className="mb-6">
            {newOverviewParagraph}
        </Paragraph>
      </section>

      <hr className={hrClass} style={{borderColor: theme.outlineVariant}} />

      <section id="challenge" className="mb-8 md:mb-10">
        <SectionHeading theme={pageContextTheme}>The Challenge</SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary" className="mb-6">
          The core challenge was twofold, addressing distinct user segments with unique needs and perceptions regarding credit.
        </Paragraph>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <DetailItemCard
                icon={<InfoIcon />}
                title="New-to-Credit (NTC) User Challenges"
                description={challengeNTCDescription}
                theme={theme}
                className="h-full"
            >
                <img
                    src="https://github.com/cmehul96/Portfolio/blob/main/f16.jpg?raw=true"
                    alt="Visualizing NTC User Apprehensions"
                    className="w-full h-full object-cover rounded-md shadow-sm"
                    style={{ border: `1px solid ${theme.imageBorderColor}` }}
                    loading="lazy"
                />
            </DetailItemCard>
            <DetailItemCard
                icon={<SparklesIcon />}
                title="Existing-to-Credit (ETC) User Challenges"
                description={challengeETCDescription}
                theme={theme}
                className="h-full"
            >
                <img
                    src="https://github.com/cmehul96/Portfolio/blob/main/f13.jpg?raw=true"
                    alt="Visualizing ETC User Value Proposition Needs"
                    className="w-full h-full object-cover rounded-md shadow-sm"
                    style={{ border: `1px solid ${theme.imageBorderColor}` }}
                    loading="lazy"
                />
            </DetailItemCard>
        </div>
      </section>

      <hr className={hrClass} style={{borderColor: theme.outlineVariant}} />

      <section id="approach-methods" className="mb-8 md:mb-10">
        <SectionHeading theme={pageContextTheme}>My Approach & Methods</SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary" className="mb-6">
          I designed and executed a multi-faceted qualitative study to ensure a comprehensive understanding of the problem space.
        </Paragraph>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <DetailItemCard
                icon={<DiscussionIcon />}
                title="Focus Group Discussions"
                description={approachFGDDescription}
                theme={theme}
                className="h-full"
            >
                <img
                    src="https://github.com/cmehul96/Portfolio/blob/main/f10.jpeg?raw=true"
                    alt="Image of Focus Group Session"
                    className="w-full h-full object-cover rounded-md shadow-sm"
                    style={{ border: `1px solid ${theme.imageBorderColor}` }}
                    loading="lazy"
                />
            </DetailItemCard>
            <DetailItemCard
                icon={<CheckBadgeIcon />}
                title="Usability Testing"
                description={approachUTDescription}
                theme={theme}
                className="h-full"
            >
                <img
                    src="https://github.com/cmehul96/Portfolio/blob/main/f4.jpeg?raw=true"
                    alt="Image of Usability Testing on Store Page"
                    className="w-full aspect-square object-cover rounded-md shadow-sm"
                    style={{ border: `1px solid ${theme.imageBorderColor}` }}
                    loading="lazy"
                />
            </DetailItemCard>
        </div>
      </section>

      <hr className={hrClass} style={{borderColor: theme.outlineVariant}} />

      <section id="key-insights" className="mb-8 md:mb-10">
        <SectionHeading theme={pageContextTheme}>Key Insights Uncovered</SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary" className="mb-6">
          My analysis distilled complex user sentiments into three core strategic insights that became the foundation of the project's strategy.
        </Paragraph>
        <div className="space-y-6 md:space-y-8">
            {[insightCardTitle1, insightCardTitle2, insightCardTitle3].map((title, idx) => {
              const descs = [insight1Desc, insight2Desc, insight3Desc];
              const quotes = [insight1Quote, undefined, insight3Quote];
              const redactIndex = Math.floor(title.length / 2);
              const visibleTitle = title.slice(0, redactIndex);
              const redactedTitle = title.slice(redactIndex);
              return (
                <InsightCard
                  key={idx}
                  index={idx}
                  title={<>{visibleTitle}<RedactedText text={redactedTitle} isRedacted={isRedacted} /></>}
                  description={<RedactedText text={descs[idx]} isRedacted={isRedacted} />}
                  quote={quotes[idx]}
                  theme={theme}
                >
                  <img
                    src={
                      idx === 0
                        ? "https://github.com/cmehul96/Portfolio/blob/main/f32.jpeg?raw=true"
                        : idx === 1
                        ? "https://github.com/cmehul96/Portfolio/blob/main/f11.jpeg?raw=true"
                        : "https://github.com/cmehul96/Portfolio/blob/main/f21.jpeg?raw=true"
                    }
                    alt={`Visual for Insight ${idx + 1}`}
                    className="w-full aspect-video object-cover rounded-md shadow-sm mt-3"
                    style={{ border: `1px solid ${theme.imageBorderColor}` }}
                    loading="lazy"
                  />
                </InsightCard>
              );
            })}
        </div>
      </section>

      <hr className={hrClass} style={{borderColor: theme.outlineVariant}} />

      <section id="impact" className="mb-8 md:mb-10">
        <SectionHeading theme={pageContextTheme}>Impact: Driving a User-Centered Strategy</SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary" className="mb-4">
          <RedactedText text="My research findings and strategic recommendations were instrumental in shaping the product's direction. I developed a strategic framework based on key pillars to guide the team's efforts, ensuring our work was directly tied to the needs I had uncovered." isRedacted={isRedacted} />
        </Paragraph>
        <Paragraph theme={pageContextTheme} variant="primary" className="mt-5 mb-6">
          <RedactedText text="My research directly led to the following strategic initiatives, visualized as distinct pillars:" isRedacted={isRedacted} />
        </Paragraph>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {impactPillarsData.map((pillar, index) => (
                <DetailItemCard
                    key={`pillar-${index}`}
                    icon={pillar.icon}
                    title={<RedactedText text={pillar.title} isRedacted={isRedacted} />}
                    description={<RedactedText text={pillar.description} isRedacted={isRedacted} />}
                    theme={theme}
                    className="h-full"
                >
                    <img
                        src={pillar.imageUrl}
                        alt={pillar.imageLabel}
                        className="w-full h-full object-cover rounded-md shadow-sm"
                        style={{ border: `1px solid ${theme.imageBorderColor}` }}
                        loading="lazy"
                    />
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

export default FlipkartCreditCardProjectDetail;
