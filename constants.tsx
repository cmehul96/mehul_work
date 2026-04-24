import React from 'react';
import { NavItem, ContactInfo, ExperienceItemData, Skill, EducationInfo, PortfolioProject, IconProps } from './types';
import {
  SparklesIcon as HeroSparklesIcon,
  InformationCircleIcon as HeroInformationCircleIcon,
  UserGroupIcon as HeroUserGroupIcon,
  MagnifyingGlassIcon as HeroMagnifyingGlassIcon,
  PresentationChartLineIcon as HeroPresentationChartLineIcon,
  CheckBadgeIcon as HeroCheckBadgeIcon,
  LightBulbIcon as HeroLightBulbIcon,
  BeakerIcon as HeroBeakerIcon,
  ChatBubbleOvalLeftEllipsisIcon as HeroChatBubbleOvalLeftEllipsisIcon,
  AcademicCapIcon as HeroAcademicCapIcon,
  ArrowPathIcon as HeroArrowPathIcon,
  SunIcon,
  MoonIcon,
  ChartPieIcon,
  ClipboardDocumentCheckIcon,
  TableCellsIcon,
  EyeIcon,
  BookOpenIcon,
  UsersIcon,
  CalculatorIcon,
  CircleStackIcon,
  FlagIcon,
  PaintBrushIcon,
  GlobeAltIcon,
  BriefcaseIcon,
  QueueListIcon,
  UserCircleIcon as HeroUserCircleIcon,
  Squares2X2Icon,
  PhotoIcon as HeroPhotoIcon,
  LockClosedIcon as HeroLockClosedIcon,
  LockOpenIcon as HeroLockOpenIcon,
  ClockIcon as HeroClockIcon,
} from '@heroicons/react/24/outline';

export const InfoIcon = HeroInformationCircleIcon;
export const StrategyIcon = HeroPresentationChartLineIcon;
export const MicroscopeIcon = HeroMagnifyingGlassIcon;
export const SparklesIcon = HeroSparklesIcon;
export const UsersGroupIcon = HeroUserGroupIcon;
export const LightBulbIcon = HeroLightBulbIcon;
export const CheckBadgeIcon = HeroCheckBadgeIcon;
export const BeakerIcon = HeroBeakerIcon;
export const DiscussionIcon = HeroChatBubbleOvalLeftEllipsisIcon;
export const AcademicCapIcon = HeroAcademicCapIcon;
export const ArrowPathIcon = HeroArrowPathIcon;
export const ClockIcon = HeroClockIcon;
export const PhotoIcon = HeroPhotoIcon;
export const LockClosedIcon = HeroLockClosedIcon;
export const LockOpenIcon = HeroLockOpenIcon;

export const CONTACT_INFO: ContactInfo = {
  name: "Mehul Chaudhary",
  title: "Mixed Methods UX Researcher",
  phone: "+919085684420",
  email: "mehulchaudhary2014@gmail.com",
  linkedin: "https://www.linkedin.com/in/cmehul/",
  linkedinDisplay: "linkedin.com/in/cmehul",
  tagline: "Strategic Insights for Multi-Stakeholder Ecosystems",
  briefIntro: "Senior UX Researcher specializing in mixed-methods discovery and strategic synthesis for high-scale B2B/B2C products. Expert in translating complex user behaviors into actionable product roadmaps."
};

export const NAV_ITEMS: NavItem[] = [
  { name: "Home", href: "#home" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export const EXPERIENCE_DATA: ExperienceItemData[] = [
  {
    id: "indihood",
    role: "UX Researcher III",
    company: "Indihood",
    location: "Bengaluru",
    duration: "Jul 2023 – Present",
    responsibilities: [
      "Orchestrating generative mixed-methods studies for Avanti Banking SaaS, identifying systemic inefficiencies in micro-lending agent workflows.",
      "Developing data-driven recruitment strategies using SQL and Excel to triangulate qualitative insights with large-scale behavioral telemetry.",
      "Leading cross-functional concept evaluations to define the architecture of a multi-tenant Banking SaaS ecosystem."
    ],
    logoSeed: "indihood_logo_ux"
  },
  {
    id: "swiggy",
    role: "Senior UX Researcher",
    company: "Swiggy",
    location: "Bengaluru",
    duration: "Aug 2022 – Jan 2023",
    responsibilities: [
      "Led foundational research on 'India Next' segments, defining the UX interventions required for expansion into Tier-2 and Tier-3 markets.",
      "Spearheaded behavioral investigations into high-frequency user ordering latency, identifying 'Cuisine Fatigue' as a primary friction point.",
      "Synthesized complex behavioral patterns into actionable design mandates for the Food Discovery squad."
    ],
    logoSeed: "swiggy_logo_ux"
  },
  {
    id: "flipkart",
    role: "UX Researcher II",
    company: "Flipkart",
    location: "Bengaluru",
    duration: "Jul 2019 – Jul 2022",
    responsibilities: [
      "Research Lead for the Fintech and Payments charter, managing the end-to-end research lifecycle for credit and insurance products.",
      "Conducted longitudinal studies on credit-line perceptions among low-affluent demographics, shaping the 'New-to-Credit' strategy.",
      "Collaborated with product leadership to translate research findings into multi-quarter strategic roadmaps."
    ],
    logoSeed: "flipkart_logo_ux"
  },
  {
    id: "uber",
    role: "UX Researcher (Contract)",
    company: "Uber",
    location: "Bengaluru",
    duration: "Jun 2018 – Dec 2018", 
    responsibilities: [
      "Global Research Team contributor, specializing in high-capacity transit and pool ride dynamics in emerging markets.",
      "Executed longitudinal diary studies to define the information architecture for Uber Lite, optimizing for low-bandwidth and high-latency environments.",
      "Facilitated ride-alongs and contextual inquiries to assess the operational feasibility of Uber Bus pilots."
    ],
    logoSeed: "uber_logo_ux"
  }
];

export const SKILLS_DATA: Skill[] = [
  { id: "s1", name: "Mixed-Methods Research", icon: ChartPieIcon },
  { id: "s2", name: "Foundational Discovery", icon: HeroMagnifyingGlassIcon },
  { id: "s3", name: "Stakeholder Synthesis", icon: BriefcaseIcon },
  { id: "s4", name: "Longitudinal Studies", icon: BookOpenIcon },
  { id: "s5", name: "Strategic Roadmapping", icon: FlagIcon },
  { id: "s6", name: "SQL & Data Triangulation", icon: CircleStackIcon },
  { id: "s7", name: "Concept Evaluation", icon: ClipboardDocumentCheckIcon },
  { id: "s8", name: "Contextual Inquiry", icon: EyeIcon },
  { id: "s9", name: "Behavioral Analysis", icon: CalculatorIcon },
  { id: "s10", name: "Usability Testing", icon: CheckBadgeIcon },
  { id: "s11", name: "Workshop Facilitation", icon: PaintBrushIcon },
  { id: "s12", name: "Ethnography", icon: GlobeAltIcon }
];


export const EDUCATION_DATA: EducationInfo = {
  degree: "Bachelors of Design",
  institution: "IIT Guwahati",
  cgpa: "8.39 CGPA",
  duration: "Jul 2014 – May 2018"
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "project-foresite-command-center",
    title: "Foresite: Architecting the Future of Agentic Research",
    shortDescription: "Designing the operating system for institutional memory, leveraging AI to synthesize qualitative discovery into strategic mandates.",
    tags: ["SaaS", "AI", "Agentic Research", "Foundational Discovery", "Product Strategy", "B2B"],
    problem: "UX research remains a slow, manual bottleneck in fast-moving engineering cultures. Institutional memory is fragmented, leading to 'insight latency' where research becomes stale before it can be acted upon.",
    solution: "Developing a 'Command Center' that automates the research lifecycle via agentic AI. The platform ingestion organization context to generate parallel discovery sessions and adaptive probing, significantly reducing synthesis time from weeks to minutes.",
    impact: "Successfully validated with pilots at Myntra, Groww, and HubSpot, proving a 10x velocity increase in foundational discovery cycles.",
    year: "2024–Present",
    client: "Foresite",
    detailedMethodology: [
      "Agentic Systems Design",
      "Context-Aware Synthesis Workflows",
      "B2B Pilot Lifecycle Management",
      "Strategic Thematic Mapping"
    ],
    keyLearnings: [
      "Researchers prioritize cognitive calmness and systemic reliability over feature density.",
      "Institutional context ingestion is the critical bridge for making AI-generated insights actionable.",
      "Automation must be designed as a collaborator, not a replacement, to maintain research integrity."
    ]
  },
  {
    id: "project-ai-investing-report",
    title: "The Trust Barrier: AI Adoption in Wealth Management",
    shortDescription: "A longitudinal mixed-methods study investigating the psychological hurdles of delegating financial autonomy to autonomous agents.",
    tags: ["AI", "Fintech", "Mixed-Methods", "Behavioral Economics", "Trust Dynamics"],
    problem: (
      <>
        Mass-affluent investors utilize AI for data acceleration but exhibit a hard <span className="redaction-block">\"trust ceiling\"</span> when it comes to autonomous trade execution.
      </>
    ),
    solution: "Designed a 4-tier framework for AI Financial Autonomy, mapping parametric control vs. perceived risk. Conducted deep-dive IDIs with high-net-worth individuals to identify the specific trust signals required for delegation.",
    impact: "Defined the strategic roadmap for Foresite's fintech vertical, identifying 'Custom Agentic Control' as the primary driver for user adoption.",
    year: "2024",
    client: "Foresite (Powered Research)",
    detailedMethodology: [
      "Qualitative IDIs with substantive participants (₹50L - ₹2Cr Net Worth)",
      "Agentic Synthesis of 500+ minutes of interview data",
      "Behavioral Economics Framework Development",
      "Strategic Risk-Autonomy Mapping"
    ],
    keyLearnings: [
      "Insight 1: Accuracy is secondary to Agency. Users require the ability to 'guide' the AI, even if the AI is statistically more accurate.",
      "Insight 2: Hallucination anxiety is the primary deterrent for execution-layer adoption.",
      "Insight 3: Trust is built through 'Show Your Work' transparency, not just outcome success."
    ]
  },
  {
    id: "project-indihood-saas-ux",
    title: "Operational Efficiency in Micro-Lending: A Contextual Inquiry",
    shortDescription: "Re-engineering B2B SaaS workflows for microfinance agents through shadowing and multi-tenant generative research.",
    tags: ["Fintech", "B2B SaaS", "Contextual Inquiry", "Shadowing", "Operational UX"],
    problem: (
      <>
        Field agents for microfinance institutions faced significant cognitive load due to fragmented tools, leading to high error rates and delayed repayment logging. In rural clusters, network latency often forced agents to rely on <span className="redaction-block">redundant physical ledgers</span>, creating systemic data fragmentation.
      </>
    ),
    solution: "Conducted extensive shadowing across rural/semi-urban clusters to map the 'In-Field Lifecycle'. Proposed a revamped Banking SaaS architecture featuring in-situ repayment logging and an 'Agent Command' dashboard that prioritized offline-first synchronization and single-handed mobile interactions.",
    impact: "Influenced the redesign of the Avanti platform, targeting a 90% reduction in repayment logging latency and eliminating reliance on manual EMI sheets. Defined the UX architecture for multi-tenant banking modules currently serving 1M+ borrowers.",
    year: "2024",
    client: "Indihood",
    detailedMethodology: [
      "Shadowing & Contextual Inquiry across 4 diverse geographic clusters",
      "SQL-driven User Selection and Behavioral Triangulation",
      "Participatory Design Workshops with Field Supervisors",
      "Workflow Logic Decomposition and Service Blueprinting"
    ],
    keyLearnings: [
      "Physical tools (EMI sheets/diaries) persist because digital solutions lack 'offline-first' reliability in low-connectivity areas.",
      "Mobile UX for field agents must be designed for single-handed, high-glare environment usage with high-contrast UI patterns.",
      "Trust in the platform is directly tied to real-time sync visibility—agents need immediate visual confirmation of data integrity."
    ]
  },
  {
    id: "project-swiggy-hf-users",
    title: "The Exploration Paradox: Solving Decision Fatigue for Power Users",
    shortDescription: "Strategic investigation into hyper-engaged user segments, identifying 'Cuisine Fatigue' as the driver for order latency.",
    tags: ["Behavioral Analysis", "Food-Tech", "Power Users", "Discovery IA"],
    problem: (
      <>
        High-frequency users took over <span className="redaction-block">2.5x longer</span> to decide than average users, indicating a failure in the discovery engine to cater to 'hyper-explored' palettes. This 'exploration paradox' led to higher abandonment rates among the platform's most valuable segment.
      </>
    ),
    solution: "Hybrid study involving retrospective walkthroughs and think-aloud tasks. Identified that power users decide based on 'Appetite Context' (e.g., post-gym, late-night work, comfort) rather than just cuisine category. Developed a taxonomy of 'Appetite Triggers' to inform the next-gen discovery engine.",
    impact: "Led to the implementation of 'Need-Based Filtering' and intelligent suggestion rotation, reducing decision time for the top 5% user segment. Shaped the 'India Next' expansion strategy by defining discovery patterns for Tier-2 markets.",
    year: "2022",
    client: "Swiggy",
    detailedMethodology: [
      "1:1 In-depth Behavioral Walkthroughs",
      "Think-Aloud Protocol for discovery tasks",
      "Cuisine Overlap Analysis vs. Decision Time Correlation",
      "Thematic Synthesis of 'Appetite Triggers' and Contextual Jobs-to-be-Done"
    ],
    keyLearnings: [
      "Power users suffer from 'Cuisine Fatigue'—their week-over-week cuisine overlap is significantly lower than average, necessitating dynamic variety.",
      "The 'Fallback Effect': When discovery feels risky, users regress to trusted favorites, even if they crave variety, indicating a need for risk-mitigation features (e.g., mini-reviews).",
      "Exploration needs 'Escape Hatches'—easy ways to revert to known-good options when new discovery fails to meet immediate appetite triggers."
    ]
  },
  {
    id: "project-uber-pool-diary-study",
    title: "The Commute Lifecycle: Trust & Reliability in Shared Transit",
    shortDescription: "A 10-day longitudinal diary study across 9 Indian metros, shaping the IA for Uber Lite.",
    tags: ["Longitudinal Research", "Emerging Markets", "Information Architecture", "Diary Study"],
    problem: (
      <>
        Uber Pool commuters in India faced high anxiety due to unpredictable ETDs and complex routing. On low-end devices, the heavy map-based UI resulted in frequent crashes and <span className="redaction-block">\"blackout zones\"</span> during critical booking moments.
      </>
    ),
    solution: "Designed a 10-day longitudinal diary study with 20 high-frequency commuters. Mapped the 'Reliability Gamble' framework to identify the absolute minimum information required for a map-less UI. Optimized for low-bandwidth environments by prioritizing text-based trust signals over heavy assets.",
    impact: "Established the Information Hierarchy for Uber Lite, prioritizing ETD and drop-off order as primary trust signals. Successfully launched across global emerging markets, serving millions of users on entry-level Android devices.",
    year: "2018",
    client: "Uber",
    detailedMethodology: [
      "10-Day Longitudinal Diary Study via WhatsApp and Contextual Logbooks",
      "Rigorous Recruitment (6,600+ screened to select 20 representative users across socio-economic strata)",
      "User Journey Mapping (Mapping 'Emotional Friction' across Best, Typical, and Worst-Case scenarios)",
      "IA Hierarchy Decomposition for map-less, low-bandwidth environments"
    ],
    keyLearnings: [
      "Estimated Time of Drop-off (ETD) is the #1 driver of commuter trust, far outweighing real-time route visualization.",
      "Reliability is a gamble: commuters trade cost for certainty, and once a threshold is crossed, trust erosion is permanent and affects LTV.",
      "Lite interfaces must prioritize 'Decision-Critical Data' (Price, ETD, Capacity) over 'Delight-Focused Visualization' to maintain functional utility in high-stress contexts."
    ]
  },
  {
    id: "project-flipkart-credit-card",
    title: "Decoding Credit Adoption: Foundational Fintech Strategy",
    shortDescription: "Strategic research for the Flipkart-Axis Bank co-branded credit card, uncovering deep-seated apprehensions in 'New-to-Credit' segments.",
    tags: ["Fintech", "Foundational Research", "Emerging Markets", "Behavioral Strategy"],
    problem: "Understanding the deterrents preventing credit card adoption among low-affluent, digital-first shoppers in Tier-2 Indian cities.",
    solution: "Multi-city Focus Group Discussions and participatory workshops to map misconceptions around credit and debt. Developed the 'Value Perception Pyramid' to guide marketing and UI transparency.",
    impact: "Directly influenced the value proposition and onboarding flow for the co-branded card, leading to record-high adoption in NTC segments.",
    year: "2019-2020",
    client: "Flipkart & Axis Bank",
    detailedMethodology: [
      "Focus Group Discussions (8 sessions, 42 participants) across Bangalore/Jaipur",
      "Participatory Concept Mapping",
      "NTC (New-to-Credit) vs. ETC (Existing-to-Credit) Comparative Analysis",
      "Strategic Value Prop Synthesis"
    ],
    keyLearnings: [
      "Credit is viewed as a source of anxiety, not empowerment, in low-affluent segments.",
      "Co-branding is often misunderstood as 'restricted usage,' requiring clear communication on universal utility.",
      "Transparency on fees and savings calculators are the most effective trust-building tools on the store page."
    ]
  }
];

export const PhoneIcon: React.FC<IconProps> = ({ className, style }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`w-5 h-5 ${className}`} style={style}>
    <path fillRule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C6.55 22.5 1.5 17.45 1.5 10.5V8.25V4.5Z" clipRule="evenodd" />
  </svg>
);

export const MailIcon: React.FC<IconProps> = ({ className, style }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`w-5 h-5 ${className}`} style={style}>
    <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
    <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = ({ className, style }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`w-5 h-5 ${className}`} style={style}>
    <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3v9zM6.5 8.25A1.75 1.75 0 118.25 6.5 1.75 1.75 0 016.5 8.25zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.65.65 0 00-.05.26V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.35 1.12 3.35 3.3V19h.01z" />
  </svg>
);

export const ChevronLeftIcon: React.FC<IconProps> = ({ className, style }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 ${className}`} style={style}>
    <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02Z" clipRule="evenodd" />
  </svg>
);

export const ArrowRightIcon: React.FC<IconProps> = ({ className, style }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={`w-4 h-4 ${className}`} style={style}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
  </svg>
);

export { SunIcon, MoonIcon };
