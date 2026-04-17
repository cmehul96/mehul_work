import React from 'react';
import { PortfolioProject } from '../../types';
import { ProjectThemeColors } from '../../theme';
import SectionHeading from '../ui_elements/SectionHeading';
import Paragraph from '../ui_elements/Paragraph';
import DetailItemCard from '../ui_elements/DetailItemCard';
import StyledList from '../ui_elements/StyledList';
import { ForesightMascot } from '../ui/foresight-mascot';

// Import icons for data points
import { 
    CircleDollarSign, 
    TrendingUp, 
    Target, 
    Sparkles,
    Mic,
    Users,
    Zap,
    Briefcase,
    Globe
} from 'lucide-react';

// Import landing components
import { ResearchFoundationsShowcase } from '../../landing/research-foundations-showcase';
import { UsabilityTestingShowcase } from '../../landing/usability-testing-showcase';

interface ForesiteCommandCenterProjectDetailProps {
  project: PortfolioProject;
  themeColors: ProjectThemeColors;
}

const ForesiteCommandCenterProjectDetail: React.FC<ForesiteCommandCenterProjectDetailProps> = ({ project, themeColors: theme }) => {
  const hrClass = "my-12 md:my-16 opacity-50";

  const pageContextTheme = {
    ...theme,
    glassTextPrimary: theme.textColorPrimary,
    glassTextSecondary: theme.textColorSecondary,
    glassTextMuted: theme.textColorMuted,
    glassHeadingColor: theme.headingColor,
  };

  return (
    <article className="mx-auto p-6 md:p-8 lg:p-10">
      
      {/* 1. Header & Setup Context */}
      <header className="text-center mb-12 md:mb-16 pt-2">
        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-10" style={{ backgroundColor: `${theme.primary}15`, color: theme.primary }}>
             <Sparkles className="h-4 w-4" />
             Strategic Case Study
        </div>
        <div className="flex justify-center items-center gap-4 mb-5">
           <ForesightMascot 
             isVisible={true} 
             size="md" 
             brandColor={theme.primary} 
           />
           <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter" style={{color: theme.headingColor}}>
             {project.title}
           </h1>
        </div>
        
        <p className="text-xl md:text-3xl font-light tracking-tight max-w-4xl mx-auto leading-snug" style={{color: theme.textColorSecondary}}>
          A <span className="font-normal italic" style={{color: theme.headingColor}}>Context-Aware</span> AI Platform for UX & Market Research.
        </p>

        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {project.tags.map((tag, index) => (
              <span key={index} className="px-4 py-2 text-xs rounded-full font-bold uppercase tracking-wider" style={{backgroundColor: `${theme.primary}10`, color: theme.primary, border: `1px solid ${theme.primary}30`}}>
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* 2. The Problem: The Service Trap */}
      <section id="problem" className="mb-12 md:mb-16 max-w-5xl mx-auto">
        <SectionHeading theme={pageContextTheme}>The Problem: Buying Time, Not Answers</SectionHeading>
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mt-8">
            <div className="p-8 md:p-10 rounded-[2.5rem] relative" style={{ backgroundColor: theme.surfaceDim, border: `1px solid ${theme.outlineVariant}`}}>
                <ForesightMascot 
                    isVisible={true} 
                    isThinking={true}
                    size="xs" 
                    brandColor={theme.secondary || "#64748b"} 
                    className="absolute top-8 right-8 opacity-50"
                />
                <Paragraph theme={pageContextTheme} variant="primary" className="text-2xl font-light leading-relaxed italic z-10 relative">
                    "The $140B research industry is currently a slow, manual bottleneck masquerading as software."
                </Paragraph>
                <div className="mt-6 pt-6" style={{ borderTop: `1px solid ${theme.outlineVariant}`}}>
                    <Paragraph theme={pageContextTheme} variant="secondary" className="text-lg">
                        Traditional qualitative synthesis blocks product velocity. Generative insights take weeks, preventing agile iteration when it matters most.
                    </Paragraph>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {[
                    { label: "Iterative Qual Study Cost", value: "$25k - $65k", icon: CircleDollarSign },
                    { label: "Logistical Overhead", value: "80% Time", icon: TrendingUp },
                    { label: "Insights Latency", value: "8-12 Weeks", icon: Target },
                ].map((item, i) => (
                    <div key={i} className="flex items-center gap-6 p-6 rounded-[1.5rem] transition-colors" style={{ backgroundColor: theme.surfaceContainer, border: `1px solid ${theme.outlineVariant}` }}>
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${theme.primary}15`, color: theme.primary }}>
                            <item.icon className="h-6 w-6" />
                        </div>
                        <div>
                            <div className="text-3xl font-bold tracking-tight mb-1" style={{ color: theme.headingColor }}>{item.value}</div>
                            <div className="text-xs font-bold uppercase tracking-widest opacity-60" style={{ color: theme.textColorSecondary }}>{item.label}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      <hr className={hrClass} style={{borderColor: theme.outlineVariant}} />

      {/* 3. Market Evolution */}
      <section id="market-evolution" className="mb-12 md:mb-16 max-w-5xl mx-auto text-center">
         <div className="mb-10">
            <div className="text-[10px] font-black uppercase tracking-[0.3em] mb-3" style={{color: theme.primary}}>Market Evolution</div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight" style={{color: theme.headingColor}}>The Shift to Agentic Systems</h2>
            <Paragraph theme={pageContextTheme} variant="secondary" className="max-w-2xl mx-auto mt-4 text-lg">
                Foresite was born from understanding the fundamental shift in UX tooling, graduating from raw panel hosting to autonomous strategic reasoning.
            </Paragraph>
         </div>

         <div className="grid md:grid-cols-3 gap-6 items-stretch text-left">
            {[
                { gen: "Gen 1", title: "Legacy Tools", desc: "Assisted Research. Tools designed to manually improve qualitative productivity. (e.g. UserTesting, Dovetail)", active: false },
                { gen: "Gen 2", title: "AI Moderators", desc: "Scaled Moderation. Single-session generative conversational wrappers lacking context.", active: false },
                { gen: "Gen 3", title: "Agentic Systems", desc: "Autonomous execution mapping deep organizational context to scalable testing loops (Foresite).", active: true },
            ].map((item, i) => (
                <div key={i} className={`p-8 rounded-[2rem] flex flex-col relative overflow-hidden`} style={{ 
                    backgroundColor: item.active ? `${theme.primary}08` : theme.surfaceContainer,
                    border: item.active ? `1px solid ${theme.primary}40` : `1px solid ${theme.outlineVariant}`,
                    transform: item.active ? 'scale(1.02)' : 'scale(1)'
                 }}>
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] mb-4" style={{color: item.active ? theme.primary : theme.textColorMuted}}>{item.gen}</div>
                    <h3 className="text-2xl font-bold mb-3" style={{color: theme.headingColor}}>{item.title}</h3>
                    <p className="text-md leading-relaxed flex-1 font-light" style={{color: theme.textColorSecondary}}>{item.desc}</p>
                </div>
            ))}
         </div>
      </section>

      <hr className={hrClass} style={{borderColor: theme.outlineVariant}} />

      {/* 4. Product Showcase: Foundational vs Usability Architecture */}
      <section id="architecture" className="mb-12 md:mb-16">
        <div className="max-w-4xl mx-auto mb-10 text-center">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4" style={{color: theme.headingColor}}>A Unified Research Architecture</h2>
            <Paragraph theme={pageContextTheme} variant="secondary" className="text-lg max-w-2xl mx-auto">
                Foresite provides dual engines addressing both open-ended "Why" (Foundational Discovery) and evaluative "How" (Usability Testing).
            </Paragraph>
        </div>

        {/* Foundational */}
        <div className="mb-12 overflow-hidden rounded-[2.5rem] relative" style={{ border: `1px solid ${theme.outlineVariant}`, backgroundColor: theme.surfaceDim }}>
            <div className="p-8 md:p-12 pb-2">
                <SectionHeading theme={pageContextTheme} className="!mb-4">1. Foundational Context Engine</SectionHeading>
                <div className="flex flex-wrap gap-2 mb-6 relative z-10 w-full">
                    {["Plan Synthesis", "Parallel Discovery", "Strategic Reports"].map((tag, i) => (
                        <div key={i} className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide" style={{ backgroundColor: `${theme.primary}10`, color: theme.primary, border: `1px solid ${theme.primary}20` }}>
                            {tag}
                        </div>
                    ))}
                </div>
                <Paragraph theme={pageContextTheme} variant="primary" className="text-lg">
                    Automatically synthesizes fragmented discovery notes into coherent insight matrices, utilizing an autonomous agent core that clusters behavior maps organically.
                </Paragraph>
            </div>
            <div className="mt-4 scale-[0.98] transform origin-top w-full">
                <ResearchFoundationsShowcase />
            </div>
        </div>

        {/* Usability */}
        <div className="mb-8 overflow-hidden rounded-[2.5rem] relative" style={{ border: `1px solid ${theme.outlineVariant}`, backgroundColor: theme.surfaceDim }}>
            <div className="p-8 md:p-12 pb-2">
                <SectionHeading theme={pageContextTheme} className="!mb-4">2. Agentic Usability Evaluator</SectionHeading>
                <div className="flex flex-wrap gap-2 mb-6 relative z-10 w-full">
                    {["Agentic Setup", "Adaptive Probing", "Cognitive Analysis"].map((tag, i) => (
                        <div key={i} className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide" style={{ backgroundColor: `${theme.secondary}15`, color: theme.secondary || theme.primary, border: `1px solid ${theme.secondary}30` }}>
                            {tag}
                        </div>
                    ))}
                </div>
                <Paragraph theme={pageContextTheme} variant="primary" className="text-lg">
                    Replaces manual observation with context-aware synthetic modeling, actively probing users organically about flow friction inside mobile/web frames.
                </Paragraph>
            </div>
            <div className="mt-4 scale-[0.98] transform origin-top w-full">
                 <UsabilityTestingShowcase />
            </div>
        </div>
      </section>
      
      <hr className={hrClass} style={{borderColor: theme.outlineVariant}} />

      {/* 5. Business Economics */}
      <section id="economics" className="mb-12 md:mb-16 max-w-5xl mx-auto">
        <SectionHeading theme={pageContextTheme}>SaaS + Compute Economies</SectionHeading>
        <Paragraph theme={pageContextTheme} variant="primary" className="text-lg mb-8">
            Foresite marries high-margin recurring access revenue with scalable consumption-based usage logic to fit enterprise demands across all scales.
        </Paragraph>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <DetailItemCard 
                icon={<Briefcase />}
                title="Seat Infrastructure"
                description="Designed to scale research literacy across the entire organization."
                metrics={[{ label: "Subscription Start", value: "$10 / seat" }]}
                theme={theme}
            />
            <DetailItemCard 
                icon={<Mic />}
                title="Voice Interviews (Performance)"
                description="High-fidelity qualitative dialogue simulated organically."
                metrics={[{ label: "Compute Rate", value: "$0.50 / min" }]}
                theme={theme}
            />
            <DetailItemCard 
                icon={<Globe />}
                title="Global Usability Scale"
                description="Per session usability flows measured actively on screen."
                metrics={[{ label: "Compute Rate", value: "$1.00 / min" }]}
                theme={theme}
            />
        </div>
      </section>

      <hr className={hrClass} style={{borderColor: theme.outlineVariant}} />

      {/* 6. Strategic Roadmap Conclusion */}
      <section id="roadmap" className="mb-12 md:mb-20 max-w-5xl mx-auto">
        <div className="text-center mb-10">
             <SectionHeading theme={pageContextTheme}>Phases of Intelligence (Roadmap)</SectionHeading>
             <Paragraph theme={pageContextTheme} variant="secondary" className="text-lg max-w-2xl mx-auto">
                 Foresite is mapped to transition the industry from one-off interviews to continuous, always-on population-scale simulation.
             </Paragraph>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
             <DetailItemCard 
                  icon={<Mic />}
                  title="Phase 1: Agentic Interviews"
                  description="Foundational and Usability research deployed over voice and screen-aware testing networks."
                  metrics={[{ label: "Status", value: "Active" }]}
                  theme={{...theme, primary: theme.secondary || theme.primary}}
             />
             <DetailItemCard 
                  icon={<Users />}
                  title="Phase 2: Synthetic Panels"
                  description="Simulating population response at scale via high-fidelity digital twins and models."
                  metrics={[{ label: "Status", value: "In Development" }]}
                  theme={theme}
             />
             <DetailItemCard 
                  icon={<Zap />}
                  title="Phase 3: Always-On Engine"
                  description="Continuous autonomous research loops integrated directly into product endpoints."
                  metrics={[{ label: "Status", value: "Future Horizon" }]}
                  theme={theme}
             />
        </div>
        
        <div className="mt-16 p-8 rounded-[2rem] flex flex-col sm:flex-row items-center justify-between gap-8" style={{backgroundColor: `${theme.primary}05`, border: `1px solid ${theme.primary}20`}}>
             <div className="flex-1 text-left">
               <h3 className="text-2xl font-bold mb-2 flex items-center gap-3" style={{color: theme.headingColor}}>
                 The Operating System for Institutional Context
               </h3>
               <p className="text-lg font-light" style={{color: theme.textColorSecondary}}>Deploying autonomous research infrastructure changes how products hit the market.</p>
             </div>
             <ForesightMascot isVisible={true} isSpeaking={true} size="md" brandColor={theme.primary} />
        </div>
      </section>

      <div className="mt-16 text-center">
        <Paragraph theme={pageContextTheme} variant="primary" className="text-md uppercase tracking-[0.3em] font-black opacity-30">✨ End of Project ✨</Paragraph>
      </div>
    </article>
  );
};

export default ForesiteCommandCenterProjectDetail;
