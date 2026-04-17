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
  SunIcon, // For Theme Switcher
  MoonIcon, // For Theme Switcher
  ChartPieIcon,
  ClipboardDocumentCheckIcon,
  TableCellsIcon, // Excel could be this or CalculatorIcon
  EyeIcon, // Shadowing
  BookOpenIcon, // Diary Studies
  UsersIcon, // Focus Group Discussions (alternative to UserGroupIcon)
  CalculatorIcon, // Quantitative Analysis, Excel
  CircleStackIcon, // SQL (database icon)
  FlagIcon, // Product Roadmap
  PaintBrushIcon, // Design Workshops
  GlobeAltIcon, // Ethnography
  BriefcaseIcon, // Stakeholder Management
  QueueListIcon, // Survey Design
  UserCircleIcon as HeroUserCircleIcon, // Persona Development
  Squares2X2Icon, // Added for Miro, Dashboard
  PhotoIcon as HeroPhotoIcon, // Added for ImagePlaceholder
  LockClosedIcon as HeroLockClosedIcon, // Added for Privacy Overlay
  LockOpenIcon as HeroLockOpenIcon, // Added for Redaction Unlock
  ClockIcon as HeroClockIcon, // Added for Impact Highlights
} from '@heroicons/react/24/outline';

export const CONTACT_INFO: ContactInfo = {
  name: "Mehul Chaudhary",
  title: "Mixed Methods UX Researcher",
  phone: "+919085684420",
  email: "mehulchaudhary2014@gmail.com",
  linkedin: "https://www.linkedin.com/in/cmehul/",
  linkedinDisplay: "linkedin.com/in/cmehul",
  tagline: "", // Removed tagline
  briefIntro: "" // Cleared to make tagline the primary intro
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
      "Organised and conducted the generative study to understand the end users of Avanti, involving shadowing and in-depth interviews to understand their jobs to be done, resulting in crucial pain-points discovery addressed with revamped designs.",
      "Fetched data using SQL and analysed it on Excel to find relevant user groups for recruitment, triangulate qualitative insights and discover issues/behaviours to follow up on.",
      "Conducted a number of concept evaluations to design a world class Banking SaaS platform, both on mobile and web."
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
      "Conducted the foundational study to understand how India Next (users in Tier2 and beyond) think, behave and act to help us solve for their specific needs. Suggested a number of UX interventions to improve the experience of India Next.",
      "Investigated why high frequency users take significantly more time to decide compared to an average user and came up with recommendations.",
      "Conducted usability/concept evaluations to assess if solutions solved intended problems and added value."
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
      "Led the Research charter of the Fintech and Payments Group at Flipkart.",
      "Led research to understand core perceptions of low affluent sections towards low credit line.",
      "Conducted initial foundational piece on Flipkart's co-branded credit card, understanding market dynamics and shaping future strategy.",
      "Conducted multiple brainstorming sessions with product and business based on research insights."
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
      "Worked with the Global Research Team on the riders side.",
      "Led foundational research using diary studies to redefine the experience of pool rides in India for Uber Lite, identifying core needs and crafting relevant UX for low-end smartphones/patchy networks.",
      "Co-worked on evaluating high capacity vehicles for commute in India, involving ride-alongs and in-depth interviews, aiding leadership decisions."
    ],
    logoSeed: "uber_logo_ux"
  }
];

export const SKILLS_DATA: Skill[] = [
  { id: "s1", name: "Data Analysis", icon: ChartPieIcon },
  { id: "s2", name: "Usability Testing", icon: ClipboardDocumentCheckIcon },
  { id: "s3", name: "In Depth Interviews", icon: HeroChatBubbleOvalLeftEllipsisIcon },
  { id: "s4", name: "Focus Group Discussions", icon: UsersIcon },
  { id: "s5", name: "Excel", icon: TableCellsIcon },
  { id: "s6", name: "Shadowing", icon: EyeIcon },
  { id: "s7", name: "Diary Studies", icon: BookOpenIcon },
  { id: "s8", name: "Brainstorming", icon: HeroLightBulbIcon },
  { id: "s9", name: "Quantitative Analysis", icon: CalculatorIcon },
  { id: "s10", name: "SQL", icon: CircleStackIcon },
  { id: "s11", name: "Product Roadmap", icon: FlagIcon },
  { id: "s12", name: "Design Workshops", icon: PaintBrushIcon },
  { id: "s13", name: "Ethnography", icon: GlobeAltIcon },
  // { id: "s14", name: "Microsoft Excel", icon: TableCellsIcon }, // Removed duplicate
  { id: "s15", name: "Miro", icon: Squares2X2Icon },
  { id: "s16", name: "Stakeholder Management", icon: BriefcaseIcon },
  { id: "s17", name: "Survey Design", icon: QueueListIcon },
  { id: "s18", name: "Persona Development", icon: HeroUserCircleIcon }
];


export const EDUCATION_DATA: EducationInfo = {
  degree: "Bachelors of Design",
  institution: "IIT Guwahati",
  cgpa: "8.39 CGPA",
  duration: "Jul 2014 – May 2018"
};

const ALL_PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "project-indihood-saas-ux",
    title: "Enhancing Microfinance Agent Workflow: A UX Deep Dive for Indihood's SaaS Platform",
    shortDescription: "A generative UX research study at Indihood to understand and improve the daily operations of microfinance agents using a SaaS platform, focusing on repayment processes and homepage utility.",
    imageUrl: `https://github.com/cmehul96/Portfolio/blob/main/indi12.jpeg?raw=true`,
    tags: ["Quant", "Shadowing", "Interviews", "Fintech", "SaaS", "Microfinance", "Agent Experience", "Generative Research", "User Interviews", "Contextual Inquiry", "Indihood", "B2B", "B2B2C", "India"],
    problem: "The initial SaaS platform for microfinance agents (Avanti app) at Indihood, while functional, presented significant operational challenges. Agents found it was not a one-stop solution for repayments, forcing them to rely on external tools like EMI sheets and diaries. The app's homepage was underutilized, lacking quick access to critical tasks like repayment management, tracking personal performance metrics, and receiving updates on recently submitted applications. Furthermore, the process for logging repayments was not designed for in-situ use, leading to delays and inefficiencies as agents had to record details manually and enter them into the app later. These issues combined created a fragmented and cumbersome experience, hindering agent productivity and satisfaction.",
    solution: "A multi-faceted generative research approach was employed to deeply understand the agents' context, tasks, and pain points. Key activities included: \n1. Direct Interviews: Conducted in-depth interviews with agents to understand their daily tasks, background, challenges, and overall workflow. \n2. Shadowing & Contextual Inquiry: Observed agents in their real-world environment to gain firsthand insights into their activities, tool usage, and the practical challenges they faced with the Avanti app. This helped in triangulating findings from interviews. \nBased on the insights, two primary solution areas were brainstormed and proposed: \n- Re-imagined Repayments Flow: To simplify submission, enable in-situ usage, and eliminate the need for external tools. This included concepts for a dedicated repayments page with an exhaustive list of borrowers and streamlined UPI QR code integration for instant payment registration. \n- Redesigned Agent Homepage: To provide a comprehensive overview and quick access to all relevant flows. This involved dedicated cards for collections, performance tracking, and monitoring the status of recently added applications.",
    impact: "The research provided critical insights into the agents' core needs and operational realities, directly informing the strategic redesign of the Avanti platform. The proposed solutions aimed to transform the agent experience by: \n- Significantly reducing reliance on manual processes and external tools for repayments. \n- Improving the efficiency of logging repayments by enabling on-the-spot data entry. \n- Making the homepage a valuable dashboard for agents, providing immediate access to key information and tasks. \n- Enhancing overall agent productivity and satisfaction with the platform. \nThese changes were poised to contribute to Indihood's mission of disrupting the microfinance industry by providing a best-in-class, user-centric SaaS solution for its B2B and B2B2C clients.",
    year: "2024",
    client: "Indihood",
    detailedMethodology: [
      "Direct Interviews to understand in depth about their day to day tasks and background along with challenges.",
      "This was followed up with shadowing to get a real world sense of their activities and also help with triangulation.",
      "RECRUITMENT_TABLE_DATA: Mysuru | F | 6 | 3 New, 3 Experienced || Saharanpur | M | 8 | 4 New, 4 Experienced"
    ],
    keyLearnings: [
      "Agents heavily rely on physical tools (EMI sheets, loan cards, diaries, receipt books) for repayment tasks as the Avanti app does not currently serve as a comprehensive, one-stop solution for these critical activities.",
      "The app's homepage real estate is poorly utilized from an agent's perspective. While it allows for search and initiating new applications, it lacks direct access to essential daily functions such as managing repayments, tracking personal performance metrics, and receiving updates on recently submitted applications.",
      "The current system for recording repayments is inefficient and not suited for real-time (in-situ) logging. Agents typically make notes on paper sheets or diaries during fieldwork and then file these repayments in the app later, a process that takes 1-2 minutes per repayment and requires navigating into individual loan details."
    ]
  },
  {
    id: "project-swiggy-hf-users",
    title: "The Exploration Paradox—Cutting Decision Time for Swiggy's Power Users",
    shortDescription: "Led research to diagnose why Swiggy's high-frequency users took 2.5x longer to order, developing strategies for a seamless, intelligent experience.",
    imageUrl: `https://github.com/cmehul96/Portfolio/blob/main/Gemini_Generated_Image_rjegs6rjegs6rjeg.jpeg?raw=true`, // Wider image
    tags: ["Interviews", "Walkthroughs", "Quant", "Food Delivery", "High-Frequency Users", "Behavioral Analysis", "Qualitative Research", "Swiggy", "Product Strategy", "User Interviews", "Think-Aloud Protocol", "Decision Making"],
    problem: (
      <>
        Analytics revealed a critical friction point: Swiggy's high-frequency (HF) users took over 2.5 times longer (~<span className="redaction-block">30 minutes</span>) to place an order than average users (~<span className="redaction-block">12 minutes</span>). This paradox, where the most engaged users faced the most difficulty, caused frustration and was a significant opportunity to improve retention and satisfaction.
      </>
    ),
    solution: "A deep qualitative study was designed using a hybrid methodology. This involved 1:1 in-depth interviews and behavioral walkthroughs with 8 high-frequency users in Bengaluru and Delhi. Each session included: \n1. Probing questions about general ordering habits. \n2. Retrospective walkthroughs of their last five orders to uncover context and triggers. \n3. A live, think-aloud ordering task to observe real-time discovery and decision-making.",
    impact: "Research provided an actionable framework shifting product strategy towards enabling smarter, faster decisions. Key recommendations included:\n1. Enable Effortless Re-ordering: Make 'my usuals' (favorite dishes/restaurants) a persistent, easily accessible entry point.\n2. Power Intelligent Discovery: Enhance 'Swiggy Suggests' with intelligent rotation of cuisine/restaurant recommendations for freshness.\n3. Introduce Need-Based Filtering: Add discovery pathways based on meal type and appetite (e.g., 'Light Meals,' 'Hearty Feasts') to align with user's immediate needs.",
    year: "2022",
    client: "Swiggy",
    detailedMethodology: [
      "1:1 In-depth Interviews",
      "Behavioral Walkthroughs (Retrospective for last five orders)",
      "Live Think-Aloud Ordering Task",
      "Qualitative Data Analysis (Thematic analysis, identifying patterns in 'exploration-exploitation' loop)"
    ],
    keyLearnings: [
      "Insight 1: They Suffer from 'Cuisine Fatigue.' High-frequency users get bored quickly (week-over-week cuisine overlap was 25% vs. 48% for average users), forcing an exhausting discovery process and decision paralysis.",
      "Insight 2: Their Exploration is High-Effort, High-Risk. HF users explore more restaurant menus but have higher rating standards. When extensive search yields no compelling new option, they 'fall back' to trusted favorites. The app made exploration difficult and provided no easy 'escape hatch'.",
      "Insight 3: They Decide Based on 'Appetite,' Not Just Cuisine. Choice is heavily influenced by immediate physical need/context (time of day, desired 'heaviness' of meal). The app's cuisine-focused discovery failed to address this fundamental trigger."
    ]
  },
  {
    id: "project-uber-pool-diary-study",
    title: "The Daily Commute—A Deep Dive into the Uber Pool Experience",
    shortDescription: "A 10-day diary study with 20 commuters across India, mapping real-world Uber Pool journeys to uncover pain points and drive product innovation for reliability, affordability, and trust.",
    imageUrl: `https://github.com/cmehul96/Portfolio/blob/main/image.png?raw=true`, // Updated image URL
    tags: ["Diary Study", "Longitudinal Research", "Commute", "Ride-sharing", "Uber Pool", "Uber Lite", "Qualitative Research", "Information Architecture", "Product Strategy", "India", "Uber"],
    problem: "The business relied on Pool as the go-to affordable commuting option, but anecdotal evidence suggested a growing gap between our product promise and the user's reality. I needed to answer fundamental questions:\n1. What does a 'perfect' Pool commute actually look like from the user's perspective?\n2. What are the most significant pain points that erode trust and cause churn?\n3. In a map-less UI like Uber Lite, what is the absolute most critical information a commuter needs to feel in control?",
    solution: "Designed and executed a 10-day diary study. Rigorous recruitment: I initiated a screening process starting with over 6,600 users to recruit 20 high-frequency Pool commuters across 9 major Indian cities, ensuring a nationally representative sample. Contextual data collection: Over 10 days, participants logged details from 140 rides using WhatsApp and Google Forms, providing rich, qualitative data about their experiences immediately after each trip. Structured analysis: I analyzed the data by synthesizing it into core themes, building a 'Framework of Commute' to model user decision-making, and creating detailed user journey maps to visualize the best, typical, and worst-case scenarios.",
    impact: "This study provided the first-ever detailed map of the Indian Pool commuter journey, creating a foundational understanding that influenced both product and design strategy. My actionable recommendations, born directly from the insights, were integrated into the product roadmap:\n- Solving for Reliability: Proposed new trip models like \"Last In, First Out\" and a \"Priority Drop\" feature.\n- Innovating on Affordability: Ideated solutions like a \"Commute Subscription\" and \"Express Pool\".\n- Designing for Trust on Uber Lite: Findings on information hierarchy (ETD as primary) provided a clear mandate for the Lite interface.\n- Improving Comfort: Recommended prioritizing matching high-frequency commuters with top-rated drivers/cars.",
    year: "2018",
    client: "Uber",
    detailedMethodology: [
      "Longitudinal Diary Study (10 days)",
      "Rigorous Recruitment: Screening from 6,600+ users to select 20 high-frequency Pool commuters across 9 major Indian cities.",
      "Contextual Data Collection: Participants logged details from 140 rides using WhatsApp and Google Forms immediately after each trip.",
      "Structured Analysis: Synthesizing data into core themes, building a 'Framework of Commute', creating detailed user journey maps (best, typical, worst-case scenarios)."
    ],
    keyLearnings: [
      "Insight 1: The Affordability Paradox—Cheap, but only when you don't need it. (While affordability is the primary reason users choose Pool, this benefit vanishes during peak-hour surge pricing. More than half the time, users found their rides weren't truly affordable, pushing them to check competitor apps.)",
      "Insight 2: The Reliability Gamble—A trade-off between cost and certainty. (Time is non-negotiable for commuters, yet they perceive Pool as unreliable for any time-sensitive journey due to unpredictable ETDs and inefficient routing for co-rider pickups.)",
      "Insight 3: The Mandate for a Map-less UI—Hierarchy is everything. (By analyzing what information users sought during their trips, a clear information hierarchy essential for designing the map-less Uber Lite was established. The Estimated Time of Drop-off (ETD) was the single most vital piece of information, followed by drop-off order and co-rider pickup status.)"
    ]
  },
  {
    id: "project-flipkart-credit-card",
    title: "Decoding the Indian Credit Landscape: Foundational Research for a New Co-Branded Credit Card",
    shortDescription: "Led foundational research to define strategy for a Flipkart-Axis Bank co-branded credit card, uncovering key user insights about credit adoption in India.",
    imageUrl: `https://github.com/cmehul96/Portfolio/blob/main/Group%2035558.png?raw=true`, // Wider image
    tags: ["Focus Groups", "Usability Testing", "Fintech", "E-commerce", "Credit Cards", "Foundational Research", "Qualitative Research", "Flipkart", "Axis Bank", "India"],
    problem: "The core challenge was twofold:<br />1. For New-to-Credit (NTC) Users: Understand the deep-seated apprehensions and deterrents that prevent them from adopting a credit card.<br />2. For Existing-to-Credit (ETC) Users: Identify the specific value propositions that would motivate them to adopt a new card in a market saturated with options.",
    solution: "A multi-faceted qualitative study was designed and executed, including 8 in-depth focus group discussions with 42 participants across Bangalore and Jaipur (segmented by NTC/ETC, age, gender), and usability testing of the existing store page.",
    impact: "Research findings directly shaped the product and marketing strategy, leading to a strategic pyramid focusing on: \n1. Education: Demystifying credit for NTC users. \n2. Redefining Value: Redesigning the store page for clarity on benefits (e.g., savings calculator). \n3. Targeted Acquisition: 'Card-on-card' strategy for ETC users and hyper-relevant offers for NTC women. \n4. Enhancing Retention: Improving in-app card management.",
    year: "2019-2020",
    client: "Flipkart & Axis Bank",
    detailedMethodology: [
      "Focus Group Discussions: Conducted 8 in-depth focus group sessions with 42 participants in Bangalore and Jaipur, capturing metro and Tier-2 city perspectives. Groups were segmented by age, gender, and credit experience (NTC vs. ETC).",
      "Usability Testing: Tested the current store page for the card within sessions to identify comprehension gaps and usability issues."
    ],
    keyLearnings: [
      "NTC users perceive credit as a source of anxiety due to misconceptions and fear of debt.",
      "Experienced credit users are pragmatic and usually receive their first card as an offer, not through active application.",
      "The concept of 'co-branded card' is poorly understood and often met with skepticism about restricted benefits."
    ]
  },
  {
    id: "project-foresite-command-center",
    title: "Foresite – The Calm Command Center for User Research",
    shortDescription: "Plan, run, and synthesize foundational research in minutes. Leading the creation of a research SaaS platform with pilots at Groww, Myntra, and HubSpot.",
    imageUrl: `https://picsum.photos/seed/foresite/1000/500`,
    tags: ["SaaS", "AI", "Product Research", "Foundational Research", "B2B", "Automation", "Synthesis"],
    problem: "User research is often fragmented, slow to synthesize, and difficult to manage across teams. Traditionally, foundational research takes weeks to plan and months to synthesize, leading to insights becoming stale before they can be acted upon.",
    solution: "A unified 'command center' that automates the research lifecycle. It streamlines planning, execution, and AI-assisted synthesis, providing a 'calm' and efficient experience for researchers. The platform integrates seamlessly into existing workflows, allowing for rapid insight generation.",
    impact: "Successfully conducted pilots with major Indian (Groww, Myntra) and US (HubSpot) companies. These pilots validated the core value proposition and provided critical feedback that shaped the product roadmap towards a more intuitive, researcher-first interface.",
    year: "2024–Present",
    client: "Foresite",
    detailedMethodology: [
      "Product Vision & Strategy",
      "User Lifecycle Mapping",
      "AI-Assisted Synthesis Workflows",
      "B2B Pilot Management",
      "MVP Development & Iteration"
    ],
    keyLearnings: [
      "Researchers prioritize 'calmness' and reduced cognitive load over complex feature sets.",
      "Automation of transcription and synthesis is a top-tier pain point that, when solved, significantly increases research velocity.",
      "Managing pilot expectations in B2B requires a balance between rapid feature rollout and platform stability."
    ]
  },
  {
    id: "project-ai-investing-report",
    title: "AI Adoption in Individual Investors: Bridging the Trust Barrier",
    shortDescription: "A massive qualitative study analyzing why mass affluent investors hesitate to delegate wealth management to AI, and how to design for trust.",
    imageUrl: `https://github.com/cmehul96/Portfolio/blob/main/ai-investing-thumb.jpeg?raw=true`, 
    tags: ["AI", "Fintech", "UX Research", "Foundational Study", "Wealth Management", "Foresite"],
    problem: (
      <>
        Individual investors are enthusiastic early adopters of AI for research, but they harbor a profound <span className="redaction-block">\"trust barrier\"</span> preventing AI from graduating to an autonomous wealth advisor.
      </>
    ),
    solution: "A deep-dive research framework proposing 4 Levels of AI Financial Autonomy, moving from 'Research Copilots' to 'Autonomous Managers,' identifying parametric control as the ultimate bridge for trust.",
    impact: "This study serves as a premiere demonstration of Foresite's synthetic reasoning and qualitative synthesis capabilities, condensing weeks of thematic analysis into actionable strategic roadmaps.",
    year: "2024",
    client: "Foresite (Powered Research)",
    detailedMethodology: [
      "In-depth qualitative interviews (IDIs) with 11 substantive participants.",
      "Participants with ₹50 Lakhs - ₹2 Crores net worth.",
      "Thematic analysis using Foresite's agentic synthesis engine.",
      "Framework development for AI Autonomy levels."
    ],
    keyLearnings: [
      "Insight 1: AI is treated as a Research Accelerator, not a Decision-Maker. Users strictly draw the line at letting AI make buy/sell decisions.",
      "Insight 2: Accuracy fears hit the wall of high financial stakes. Hallucinations are the primary deterrent for execution-layer adoption.",
      "Insight 3: The ultimate trust signal is 'Custom Agentic Control'. Trust exists only where the user feels they are guiding the AI, not vice versa."
    ]
  }
];

const DESIRED_PROJECT_IDS = [
  "project-ai-investing-report",
  "project-foresite-command-center",
  "project-indihood-saas-ux",
  "project-swiggy-hf-users",
  "project-uber-pool-diary-study",
  "project-flipkart-credit-card",
  // "project-google-search-genz" // Removed
];

// Helper function to extract the primary year for sorting
const getPrimaryYear = (yearString?: string): number => {
  if (!yearString) return 0; // Or some other default for undefined years
  const match = yearString.match(/\d{4}/); // Finds the first 4-digit number
  return match ? parseInt(match[0], 10) : 0;
};

const filteredProjects = ALL_PORTFOLIO_PROJECTS.filter(project =>
  DESIRED_PROJECT_IDS.includes(project.id)
);

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [...filteredProjects].sort((a, b) => {
  const yearA = getPrimaryYear(a.year);
  const yearB = getPrimaryYear(b.year);
  return yearB - yearA; // Sorts in descending order (most recent first)
});


// SVG Icons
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

// Replaced Icons with Heroicons
export const InfoIcon: React.FC<IconProps> = HeroInformationCircleIcon;
export const StrategyIcon: React.FC<IconProps> = HeroPresentationChartLineIcon;
export const MicroscopeIcon: React.FC<IconProps> = HeroMagnifyingGlassIcon;
export const SparklesIcon: React.FC<IconProps> = HeroSparklesIcon;
export const UsersGroupIcon: React.FC<IconProps> = HeroUserGroupIcon; // Used for "Participant Recruitment"
export const LightBulbIcon: React.FC<IconProps> = HeroLightBulbIcon; // Used for "Core Insights", "Innovating on Affordability"
export const CheckBadgeIcon: React.FC<IconProps> = HeroCheckBadgeIcon; // Used for "Research Objectives", "Solving for Reliability"
export const BeakerIcon: React.FC<IconProps> = HeroBeakerIcon; // Used for "Methodology Adopted"
export const DiscussionIcon: React.FC<IconProps> = HeroChatBubbleOvalLeftEllipsisIcon;
export const AcademicCapIcon: React.FC<IconProps> = HeroAcademicCapIcon;
export const ArrowPathIcon: React.FC<IconProps> = HeroArrowPathIcon;
export const ClockIcon: React.FC<IconProps> = HeroClockIcon;


// New Icons for Indihood PDF structure (Heroicons are generally preferred if available and suitable)
export const UserCircleIcon: React.FC<IconProps> = ({ className, style }) => ( // Could be replaced by HeroUserCircleIcon if outline is fine
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-6 h-6 ${className}`} style={style}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export const DocumentTextIcon: React.FC<IconProps> = ({ className, style }) => ( // Could be replaced by HeroDocumentTextIcon
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-6 h-6 ${className}`} style={style}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
  </svg>
);

export const ChatBubbleBottomCenterTextIcon: React.FC<IconProps> = ({ className, style }) => ( // Could be replaced by HeroChatBubbleBottomCenterTextIcon
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-6 h-6 ${className}`} style={style}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.372L8.552 18.32m.009-.01l-.01.01m5.699-9.941l-7.81 7.81a1.5 1.5 0 002.122 2.122l7.81-7.81a1.5 1.5 0 00-2.122-2.122z" />
  </svg>
);


// Use Heroicon for ImagePlaceholder component
export const PhotoIcon: React.FC<IconProps> = HeroPhotoIcon;

// Use Heroicon for PrivacyOverlay component & Redaction
export const LockClosedIcon: React.FC<IconProps> = HeroLockClosedIcon;
export const LockOpenIcon: React.FC<IconProps> = HeroLockOpenIcon;


// Use Heroicon for Dashboard like display
export const Squares2X2IconConst: React.FC<IconProps> = Squares2X2Icon;


// Theme switcher icons
export { SunIcon, MoonIcon };