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

function QuoteBlock({ quote, author, role, blurred = false, theme }: { quote: React.ReactNode, author: React.ReactNode, role: React.ReactNode, blurred?: boolean, theme: ProjectThemeColors }) {
    return (
        <blockquote className={cn("my-8 pl-6 md:pl-8 py-2 border-l-[3px] relative", blurred && "blur-md pointer-events-none opacity-40 select-none")} style={{ borderLeftColor: theme.primary }}>
            <div className="absolute -left-3 top-0 text-7xl font-serif leading-none opacity-10" style={{ color: theme.primary }}>"</div>
            <p className="text-base md:text-lg italic font-normal leading-relaxed mb-4" style={{ color: theme.textColorSecondary }}>"{quote}"</p>
            <footer className="text-sm font-semibold tracking-wide uppercase flex items-center gap-2">
                <span className="w-4 h-px opacity-30" style={{ backgroundColor: theme.textColorMuted }}></span>
                <span style={{ color: theme.primary }}>{author}</span> 
                <span className="opacity-40" style={{ color: theme.textColorMuted }}>•</span> 
                <span className="font-medium" style={{ color: theme.textColorMuted }}>{role}</span>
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
                        className="w-full py-4 mt-2 text-sm font-black uppercase tracking-widest rounded-2xl transition-all border border-dashed flex items-center justify-center gap-2" 
                        style={{ color: theme.primary, backgroundColor: `${theme.primary}05`, borderColor: `${theme.primary}30` }}
                    >
                        {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        {expanded ? "Show Less" : "See More Quotes"}
                    </button>
                </>
            )}
        </div>
    );
}

function InsightSection({ label, title, blurred = false, children, theme }: { label: string, title: string, blurred?: boolean, children: React.ReactNode, theme: ProjectThemeColors }) {
    return (
        <div className={cn("mb-20", blurred && "blur-[6px] pointer-events-none opacity-30 select-none")}>
            <div className="flex flex-col mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 w-fit" style={{ backgroundColor: `${theme.primary}15`, color: theme.primary }}>
                    {label}
                </div>
                <h3 className="text-2xl md:text-4xl font-bold tracking-tight leading-[1.2]" style={{ color: theme.headingColor }}>{title}</h3>
            </div>
            <div className="text-lg md:text-xl leading-[1.8] space-y-6" style={{ color: theme.textColorSecondary }}>
                {children}
            </div>
        </div>
    );
}

function TrustBarrierInfographic({ theme }: { theme: ProjectThemeColors }) {
    return (
        <div className="w-full my-20 md:my-32 relative overflow-hidden rounded-[3rem] p-8" style={{ backgroundColor: `${theme.primary}05`, border: `1px solid ${theme.outlineVariant}` }}>
            
            <div className="absolute top-0 right-0 p-20 md:p-32 rounded-full blur-[100px] md:blur-[150px] pointer-events-none -z-10" style={{ backgroundColor: `${theme.primary}10` }}></div>
            
            <div className="w-full max-w-5xl mx-auto flex flex-col items-center justify-center perspective-[2000px] py-10">

                {/* ROW 1: L4 (Top plate) */}
                <div className="grid grid-cols-[1fr_96px_1fr] md:grid-cols-[1fr_224px_1fr] w-full items-center relative z-50">
                    <div className="w-full flex justify-end pr-6 md:pr-20 text-right opacity-60 hover:opacity-100 transition-opacity min-w-0">
                        <div className="relative w-full max-w-[140px] md:max-w-none ml-auto">
                            <span className="text-[7.5px] md:text-xs font-black uppercase tracking-widest mb-0.5 md:mb-1 block truncate md:whitespace-normal" style={{ color: theme.textColorMuted }}>L4: The Manager</span>
                            <h4 className="font-bold text-[11px] md:text-xl line-through decoration-2 mb-0" style={{ color: theme.textColorMuted, textDecorationColor: `${theme.textColorMuted}80` }}>Black-box Autonomy</h4>
                            <p className="text-[10px] md:text-sm leading-relaxed ml-auto hidden md:block mt-2 opacity-70" style={{ color: theme.textColorMuted }}>Universally rejected due to uncontrollable privacy fears.</p>
                        </div>
                    </div>
                    
                    <div className="w-24 h-24 md:w-56 md:h-56 relative z-50 flex justify-center items-center shrink-0">
                        <div 
                            className="w-full h-full backdrop-blur-xl rounded-[1rem] md:rounded-[2.5rem] flex items-center justify-center relative"
                            style={{ 
                                transform: "rotateX(60deg) rotateZ(-45deg)",
                                backgroundColor: `${theme.textColorMuted}20`,
                                borderColor: `${theme.textColorMuted}30`
                            }}
                        >
                            <span className="text-xl md:text-4xl font-black rotate-[45deg] -skew-x-[15deg] opacity-30" style={{ color: theme.textColorMuted }}>L4</span>
                        </div>
                    </div>
                    <div className="w-full min-w-0"></div>
                </div>

                {/* ROW 2: L3 */}
                <div className="grid grid-cols-[1fr_96px_1fr] md:grid-cols-[1fr_224px_1fr] w-full items-center relative z-40 -mt-[45px] md:-mt-[110px]">
                    <div className="w-full min-w-0"></div>
                    <div className="w-24 h-24 md:w-56 md:h-56 relative z-40 flex justify-center items-center shrink-0">
                        <div 
                            className="w-full h-full backdrop-blur-xl rounded-[1rem] md:rounded-[2.5rem] flex items-center justify-center relative"
                            style={{ 
                                transform: "rotateX(60deg) rotateZ(-45deg)",
                                backgroundColor: theme.primary,
                                borderColor: `${theme.primary}80`
                            }}
                        >
                            <span className="text-xl md:text-4xl font-black rotate-[45deg] -skew-x-[15deg] text-white">L3</span>
                        </div>
                    </div>
                    <div className="w-full flex justify-start pl-6 md:pl-20 text-left min-w-0">
                        <div className="relative w-full max-w-[140px] md:max-w-none mr-auto">
                            <span className="text-[7.5px] md:text-xs font-black uppercase tracking-widest mb-0.5 md:mb-1 block truncate md:whitespace-normal" style={{ color: theme.primary }}>L3: The Rule-Based Assistant</span>
                            <h4 className="font-bold text-[11px] md:text-xl mb-0" style={{ color: theme.headingColor }}>Custom Guardrails</h4>
                            <p className="text-[10px] md:text-sm leading-relaxed mr-auto hidden md:block mt-2 opacity-80" style={{ color: theme.textColorSecondary }}>Deterministic programmatic actions. The safest desired state.</p>
                        </div>
                    </div>
                </div>

                {/* ROW 3: Barrier */}
                <div className="grid grid-cols-[1fr_96px_1fr] md:grid-cols-[1fr_224px_1fr] w-full items-center relative z-30 -mt-[45px] md:-mt-[110px]">
                    <div className="w-full flex justify-end pr-6 md:pr-20 text-right min-w-0">
                        <div className="relative w-full max-w-[140px] md:max-w-none ml-auto flex flex-col items-end">
                            <span className="text-[7.5px] md:text-xs font-black text-red-500 uppercase tracking-widest bg-red-500/10 border border-red-500/20 px-2 py-1 md:px-4 md:py-2 rounded-lg backdrop-blur-md flex items-center gap-1 whitespace-nowrap">
                                <AlertTriangle className="w-2.5 h-2.5 md:w-4 md:h-4"/> 
                                <span>The Trust Barrier</span>
                            </span>
                        </div>
                    </div>
                    <div className="w-24 h-24 md:w-56 md:h-56 relative z-30 flex justify-center items-center shrink-0">
                        <div 
                            className="w-full h-full backdrop-blur-md rounded-[1rem] md:rounded-[2.5rem] animate-pulse relative"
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
                            className="w-full h-full backdrop-blur-xl rounded-[1rem] md:rounded-[2.5rem] flex items-center justify-center relative"
                            style={{ 
                                transform: "rotateX(60deg) rotateZ(-45deg)",
                                backgroundColor: `${theme.primary}40`,
                                borderColor: `${theme.primary}40`
                            }}
                        >
                            <span className="text-xl md:text-4xl font-black rotate-[45deg] -skew-x-[15deg]" style={{ color: `${theme.primary}80` }}>L2</span>
                        </div>
                    </div>
                    <div className="w-full flex justify-start pl-6 md:pl-20 text-left min-w-0">
                        <div className="relative w-full max-w-[140px] md:max-w-none mr-auto">
                            <span className="text-[7.5px] md:text-xs font-black uppercase tracking-widest mb-0.5 md:mb-1 block truncate md:whitespace-normal" style={{ color: theme.textColorMuted }}>L2: The Strategist</span>
                            <h4 className="font-bold text-[11px] md:text-xl mb-0" style={{ color: theme.headingColor }}>Strategy Verification</h4>
                            <p className="text-[10px] md:text-sm leading-relaxed mr-auto hidden md:block mt-2 opacity-70" style={{ color: theme.textColorSecondary }}>Market evaluations trigger extreme "Accuracy Fears".</p>
                        </div>
                    </div>
                </div>

                {/* ROW 5: L1 */}
                <div className="grid grid-cols-[1fr_96px_1fr] md:grid-cols-[1fr_224px_1fr] w-full items-center relative z-10 -mt-[45px] md:-mt-[110px]">
                    <div className="w-full flex justify-end pr-6 md:pr-20 text-right min-w-0">
                        <div className="relative w-full max-w-[140px] md:max-w-none ml-auto">
                            <span className="text-[7.5px] md:text-xs font-black uppercase tracking-widest mb-0.5 md:mb-1 block truncate md:whitespace-normal" style={{ color: theme.textColorMuted }}>L1: The Copilot</span>
                            <h4 className="font-bold text-[11px] md:text-xl mb-0" style={{ color: theme.headingColor }}>Research & Synthesis</h4>
                            <p className="text-[10px] md:text-sm leading-relaxed ml-auto hidden md:block mt-2 opacity-60" style={{ color: theme.textColorSecondary }}>Aggressive usage for knowledge retrieval. Zero decision autonomy.</p>
                        </div>
                    </div>
                    <div className="w-24 h-24 md:w-56 md:h-56 relative z-10 flex justify-center items-center shrink-0">
                        <div 
                            className="w-full h-full backdrop-blur-xl rounded-[1rem] md:rounded-[2.5rem] flex items-center justify-center relative"
                            style={{ 
                                transform: "rotateX(60deg) rotateZ(-45deg)",
                                backgroundColor: `${theme.primary}15`,
                                borderColor: `${theme.primary}20`
                            }}
                        >
                            <span className="text-xl md:text-4xl font-black rotate-[45deg] -skew-x-[15deg]" style={{ color: `${theme.primary}40` }}>L1</span>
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
      <header className="text-center mb-16 md:mb-24 pt-4">
        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-8 animate-fade-in" style={{ backgroundColor: `${theme.primary}15`, color: theme.primary }}>
             <Sparkles className="h-3 w-3" />
             Case Study Powered by Foresite
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-8xl font-black tracking-tighter mb-8 leading-[0.95]" style={{ color: theme.headingColor }}>
            AI & The Invested <br/> <span className="italic" style={{ color: `${theme.primary}` }}>Trust Barrier</span>
        </h1>
        
        <Paragraph theme={pageContextTheme} variant="secondary" className="text-xl md:text-3xl font-light tracking-tight max-w-4xl mx-auto leading-relaxed">
            Analyzing why mass affluent investors hesitate to let AI manage their wealth.
        </Paragraph>

        <div className="flex flex-wrap justify-center gap-3 mt-12">
            {project.tags.map((tag, i) => (
                <span key={i} className="px-5 py-2 text-[10px] rounded-full font-black uppercase tracking-widest border" style={{ backgroundColor: `${theme.primary}05`, color: theme.primary, borderColor: `${theme.primary}20` }}>
                    {tag}
                </span>
            ))}
        </div>
      </header>

      {/* Powered by Foresite Banner */}
      <section className="mb-20 p-8 md:p-12 rounded-[3rem] relative overflow-hidden flex flex-col md:flex-row items-center gap-10" style={{ backgroundColor: theme.surfaceDim, border: `1px solid ${theme.outlineVariant}` }}>
          <div className="flex-shrink-0 relative">
             <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full"></div>
             <ForesightMascot isVisible={true} isSpeaking={true} size="md" brandColor={theme.primary} className="relative z-10" />
          </div>
          <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-black mb-4 tracking-tight" style={{ color: theme.headingColor }}>Synthetic Research Engine</h2>
              <Paragraph theme={pageContextTheme} variant="secondary" className="text-lg font-light leading-relaxed">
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
                          <QuoteBlock quote="AI can hallucinate. So agents can hallucinate... usually is good to do is have contrasting agents debate out certain things and keep them grounded... I usually don't trust LLMs recommending stocks as such." author="Aarav" role="Product Manager, 26" theme={theme} />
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

              <div className="pt-12 mt-12 border-t" style={{ borderColor: `${theme.primary}20` }}>
                  <div className="bg-muted/30 p-8 md:p-10 rounded-[2.5rem]" style={{ backgroundColor: `${theme.primary}03` }}>
                      <div className="inline-flex items-center gap-2 font-black uppercase tracking-widest mb-3 text-[10px]" style={{ color: theme.primary }}>
                          <Users className="w-3 h-3" /> Verification Net
                      </div>
                      <div className="grid lg:grid-cols-2 gap-8 items-start">
                          <div className="lg:order-2">
                              <SocialProofInfographic theme={theme} />
                          </div>
                          <div className="lg:order-1">
                              <h4 className="font-bold text-2xl mb-6 tracking-tight" style={{ color: theme.headingColor }}>Personal Social Proof</h4>
                              <Paragraph theme={pageContextTheme} variant="secondary" className="text-lg leading-relaxed mb-6">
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-10 mb-12">
              <div className="p-6 rounded-[2rem] bg-muted/30 flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-primary/10 text-primary">
                          <Clock className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Experience</span>
                  </div>
                  <Paragraph theme={pageContextTheme} variant="secondary" className="text-sm">1-10 years of active individual investing experience.</Paragraph>
              </div>
              <div className="p-6 rounded-[2rem] bg-muted/30 flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-primary/10 text-primary">
                          <Target className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Primary Goals</span>
                  </div>
                  <Paragraph theme={pageContextTheme} variant="secondary" className="text-sm">Long-term wealth creation & beating inflation.</Paragraph>
              </div>
              <div className="p-6 rounded-[2rem] bg-muted/30 flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-primary/10 text-primary">
                          <Zap className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Workflow</span>
                  </div>
                  <Paragraph theme={pageContextTheme} variant="secondary" className="text-sm">Havy reliance on mobile platforms like Zerodha/Groww.</Paragraph>
              </div>
              <div className="p-6 rounded-[2rem] bg-muted/30 flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-primary/10 text-primary">
                          <IndianRupee className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Net Worth</span>
                  </div>
                  <Paragraph theme={pageContextTheme} variant="secondary" className="text-sm">Concentrated between ₹50 Lakhs - ₹2 Crores.</Paragraph>
              </div>
          </div>

          {/* Demographics Table */}
          <div className="overflow-x-auto mb-20 rounded-[2rem] bg-muted/10 p-4 md:p-8">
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
          <h3 className="text-2xl font-black mb-8 tracking-tight" style={{ color: theme.headingColor }}>Research Efficiency (Agentic Mode)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-8 rounded-[2rem] bg-primary/5 flex items-center gap-6">
                  <div className="w-14 h-14 shrink-0 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                      <IndianRupee className="w-6 h-6" />
                  </div>
                  <div>
                      <div className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Total Synthetic Cost</div>
                      <div className="text-3xl font-extrabold" style={{ color: theme.primary }}>$200</div>
                      <p className="text-xs opacity-60 mt-1">Speech APIs, tokens, and model routing.</p>
                  </div>
              </div>
              <div className="p-8 rounded-[2rem] bg-primary/5 flex items-center gap-6">
                  <div className="w-14 h-14 shrink-0 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                      <Users className="w-6 h-6" />
                  </div>
                  <div>
                      <div className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Human Researcher Time</div>
                      <div className="text-3xl font-extrabold" style={{ color: theme.primary }}>30 min</div>
                      <p className="text-xs opacity-60 mt-1">Strictly for setup and quality audit.</p>
                  </div>
              </div>
              <div className="p-8 rounded-[2rem] bg-primary/5 flex items-center gap-6">
                  <div className="w-14 h-14 shrink-0 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                      <Clock className="w-6 h-6" />
                  </div>
                  <div>
                      <div className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Avg. Agent Session</div>
                      <div className="text-3xl font-extrabold" style={{ color: theme.primary }}>20 min</div>
                      <p className="text-xs opacity-60 mt-1">Fully autonomous interview duration.</p>
                  </div>
              </div>
              <div className="p-8 rounded-[2rem] bg-primary/5 flex items-center gap-6">
                  <div className="w-14 h-14 shrink-0 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                      <Cpu className="w-6 h-6" />
                  </div>
                  <div>
                      <div className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Agent Moderation</div>
                      <div className="text-3xl font-extrabold" style={{ color: theme.primary }}>3.6 hrs</div>
                      <p className="text-xs opacity-60 mt-1">Cumulative time of moderator agents.</p>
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
