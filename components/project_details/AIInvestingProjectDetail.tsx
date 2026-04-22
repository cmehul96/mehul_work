import React from 'react';
import { PortfolioProject } from '../../types';
import { ProjectThemeColors } from '../../theme';
import SectionHeading from '../ui_elements/SectionHeading';
import Paragraph from '../ui_elements/Paragraph';
import DetailItemCard from '../ui_elements/DetailItemCard';
import { CopilotQueryInfographic } from '../infographics/CopilotQueryInfographic';
import { StrategistHallucinationInfographic } from '../infographics/StrategistHallucinationInfographic';
import { SocialProofInfographic } from '../infographics/SocialProofInfographic';
import { ForesightMascot } from '../ui/foresight-mascot';
import { 
    Search, ShieldCheck, Zap, Shield, AlertTriangle, Sparkles, ChevronDown, ChevronUp, Clock, Target, IndianRupee, Cpu, Users
} from 'lucide-react';
import { cn } from '../../lib/utils';

// --- Local Helper Components ---

function QuoteBlock({ quote, author, role, theme }: { quote: React.ReactNode, author: React.ReactNode, role: React.ReactNode, theme: ProjectThemeColors }) {
    return (
        <blockquote className="my-8 pl-6 md:pl-8 py-4 border-4 border-black relative bg-white" style={{ boxShadow: '4px 4px 0px 0px rgba(0,0,0,1)' }}>
            <div className="absolute -left-4 -top-6 text-7xl font-black leading-none opacity-10" style={{ color: 'black' }}>"</div>
            <p className="text-base md:text-lg italic font-bold leading-relaxed mb-4" style={{ color: 'black' }}>"{quote}"</p>
            <footer className="text-sm font-black tracking-wide uppercase flex items-center gap-2">
                <span className="w-4 h-[2px]" style={{ backgroundColor: theme.primary }}></span>
                <span style={{ color: theme.primary }}>{author}</span> 
                <span className="opacity-40" style={{ color: 'black' }}>•</span>
                <span className="font-black" style={{ color: 'black' }}>{role}</span>
            </footer>
        </blockquote>
    );
}

function ExpandableQuotes({ topQuotes, hiddenQuotes, theme }: { topQuotes: React.ReactNode, hiddenQuotes?: React.ReactNode, theme: ProjectThemeColors }) {
    const [expanded, setExpanded] = React.useState(false);
    
    return (
        <div className="w-full">
            {topQuotes}
            {hiddenQuotes && (
                <>
                    <div className={cn("overflow-hidden transition-all duration-700 ease-in-out", expanded ? "max-h-[3000px] opacity-100" : "max-h-0 opacity-0 pointer-events-none")}>
                        {hiddenQuotes}
                    </div>
                    <button 
                        onClick={() => setExpanded(!expanded)}
                        className="w-full py-4 mt-4 text-[10px] font-black uppercase tracking-widest border-4 border-black transition-all flex items-center justify-center gap-2 bg-white"
                        style={{ color: 'black', boxShadow: '4px 4px 0px 0px rgba(0,0,0,1)' }}
                    >
                        {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        {expanded ? "Show Less" : "See More Quotes"}
                    </button>
                </>
            )}
        </div>
    );
}

function InsightSection({ label, title, children, theme }: { label: string, title: string, children: React.ReactNode, theme: ProjectThemeColors }) {
    return (
        <div className="mb-24 p-8 md:p-12 border-4 border-black bg-white" style={{ boxShadow: '8px 8px 0px 0px rgba(0,0,0,1)' }}>
            <div className="flex flex-col mb-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 border-2 border-black text-[10px] font-black uppercase tracking-widest mb-6 w-fit text-white" style={{ backgroundColor: theme.primary, boxShadow: '4px 4px 0px 0px rgba(0,0,0,1)' }}>
                    {label}
                </div>
                <h3 className="text-3xl md:text-5xl font-black tracking-tighter leading-tight" style={{ color: 'black' }}>{title}</h3>
            </div>
            <div className="text-lg md:text-xl leading-relaxed space-y-8 font-medium" style={{ color: 'black' }}>
                {children}
            </div>
        </div>
    );
}

function TrustBarrierInfographic({ theme }: { theme: ProjectThemeColors }) {
    return (
        <div className={cn("w-full my-24 md:my-32 relative overflow-hidden border-black p-8 md:p-16 bg-[#F8F9FA] border-4")} style={{ boxShadow: theme.pixelShadowMd }}>
            
            <div className="w-full max-w-5xl mx-auto flex flex-col items-center justify-center perspective-[2000px] py-10">

                {/* ROW 1: L4 (Top plate) */}
                <div className="grid grid-cols-[1fr_96px_1fr] md:grid-cols-[1fr_224px_1fr] w-full items-center relative z-50">
                    <div className="w-full flex justify-end pr-6 md:pr-20 text-right opacity-60 hover:opacity-100 transition-opacity min-w-0">
                        <div className="relative w-full max-w-[140px] md:max-w-none ml-auto">
                            <span className="text-[7.5px] md:text-xs font-black uppercase tracking-widest mb-1 block truncate md:whitespace-normal" style={{ color: 'black' }}>L4: The Manager</span>
                            <h4 className="font-black text-[11px] md:text-2xl line-through decoration-4 mb-0" style={{ color: 'black' }}>Black-box Autonomy</h4>
                            <p className="text-[10px] md:text-sm leading-relaxed ml-auto hidden md:block mt-3 font-bold" style={{ color: 'black' }}>Universally rejected due to uncontrollable privacy fears.</p>
                        </div>
                    </div>
                    
                    <div className="w-24 h-24 md:w-56 md:h-56 relative z-50 flex justify-center items-center shrink-0">
                        <div 
                            className="w-full h-full border-4 border-black flex items-center justify-center relative bg-slate-300"
                            style={{ 
                                transform: "rotateX(60deg) rotateZ(-45deg)",
                                boxShadow: '8px 8px 0px 0px rgba(0,0,0,1)'
                            }}
                        >
                            <span className="text-2xl md:text-5xl font-black rotate-[45deg] -skew-x-[15deg] opacity-30" style={{ color: 'black' }}>L4</span>
                        </div>
                    </div>
                    <div className="w-full min-w-0"></div>
                </div>

                {/* ROW 2: L3 */}
                <div className="grid grid-cols-[1fr_96px_1fr] md:grid-cols-[1fr_224px_1fr] w-full items-center relative z-40 -mt-[45px] md:-mt-[110px]">
                    <div className="w-full min-w-0"></div>
                    <div className="w-24 h-24 md:w-56 md:h-56 relative z-40 flex justify-center items-center shrink-0">
                        <div 
                            className="w-full h-full border-4 border-black flex items-center justify-center relative"
                            style={{ 
                                backgroundColor: theme.primary,
                                transform: "rotateX(60deg) rotateZ(-45deg)",
                                boxShadow: '8px 8px 0px 0px rgba(0,0,0,1)'
                            }}
                        >
                            <span className="text-2xl md:text-5xl font-black rotate-[45deg] -skew-x-[15deg] text-white">L3</span>
                        </div>
                    </div>
                    <div className="w-full flex justify-start pl-6 md:pl-20 text-left min-w-0">
                        <div className="relative w-full max-w-[140px] md:max-w-none mr-auto">
                            <span className="text-[7.5px] md:text-xs font-black uppercase tracking-widest mb-1 block truncate md:whitespace-normal" style={{ color: theme.primary }}>L3: The Rule-Based Assistant</span>
                            <h4 className="font-black text-[11px] md:text-2xl mb-0" style={{ color: 'black' }}>Custom Guardrails</h4>
                            <p className="text-[10px] md:text-sm leading-relaxed mr-auto hidden md:block mt-3 font-bold" style={{ color: 'black' }}>Deterministic programmatic actions. The safest desired state.</p>
                        </div>
                    </div>
                </div>

                {/* ROW 3: Barrier */}
                <div className="grid grid-cols-[1fr_96px_1fr] md:grid-cols-[1fr_224px_1fr] w-full items-center relative z-30 -mt-[45px] md:-mt-[110px]">
                    <div className="w-full flex justify-end pr-6 md:pr-20 text-right min-w-0">
                        <div className="relative w-full max-w-[140px] md:max-w-none ml-auto flex flex-col items-end">
                            <span className="text-[7.5px] md:text-[10px] font-black text-white bg-black border-4 border-black px-4 py-2 flex items-center gap-2 whitespace-nowrap shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                <AlertTriangle className="w-2.5 h-2.5 md:w-4 md:h-4 text-yellow-400"/>
                                <span>THE TRUST BARRIER</span>
                            </span>
                        </div>
                    </div>
                    <div className="w-24 h-24 md:w-56 md:h-56 relative z-30 flex justify-center items-center shrink-0">
                        <div 
                            className="w-full h-full border-4 border-dashed border-black animate-pulse relative"
                            style={{ transform: "rotateX(60deg) rotateZ(-45deg)" }}
                        ></div>
                    </div>
                    <div className="w-full min-w-0"></div>
                </div>

                {/* ROW 4: L2 */}
                <div className="grid grid-cols-[1fr_96px_1fr] md:grid-cols-[1fr_224px_1fr] w-full items-center relative z-20 -mt-[45px] md:-mt-[110px]">
                    <div className="w-full min-w-0"></div>
                    <div className="w-24 h-24 md:w-56 md:h-56 relative z-20 flex justify-center items-center shrink-0">
                        <div 
                            className="w-full h-full border-4 border-black flex items-center justify-center relative"
                            style={{ 
                                backgroundColor: theme.secondary,
                                transform: "rotateX(60deg) rotateZ(-45deg)",
                                boxShadow: '8px 8px 0px 0px rgba(0,0,0,1)'
                            }}
                        >
                            <span className="text-2xl md:text-5xl font-black rotate-[45deg] -skew-x-[15deg] text-white">L2</span>
                        </div>
                    </div>
                    <div className="w-full flex justify-start pl-6 md:pl-20 text-left min-w-0">
                        <div className="relative w-full max-w-[140px] md:max-w-none mr-auto">
                            <span className="text-[7.5px] md:text-xs font-black uppercase tracking-widest mb-1 block truncate md:whitespace-normal" style={{ color: 'black' }}>L2: The Strategist</span>
                            <h4 className="font-black text-[11px] md:text-2xl mb-0" style={{ color: 'black' }}>Strategy Verification</h4>
                            <p className="text-[10px] md:text-sm leading-relaxed mr-auto hidden md:block mt-3 font-bold" style={{ color: 'black' }}>Market evaluations trigger extreme "Accuracy Fears".</p>
                        </div>
                    </div>
                </div>

                {/* ROW 5: L1 */}
                <div className="grid grid-cols-[1fr_96px_1fr] md:grid-cols-[1fr_224px_1fr] w-full items-center relative z-10 -mt-[45px] md:-mt-[110px]">
                    <div className="w-full flex justify-end pr-6 md:pr-20 text-right min-w-0">
                        <div className="relative w-full max-w-[140px] md:max-w-none ml-auto">
                            <span className="text-[7.5px] md:text-xs font-black uppercase tracking-widest mb-1 block truncate md:whitespace-normal" style={{ color: 'black' }}>L1: The Copilot</span>
                            <h4 className="font-black text-[11px] md:text-2xl mb-0" style={{ color: 'black' }}>Research & Synthesis</h4>
                            <p className="text-[10px] md:text-sm leading-relaxed ml-auto hidden md:block mt-3 font-bold" style={{ color: 'black' }}>Aggressive usage for knowledge retrieval. Zero decision autonomy.</p>
                        </div>
                    </div>
                    <div className="w-24 h-24 md:w-56 md:h-56 relative z-10 flex justify-center items-center shrink-0">
                        <div 
                            className="w-full h-full border-4 border-black flex items-center justify-center relative bg-white"
                            style={{ 
                                transform: "rotateX(60deg) rotateZ(-45deg)",
                                boxShadow: '8px 8px 0px 0px rgba(0,0,0,1)'
                            }}
                        >
                            <span className="text-2xl md:text-5xl font-black rotate-[45deg] -skew-x-[15deg]" style={{ color: 'black' }}>L1</span>
                        </div>
                    </div>
                    <div className="w-full min-w-0"></div>
                </div>
            </div>
        </div>
    );
}

// --- Main Project Detail ---

interface AIInvestingProjectDetailProps {
  project: PortfolioProject;
  themeColors: ProjectThemeColors;
}

const AIInvestingProjectDetail: React.FC<AIInvestingProjectDetailProps> = ({ project, themeColors: theme }) => {
  const hrClass = "my-12 md:my-16 opacity-30";

  const pageContextTheme = {
    ...theme,
    glassTextPrimary: theme.textColorPrimary,
    glassTextSecondary: theme.textColorSecondary,
    glassTextMuted: theme.textColorMuted,
    glassHeadingColor: theme.headingColor,
  };

  return (
    <article className="mx-auto p-6 md:p-8 lg:p-10 transition-all duration-500">
      
      {/* Header */}
      <header className="text-center mb-24 md:mb-32 pt-8">
        <div className="inline-flex items-center gap-2 px-6 py-3 border-4 border-black text-[10px] font-black uppercase tracking-widest mb-10 text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" style={{ backgroundColor: theme.secondary }}>
             <Sparkles className="h-3 w-3" />
             Case Study Powered by Foresite
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter mb-10 leading-[0.85]" style={{ color: 'black' }}>
            AI & THE INVESTED <br/> <span style={{ color: theme.primary }}>TRUST BARRIER</span>
        </h1>
        
        <Paragraph theme={pageContextTheme} variant="secondary" className="text-xl md:text-3xl font-black tracking-tight max-w-4xl mx-auto leading-tight">
            Analyzing why mass affluent investors hesitate to let AI manage their wealth.
        </Paragraph>

        <div className="flex flex-wrap justify-center gap-4 mt-16">
            {project.tags.map((tag, i) => (
                <span key={i} className="px-6 py-3 text-[10px] border-4 border-black font-black uppercase tracking-widest bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    {tag}
                </span>
            ))}
        </div>
      </header>

      {/* Powered by Foresite Banner */}
      <section className={cn("mb-24 p-10 md:p-16 border-black relative overflow-hidden flex flex-col md:flex-row items-center gap-12 bg-white shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] border-4")}>
          <div className="flex-shrink-0 relative">
             <ForesightMascot isVisible={true} isSpeaking={true} size="md" brandColor={theme.primary} className="relative z-10" />
          </div>
          <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tighter uppercase" style={{ color: 'black' }}>Synthetic Research Engine</h2>
              <Paragraph theme={pageContextTheme} variant="secondary" className="text-lg font-bold leading-relaxed">
                  This entire foundational study—from participant clustering to the thematic extraction of the "Trust Barrier"—was conducted and synthesized entirely using **Foresite**. It showcases hours of qualitative IDIs condensed into actionable strategy in minutes.
              </Paragraph>
          </div>
      </section>

      {/* Executive Summary */}
      <section id="summary" className="mb-20 max-w-5xl mx-auto">
        <SectionHeading theme={pageContextTheme}>Executive Summary</SectionHeading>
        <div className="grid lg:grid-cols-2 gap-12 mt-10">
            <Paragraph theme={pageContextTheme} variant="primary" className="text-2xl font-serif italic leading-relaxed">
                "We propose shifting product design away from black-box autonomy toward transparent tools that give users clear control."
            </Paragraph>
            <Paragraph theme={pageContextTheme} variant="secondary" className="text-lg leading-relaxed">
                While individual investors are enthusiastic early adopters of AI for knowledge gathering, they harbor a profound trust barrier preventing AI from graduating to an autonomous wealth advisor. This research uncovers the architectual shift needed for the next generation of Fintech.
            </Paragraph>
        </div>
      </section>

      <hr className={hrClass} style={{ borderColor: theme.outlineVariant }} />

      {/* The Framework */}
      <section id="framework" className="mb-20 max-w-5xl mx-auto">
          <div className="text-center mb-10">
              <SectionHeading theme={pageContextTheme} className="!mb-4">The 4 Levels of AI Financial Autonomy</SectionHeading>
              <Paragraph theme={pageContextTheme} variant="secondary" className="text-lg">Mapping user behavior against stages of agentic independence.</Paragraph>
          </div>
          
          <TrustBarrierInfographic theme={theme} />
      </section>

      <hr className={hrClass} style={{ borderColor: theme.outlineVariant }} />

      {/* Level 1 & 2 */}
      <section id="insights-all" className="mb-20 max-w-5xl mx-auto">
          <InsightSection label="Level 1: The Copilot" title="AI is treated as a Research Accelerator, not a Decision-Maker." theme={theme}>
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className="w-full flex justify-center lg:justify-start">
                      <CopilotQueryInfographic theme={theme} />
                  </div>
                  <div className="w-full">
                      <p className="mb-6 leading-relaxed">Users heavily leverage LLMs to parse complex documents and news, but strictly draw the line at letting AI make buy/sell decisions due to the 'human element' missing in fundamental analysis.</p>
                      
                      <ExpandableQuotes 
                          theme={theme}
                          topQuotes={
                              <>
                                  <QuoteBlock quote="I don't use AI for investing, but I do use AI for research, and it's mostly claude." author="Bharat" role="Software Eng, 31" theme={theme} />
                                  <QuoteBlock quote="I don't use AI for decision making. I use AI only to learn about investment or investing concepts... if I don't know a term, for example if I don't know what PE means." author="Chirag" role="Product Manager, 30" theme={theme} />
                              </>
                          }
                          hiddenQuotes={
                              <>
                                  <QuoteBlock quote="AI helps majorly in shortlisting the stocks not in buying or selling... I put the same prompt in the different LLMs... and make a comparative analysis." author="Rohan" role="Product Manager, 27" theme={theme} />
                                  <QuoteBlock quote="I basically use perplexity finance and basically help me understand the movement of the stock... It points me towards the right direction." author="Ishaan" role="Consultant, 29" theme={theme} />
                                  <QuoteBlock quote="I use NotebookLM to just read up on the annual report... I am still skeptical to take decisions based on AI's recommendations just directly." author="Manish" role="Consultant, 26" theme={theme} />
                                  <QuoteBlock quote="I created an Excel sheet of the current portfolio investment that I have in equity and I gave it to AI... I defined set parameters like P-E ratio or the industry... It went row by row, searching about all the stocks that I had and gave me a clear insight." author="Jaya" role="Businessman, 30" theme={theme} />
                              </>
                          }
                      />
                  </div>
              </div>
          </InsightSection>

          <InsightSection label="Level 2: The Strategist" title="Accuracy Fears hit the wall of high financial stakes." theme={theme}>
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                  <div className="w-full flex justify-center lg:justify-start lg:order-2">
                      <StrategistHallucinationInfographic theme={theme} />
                  </div>
                  <div className="w-full lg:order-1">
                      <p className="mb-6 leading-relaxed">Fearing AI hallucinations and high financial stakes, users don't trust AI for executing trades. For actual decisions, they rely on primary research and objective metrics on trusted platforms.</p>
              
              <ExpandableQuotes 
                  theme={theme}
                  topQuotes={
                      <>
                          <QuoteBlock quote="AI can hallucinate. So agents can hallucinate... usually is good to do is have contrasting agents debate out certain things and keep them grounded. I usually don't trust LLMs recommending stocks as such." author="Aarav" role="Product Manager, 26" theme={theme} />
                          <QuoteBlock quote="I don't think AIs are smart enough to process complex data points yet. They can be blindsided... I need fundamental research backed by data, and not just made up hallucinated data—actual real data." author="Hari" role="Software Dev, 29" theme={theme} />
                      </>
                  }
                  hiddenQuotes={
                      <>
                          <QuoteBlock quote="I was pretty skeptical about what the result was at the starting because it hallucinated a lot... I scolded it again and again that you have to pick the data from this website." author="Jaya" role="Businessman, 30" theme={theme} />
                          <QuoteBlock quote="Right now the way AI works is that it aggregates all of the information that's there on the internet... but it doesn't mean that the suggestion is correct, so there's no strong reason for me to trust AI-suggested stocks or funds." author="Chirag" role="Product Manager, 30" theme={theme} />
                          <QuoteBlock quote="I need clear objective criteria as to why I should invest in this. It should be objective metrics. Second, I need a success ratio because it's an AI which is providing me that strategy." author="Manish" role="Consultant, 26" theme={theme} />
                      </>
                  }
              />

          <div className="pt-16 mt-16 border-t-8 border-black">
              <div className="p-10 md:p-16 border-4 border-black bg-[#F8F9FA]" style={{ boxShadow: '12px 12px 0px 0px rgba(0,0,0,1)' }}>
                  <div className="inline-flex items-center gap-2 font-black uppercase tracking-widest mb-6 text-[10px] px-4 py-2 bg-black text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                      <Users className="w-3 h-3" /> VERIFICATION NET
                      </div>
                  <div className="grid lg:grid-cols-2 gap-12 items-start">
                      <div className="lg:order-2 border-4 border-black p-4 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                              <SocialProofInfographic theme={theme} />
                          </div>
                          <div className="lg:order-1">
                          <h4 className="font-black text-3xl mb-8 tracking-tighter uppercase" style={{ color: 'black' }}>Personal Social Proof</h4>
                          <Paragraph theme={pageContextTheme} variant="secondary" className="text-xl leading-snug mb-8 font-bold">
                                  When AI outputs falter, users fall back on their networks and influencers. Investing remains a deeply social validation exercise that LLMs cannot yet replace.
                              </Paragraph>
                              
                              <ExpandableQuotes 
                                  theme={theme}
                                  topQuotes={
                                      <>
                                          <QuoteBlock quote="I think I mostly trusted my friends." author="Eshan" role="Software Eng, 26" theme={theme} />
                                          <QuoteBlock quote="So, pretty much follow YouTube influencers such as Ankur Warikoo or Akshat Srivastava... try to research a bit about it and then only take a decision." author="Gaurav" role="Program Manager, 30" theme={theme} />
                                      </>
                                  }
                                  hiddenQuotes={
                                      <>
                                          <QuoteBlock quote="It's usually led by the opinions of the people... if I know a person who is well versed and has a good track record with respect to the recommendations of the stock I usually buy it." author="Karan" role="Managing Consultant, 26" theme={theme} />
                                          <QuoteBlock quote="I try to have a contra-approach to the popular approach. So that way, I know where the common people are... And if I am aligned, I'll agree. If I am not, I'll take a contrarian stance." author="Hari" role="Software Dev, 29" theme={theme} />
                                      </>
                                  }
                              />
                          </div>
                      </div>
                  </div>
              </div>
                  </div>
              </div>
          </InsightSection>

          <InsightSection label="Level 3: The Rule-Based Assistant" title="The ultimate trust signal is 'Custom Agentic Control'." theme={theme}>
                <p>Satisfaction peaks when users control the parameters, effectively stripping AI of autonomous strategy and using it as a deterministic engine.</p>
                <QuoteBlock 
                    quote="I've actually built my own trading agent... the confidence comes from the place that I am guiding the AI rather than the AI is guiding me." 
                    author="Aarav" role="Product Manager, 26" theme={theme}
                />
          </InsightSection>

          <InsightSection label="Level 4: The Autonomous Manager" title="The Privacy Wall prevents full 'Hands-Off' automation." theme={theme}>
                <p>Unmonitored autonomy is unanimously rejected. Sharing transaction history with corporate models triggers severe 'Accuracy Fears' and privacy pushback.</p>
                <QuoteBlock 
                    quote="I would like encryption key... I would not want claude or any other LLM to have my data or my investment details." 
                    author="Rohan" role="Product Manager, 27" theme={theme}
                />
          </InsightSection>
      </section>

      <hr className={hrClass} style={{ borderColor: theme.outlineVariant }} />

      {/* Strategic Recommendations */}
      <section id="strategy" className="mb-20 max-w-5xl mx-auto">
          <SectionHeading theme={pageContextTheme}>Strategic Recommendations</SectionHeading>
          <div className="grid md:grid-cols-2 gap-6 mt-10">
              <DetailItemCard 
                icon={<Search />}
                title="Knowledge Assistance"
                description="Supporting multi-model comparison to identify hallucinations and linking to primary data for verification."
                theme={theme}
              />
              <DetailItemCard 
                icon={<ShieldCheck />}
                title="Strategy Grounding"
                description="Building transparent citation layers and providing historical back-testing for suggested strategies."
                theme={theme}
              />
              <DetailItemCard 
                icon={<Zap />}
                title="Controlled Autonomy"
                description="Implementing user-defined guardrails and requiring manual approval for execution-layer activity."
                theme={theme}
              />
              <DetailItemCard 
                icon={<Shield />}
                title="Privacy Architecture"
                description="Evaluating client-side processing and data obfuscation for all public-facing LLM interactions."
                theme={theme}
              />
          </div>
      </section>

      <hr className={hrClass} style={{ borderColor: theme.outlineVariant }} />

      {/* Methodology Section */}
      <section id="methodology" className="mb-20 max-w-5xl mx-auto">
          <SectionHeading theme={pageContextTheme}>Methodology & Context</SectionHeading>
          
          {/* Participant Profile Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 mb-16">
              <div className="p-8 border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                      <div className="p-2 border-2 border-black text-white" style={{ backgroundColor: theme.primary }}>
                          <Clock className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest">Experience</span>
                  </div>
                  <Paragraph theme={pageContextTheme} variant="secondary" className="text-sm font-bold">1-10 years of active individual investing experience.</Paragraph>
              </div>
              <div className="p-8 border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                      <div className="p-2 border-2 border-black text-white" style={{ backgroundColor: theme.secondary }}>
                          <Target className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest">Primary Goals</span>
                  </div>
                  <Paragraph theme={pageContextTheme} variant="secondary" className="text-sm font-bold">Long-term wealth creation & beating inflation.</Paragraph>
              </div>
              <div className="p-8 border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                      <div className="p-2 border-2 border-black text-white" style={{ backgroundColor: theme.primary }}>
                          <Zap className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest">Workflow</span>
                  </div>
                  <Paragraph theme={pageContextTheme} variant="secondary" className="text-sm font-bold">Havy reliance on mobile platforms like Zerodha/Groww.</Paragraph>
              </div>
              <div className="p-8 border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                      <div className="p-2 border-2 border-black text-white" style={{ backgroundColor: theme.secondary }}>
                          <IndianRupee className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest">Net Worth</span>
                  </div>
                  <Paragraph theme={pageContextTheme} variant="secondary" className="text-sm font-bold">Concentrated between ₹50 Lakhs - ₹2 Crores.</Paragraph>
              </div>
          </div>

          {/* Demographics Table */}
          <div className="overflow-x-auto mb-20 border-8 border-black bg-white p-4 md:p-12 shadow-[16px_16px_0px_0px_rgba(0,0,0,1)]">
              <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                      <tr className="border-b border-border/10">
                          <th className="py-4 px-4 text-[10px] font-black uppercase tracking-widest opacity-40">Pseudonym</th>
                          <th className="py-4 px-4 text-[10px] font-black uppercase tracking-widest opacity-40">Age</th>
                          <th className="py-4 px-4 text-[10px] font-black uppercase tracking-widest opacity-40">Profession</th>
                          <th className="py-4 px-4 text-[10px] font-black uppercase tracking-widest opacity-40">Location</th>
                      </tr>
                  </thead>
                  <tbody className="text-sm font-medium">
                      {[
                        { name: "Aarav", age: 26, role: "Product Manager", location: "Singapore (from Delhi)" },
                        { name: "Bharat", age: 31, role: "Software Engineer", location: "Bangalore" },
                        { name: "Chirag", age: 30, role: "Product Manager", location: "Davangere / Bangalore" },
                        { name: "Eshan", age: 26, role: "Software Engineer (HFT)", location: "Singapore" },
                        { name: "Rohan", age: 27, role: "Product Manager", location: "Gurgaon" },
                        { name: "Gaurav", age: 30, role: "Program Manager", location: "Bangalore" },
                        { name: "Hari", age: 29, role: "Software Developer", location: "Bangalore" },
                        { name: "Ishaan", age: 29, role: "Management Consultant", location: "Mumbai" },
                        { name: "Jaya", age: 30, role: "Businessman", location: "Rajasthan" },
                        { name: "Karan", age: 26, role: "Managing Consultant", location: "Mumbai" },
                        { name: "Manish", age: 26, role: "Consultant", location: "Bangalore" },
                      ].map((p, i) => (
                          <tr key={i} className="border-b border-border/5 hover:bg-primary/5 transition-all">
                              <td className="py-4 px-4 font-bold" style={{ color: theme.primary }}>{p.name}</td>
                              <td className="py-4 px-4 opacity-60">{p.age}</td>
                              <td className="py-4 px-4 opacity-80">{p.role}</td>
                              <td className="py-4 px-4 opacity-60">{p.location}</td>
                          </tr>
                      ))}
                  </tbody>
              </table>
          </div>

          {/* Efficiency Metrics */}
          <h3 className="text-3xl font-black mb-10 tracking-tighter uppercase" style={{ color: 'black' }}>Research Efficiency (Agentic Mode)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-10 border-4 border-black flex items-center gap-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-white" style={{ backgroundColor: theme.primary }}>
                  <div className="w-16 h-16 shrink-0 border-4 border-white bg-white flex items-center justify-center" style={{ color: theme.primary }}>
                      <IndianRupee className="w-8 h-8" />
                  </div>
                  <div>
                      <div className="text-[10px] font-black uppercase tracking-widest mb-1">Total Synthetic Cost</div>
                      <div className="text-5xl font-black">$200</div>
                      <p className="text-xs font-bold mt-2 opacity-80">Speech APIs, tokens, and model routing.</p>
                  </div>
              </div>
              <div className="p-10 border-4 border-black flex items-center gap-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-white" style={{ backgroundColor: theme.secondary }}>
                  <div className="w-16 h-16 shrink-0 border-4 border-white bg-white flex items-center justify-center" style={{ color: theme.secondary }}>
                      <Users className="w-8 h-8" />
                  </div>
                  <div>
                      <div className="text-[10px] font-black uppercase tracking-widest mb-1">Human Researcher Time</div>
                      <div className="text-5xl font-black">30 min</div>
                      <p className="text-xs font-bold mt-2 opacity-80">Strictly for setup and quality audit.</p>
                  </div>
              </div>
              <div className="p-10 border-4 border-black bg-white flex items-center gap-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="w-16 h-16 shrink-0 border-4 border-black bg-black flex items-center justify-center text-white">
                      <Clock className="w-8 h-8" />
                  </div>
                  <div>
                      <div className="text-[10px] font-black uppercase tracking-widest mb-1">Avg. Agent Session</div>
                      <div className="text-5xl font-black">20 min</div>
                      <p className="text-xs font-bold mt-2 opacity-60">Fully autonomous interview duration.</p>
                  </div>
              </div>
              <div className="p-10 border-4 border-black bg-white flex items-center gap-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="w-16 h-16 shrink-0 border-4 border-black bg-black flex items-center justify-center text-white">
                      <Cpu className="w-8 h-8" />
                  </div>
                  <div>
                      <div className="text-[10px] font-black uppercase tracking-widest mb-1">Agent Moderation</div>
                      <div className="text-5xl font-black">3.6 hrs</div>
                      <p className="text-xs font-bold mt-2 opacity-60">Cumulative time of moderator agents.</p>
                  </div>
              </div>
          </div>
      </section>

      {/* Final Mascot Outro */}
      <section className="mt-32 text-center pb-20 border-t pt-20" style={{ borderColor: theme.outlineVariant }}>
          <div className="flex flex-col items-center gap-8 group">
             <ForesightMascot isVisible={true} isThinking={true} size="lg" brandColor={theme.primary} className="mb-4" />
             <div className="max-w-xl">
                <h2 className="text-3xl font-black mb-4 tracking-tighter" style={{ color: theme.headingColor }}>Research Done Entirely using Foresite</h2>
                <Paragraph theme={pageContextTheme} variant="secondary" className="mb-8">
                    From questionnaire design to autonomous moderation and thematic synthesis—this study is a living proof of what Foresite can handle for your research team.
                </Paragraph>
             </div>
          </div>
      </section>

    </article>
  );
};

export default AIInvestingProjectDetail;
