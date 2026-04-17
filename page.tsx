"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    ChevronLeft,
    ChevronRight,
    CircleDollarSign,
    Database,
    ExternalLink,
    Layers,
    Lightbulb,
    MessageSquare,
    Mic,
    Quote,
    Rocket,
    Sparkles,
    Target,
    TrendingUp,
    Users,
    Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { ForesightMascot } from "@/components/ui/foresight-mascot";
import { cn } from "@/lib/utils";
import { useState, useRef, useEffect } from "react";
import { ParallelSessionsCard } from "@/components/landing/agent-cards";
import { UsabilityInterviewIllustration } from "@/components/landing/usability-interview-illustration";

// Section wrapper component - Slide Deck Experience
function Slide({
    children,
    className,
    id,
}: {
    children: React.ReactNode;
    className?: string;
    id?: string;
}) {
    return (
        <section
            id={id}
            className={cn(
                "relative w-screen h-[calc(100vh-4rem)] flex-shrink-0 snap-start flex items-center justify-center overflow-hidden px-8 md:px-16",
                className
            )}
        >
            <div className="max-w-7xl w-full mx-auto">{children}</div>
        </section>
    );
}

// Section header component - Slide style
function SlideHeader({
    eyebrow,
    title,
    subtitle,
}: {
    eyebrow?: string;
    title: string;
    subtitle?: string;
}) {
    return (
        <div className="mb-8 md:mb-10">
            {eyebrow && (
                <span className="inline-block px-0 py-0 text-[10px] font-bold uppercase tracking-[0.3em] text-primary/60 mb-4">
                    {eyebrow}
                </span>
            )}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-foreground mb-4 leading-[1.05]">
                {title}
            </h2>
            {subtitle && (
                <p className="text-xl md:text-2xl text-muted-foreground/60 leading-relaxed font-light max-w-3xl">
                    {subtitle}
                </p>
            )}
        </div>
    );
}

export default function InvestorsPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [currentSlide, setCurrentSlide] = useState(0);
    const totalSlides = 11; // Updated from 12 since Proven Velocity slide is commented out

    // Handle scroll events to update current slide indicator
    const handleScroll = () => {
        if (containerRef.current) {
            const scrollLeft = containerRef.current.scrollLeft;
            const width = containerRef.current.offsetWidth;
            const slideIndex = Math.round(scrollLeft / width);
            setCurrentSlide(slideIndex);
        }
    };

    const scrollToSlide = (index: number) => {
        if (containerRef.current) {
            containerRef.current.scrollTo({
                left: index * containerRef.current.offsetWidth,
                behavior: "smooth",
            });
        }
    };

    return (
        <main className="h-screen w-screen bg-background overflow-hidden selection:bg-primary/20 flex flex-col">
            {/* Minimalist Navigation Header */}
            <header className="h-16 w-full flex-shrink-0 flex items-center justify-between px-8 md:px-12 z-50">
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/5 group" asChild>
                    <Link href="/">
                        <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
                    </Link>
                </Button>

                {/* Slide Indicators */}
                <div className="flex items-center gap-2">
                    {Array.from({ length: totalSlides }).map((_, i) => (
                        <button
                            key={i}
                            onClick={() => scrollToSlide(i)}
                            className={cn(
                                "h-1 transition-all duration-500 rounded-full",
                                currentSlide === i ? "w-6 bg-primary" : "w-1 bg-muted-foreground/20 hover:bg-muted-foreground/40"
                            )}
                        />
                    ))}
                </div>

                <div className="flex items-center">
                    <ThemeToggle />
                </div>
            </header>

            {/* Horizontal Scroll Container */}
            <div
                ref={containerRef}
                onScroll={handleScroll}
                className="flex-grow flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
            >
                {/* 1. Hero Slide */}
                <Slide className="bg-gradient-to-br from-background via-primary/[0.02] to-background">
                    <div className="flex flex-col items-center text-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-12"
                        >
                            <Sparkles className="h-3 w-3" />
                            Pre-Seed / Seed Presentation
                        </motion.div>

                        <h1 className="text-7xl md:text-9xl lg:text-[11rem] font-bold tracking-tighter leading-[0.85] mb-12">
                            Foresite
                        </h1>

                        <p className="text-2xl md:text-4xl text-muted-foreground/80 font-light tracking-tight max-w-4xl mx-auto mb-16 leading-tight">
                            A <span className="text-foreground font-normal italic">Context-Aware</span> AI Platform <br /> for UX & Market Research.
                        </p>

                        <div className="flex items-center gap-8">
                            <div className="flex flex-col items-center gap-2">
                                <div className="scale-[1.2]">
                                    <ForesightMascot isVisible={true} isSpeaking={true} size="md" />
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/40 mt-4">The First Agentic System</span>
                            </div>
                        </div>

                    </div>
                </Slide>

                {/* 2. The Problem */}
                <Slide>
                    <div className="grid lg:grid-cols-2 gap-24 items-center">
                        <div>
                            <SlideHeader
                                eyebrow="The Service Trap"
                                title="Buying Time, Not Answers."
                                subtitle="The $140B research industry is a services industry masquerading as software."
                            />
                            <div className="p-12 rounded-[3rem] bg-muted/[0.03] relative">
                                <blockquote className="text-3xl md:text-4xl font-light leading-snug text-foreground">
                                    "Research is currently a <span className="text-primary italic">slow, manual bottleneck</span> in a fast-moving dev world."
                                </blockquote>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-6">
                            {[
                                { label: "Qualitative Study Cost", value: "$25k - $65k", icon: CircleDollarSign },
                                { label: "Logistical Overhead", value: "80%", icon: TrendingUp },
                                { label: "Insights Latency", value: "8-12 Weeks", icon: Target },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-8 p-8 rounded-[2rem] bg-muted/[0.02] group transition-colors hover:bg-muted/[0.05]">
                                    <div className="w-16 h-16 rounded-2xl bg-primary/[0.05] flex items-center justify-center text-primary">
                                        <item.icon className="h-8 w-8" />
                                    </div>
                                    <div>
                                        <div className="text-3xl font-bold tracking-tight">{item.value}</div>
                                        <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground/40">{item.label}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Slide>

                {/* 3. Competitive Shift */}
                <Slide className="bg-primary/[0.01]">
                    <SlideHeader
                        eyebrow="Market Evolution"
                        title="Gen 1 → Gen 3"
                        subtitle="The fundamental shift from individual tools to autonomous agents."
                    />
                    <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mt-12 relative z-10 w-full max-w-7xl mx-auto">
                        {[
                            {
                                gen: "Gen 1",
                                name: "Legacy Tools",
                                tools: ["Qualtrics", "SurveyMonkey", "UserTesting", "Dovetail"],
                                desc: "Assisted Research. Tools to improve productivity.",
                                bgClass: "bg-muted/[0.02] hover:bg-muted/[0.04]"
                            },
                            {
                                gen: "Gen 2",
                                name: "AI Moderators",
                                tools: ["Listen Labs", "Outset", "Strella"],
                                desc: "Scaled Moderation. Validated at scale, but limited depth.",
                                bgClass: "bg-blue-500/[0.02] hover:bg-blue-500/[0.04]"
                            },
                            {
                                gen: "Gen 3",
                                name: "Agentic Systems",
                                tools: ["Foresite"],
                                desc: "Context-aware. Strategic execution.",
                                highlight: true,
                                bgClass: "bg-primary/[0.04] border-primary/20 shadow-[0_20px_60px_-15px_rgba(var(--primary-rgb),0.1)]"
                            },
                        ].map((item, i) => (
                            <div key={i} className={cn(
                                "p-10 lg:p-12 rounded-[3rem] transition-all duration-700 flex flex-col items-start relative overflow-hidden group border",
                                item.bgClass,
                                item.highlight ? "border-primary/20" : "border-transparent"
                            )}>
                                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/40 mb-5 relative z-10">{item.gen}</div>
                                <h3 className="text-3xl font-bold mb-3 tracking-tight relative z-10">{item.name}</h3>
                                <p className="text-lg text-muted-foreground font-light mb-10 leading-snug relative z-10">{item.desc}</p>

                                <div className="mt-auto w-full relative z-10">
                                    <div className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/30 mb-4 border-b border-border/10 pb-2">Dominant Players</div>
                                    <div className="flex flex-wrap gap-x-6 gap-y-3">
                                        {item.tools.map((tool, j) => (
                                            <div key={j} className={cn(
                                                "text-sm font-bold tracking-tight",
                                                item.highlight ? "text-primary scale-110 origin-left" : "text-muted-foreground/60"
                                            )}>
                                                {tool}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {item.highlight && (
                                    <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] grayscale group-hover:grayscale-0 transition-all duration-500 pointer-events-none">
                                        <div className="scale-[2.0]">
                                            <ForesightMascot isVisible={true} isSpeaking={false} size="md" />
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </Slide>

                {/* 4. The Architecture */}
                <Slide className="items-start pt-6 md:pt-10">
                    <div className="flex flex-col h-full w-full">
                        <SlideHeader
                            eyebrow="The Architecture"
                            title="Foundational & Usability."
                            subtitle="A unified engine for both generative discovery and evaluative testing."
                        />

                        <div className="grid lg:grid-cols-2 gap-8 mt-2 flex-1 min-h-0">
                            {/* Foundational Research Column */}
                            <div className="rounded-[2.5rem] bg-muted/[0.03] p-8 border border-border/5 relative overflow-hidden group flex flex-col items-start text-left">
                                <div className="flex items-center gap-3 mb-4 relative z-10 w-full shrink-0">
                                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                        <Database className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-xl font-bold">Foundational Research</h3>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-6 relative z-10 w-full">
                                    {["Plan Synthesis", "Parallel Discovery", "Strategic Reports"].map((tag, i) => (
                                        <div key={i} className="px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-[10px] font-bold uppercase tracking-wide text-primary">
                                            {tag}
                                        </div>
                                    ))}
                                </div>

                                <div className="flex-1 w-full relative bg-background rounded-[2rem] border border-border/5 shadow-sm overflow-hidden min-h-[280px] group-hover:border-primary/10 transition-colors">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="scale-[0.75] origin-center w-full h-full flex items-center justify-center">
                                            <ParallelSessionsCard />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Usability Testing Column */}
                            <div className="rounded-[2.5rem] bg-muted/[0.03] p-8 border border-border/5 relative overflow-hidden group flex flex-col items-start text-left">
                                <div className="flex items-center gap-3 mb-4 relative z-10 w-full shrink-0">
                                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                        <Layers className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-xl font-bold">Usability Testing</h3>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-6 relative z-10 w-full">
                                    {["Agentic Setup", "Adaptive Probing", "Cognitive Analysis"].map((tag, i) => (
                                        <div key={i} className="px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-[10px] font-bold uppercase tracking-wide text-primary">
                                            {tag}
                                        </div>
                                    ))}
                                </div>

                                <div className="flex-1 w-full relative bg-background rounded-[2rem] border border-border/5 shadow-sm overflow-hidden min-h-[280px] group-hover:border-primary/10 transition-colors">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="scale-[0.6] origin-center w-full h-full flex items-center justify-center">
                                            <UsabilityInterviewIllustration />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Slide>

                {/* 5. Proof Points */}
                {/* <Slide>
                    <div className="max-w-5xl mx-auto">
                        <SlideHeader title="Proven Velocity." />
                        <div className="p-20 rounded-[4rem] bg-foreground/[0.03] backdrop-blur-3xl relative">
                            <Quote className="absolute top-12 left-12 h-12 w-12 text-primary/10" />
                            <blockquote className="text-4xl md:text-5xl font-light leading-tight mb-20 px-12 italic">
                                "If I had to do 200 interviews, it would have been <span className="text-primary font-normal">$500k</span>... We did it in <span className="underline decoration-primary/20">3 days</span>."
                            </blockquote>
                            <div className="flex items-center justify-between px-12">
                                <div className="flex items-center gap-6">
                                    <div className="scale-[0.8] grayscale opacity-50">
                                        <ForesightMascot isVisible={true} size="sm" />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold">Senior PM</div>
                                        <div className="text-sm font-bold uppercase tracking-widest text-primary/60">Microsoft</div>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="px-10 py-6 rounded-3xl bg-background/50 text-center">
                                        <div className="text-4xl font-bold">200</div>
                                        <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40 mt-1">Simulated Users</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Slide> */}

                {/* 6. Landscape - Final High-Precision Technical Diagram */}
                <Slide className="bg-muted/[0.01]">
                    <div className="flex flex-col h-full lg:py-12">
                        <SlideHeader
                            eyebrow="Market Edge"
                            title="Strategic Placement"
                            subtitle="Foresite is the only platform that bridges organization context with autonomous execution."
                        />

                        <div className="flex-grow relative flex items-center justify-center mt-4">
                            {/* Diagram Framework */}
                            <div className="relative w-full max-w-5xl aspect-video lg:aspect-[2.5/1] bg-background/20 rounded-[1.5rem] border border-border/10 p-8 flex items-center justify-center">

                                {/* Quadrant Demarcation */}
                                <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 pointer-events-none opacity-20">
                                    <div className="border-r border-b border-border/20" />
                                    <div className="border-b border-border/20 bg-primary/[0.03]" />
                                    <div className="border-r border-border/20" />
                                    <div className="bg-blue-500/[0.01]" />
                                </div>

                                {/* Technical Axes */}
                                <div className="absolute inset-x-12 inset-y-12 pointer-events-none">
                                    {/* Horizontal Axis */}
                                    <div className="absolute top-1/2 left-0 right-0 h-px bg-foreground/10 flex items-center justify-between">
                                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/40 -translate-x-full pr-8">Episodic (One-off)</span>
                                        <div className="w-full flex items-center justify-center">
                                            <ArrowRight className="h-3 w-3 text-foreground/5 absolute -right-1" />
                                        </div>
                                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/80 translate-x-full pl-8">Continuous (Always-on)</span>
                                    </div>
                                    {/* Vertical Axis */}
                                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-foreground/10 flex flex-col items-center justify-between">
                                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/80 -translate-y-full pb-8">Agent (Autonomous)</span>
                                        <div className="h-full flex flex-col items-center justify-center">
                                            <ArrowRight className="h-3 w-3 text-foreground/5 absolute -bottom-1 rotate-90" />
                                        </div>
                                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/40 translate-y-full pt-8">Tool (Manual)</span>
                                    </div>
                                </div>

                                {/* Diagram Markers - Micro & Precise */}
                                <div className="w-full h-full relative p-8">

                                    {/* Qualtrics (Bottom-Left) */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        className="absolute left-[8%] bottom-[12%] flex gap-3"
                                    >
                                        <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/40 shrink-0 mt-1" />
                                        <div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 mb-0.5">Qualtrics</div>
                                            <p className="text-[9px] text-muted-foreground/60 max-w-[100px] font-medium leading-tight italic">
                                                Legacy manual guard.
                                            </p>
                                        </div>
                                    </motion.div>

                                    {/* Dovetail (Bottom-Left) */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ delay: 0.1 }}
                                        className="absolute left-[18%] bottom-[18%] flex gap-3"
                                    >
                                        <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/30 shrink-0 mt-1" />
                                        <div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70 mb-0.5">Dovetail</div>
                                            <p className="text-[9px] text-muted-foreground/50 max-w-[120px] font-medium leading-tight italic">
                                                Strategic insights hub.
                                            </p>
                                        </div>
                                    </motion.div>

                                    {/* Research Ops (Bottom-Left) */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="absolute left-[30%] bottom-[25%] flex gap-3"
                                    >
                                        <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/30 shrink-0 mt-1" />
                                        <div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70 mb-0.5">Maze / UserTesting</div>
                                            <p className="text-[9px] text-muted-foreground/50 max-w-[120px] font-medium leading-tight italic">
                                                Self-serve testing panels.
                                            </p>
                                        </div>
                                    </motion.div>

                                    {/* AI Moderators Cluster (Top-Left) */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ delay: 0.3 }}
                                        className="absolute left-[32%] top-[15%] flex gap-3"
                                    >
                                        <div className="w-2.5 h-2.5 rounded-full bg-blue-400/40 shrink-0 mt-1" />
                                        <div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-blue-500/80 mb-0.5">Strella / Listen / Outset</div>
                                            <p className="text-[9px] text-blue-500/60 max-w-[140px] font-medium leading-tight italic">
                                                Scaled AI moderation wrappers.
                                            </p>
                                        </div>
                                    </motion.div>

                                    {/* Metaforms (Top-Middle) */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ delay: 0.35 }}
                                        className="absolute left-[45%] top-[22%] flex gap-3"
                                    >
                                        <div className="w-2.5 h-2.5 rounded-full bg-blue-400/40 shrink-0 mt-1" />
                                        <div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-blue-500/80 mb-0.5">Metaforms</div>
                                            <p className="text-[9px] text-blue-500/60 max-w-[140px] font-medium leading-tight italic">
                                                Automated research operations.
                                            </p>
                                        </div>
                                    </motion.div>

                                    {/* Lexic Pulse (Top-Left) */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ delay: 0.4 }}
                                        className="absolute left-[12%] top-[22%] flex gap-3"
                                    >
                                        <div className="w-2.5 h-2.5 rounded-full bg-blue-400/30 shrink-0 mt-1" />
                                        <div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-blue-500/70 mb-0.5">Lexic Pulse</div>
                                            <p className="text-[9px] text-blue-500/50 max-w-[140px] font-medium leading-tight italic">
                                                Multi-channel AI interviewer.
                                            </p>
                                        </div>
                                    </motion.div>

                                    {/* In-Product (Bottom-Right) */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ delay: 0.5 }}
                                        className="absolute right-[25%] bottom-[25%] flex gap-3"
                                    >
                                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/40 shrink-0 mt-1" />
                                        <div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-emerald-500/80 mb-0.5">Sprig / Pendo</div>
                                            <p className="text-[9px] text-emerald-500/60 max-w-[100px] font-medium leading-tight italic">
                                                Contextual survey tools.
                                            </p>
                                        </div>
                                    </motion.div>

                                    {/* Hotjar (Bottom-Right) */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ delay: 0.6 }}
                                        className="absolute right-[10%] bottom-[12%] flex gap-3"
                                    >
                                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/30 shrink-0 mt-1" />
                                        <div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-emerald-500/70 mb-0.5">Hotjar</div>
                                            <p className="text-[9px] text-emerald-500/50 max-w-[100px] font-medium leading-tight italic">
                                                Behavior & heatmaps.
                                            </p>
                                        </div>
                                    </motion.div>

                                    {/* FORESITE (Top-Right) - MINI HERO CARD */}
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.7 }}
                                        className="absolute right-[8%] top-[8%] z-10"
                                    >
                                        <div className="p-3 pr-5 rounded-[1.2rem] bg-background border border-primary/20 flex gap-3 items-center shadow-[0_12px_30px_-10px_rgba(var(--primary-rgb),0.1)] ring-1 ring-primary/5">
                                            <div className="shrink-0 scale-[0.6]">
                                                <ForesightMascot isVisible={true} isSpeaking={true} size="sm" />
                                            </div>
                                            <div className="text-left">
                                                <div className="flex items-center gap-1.5 mb-0.5">
                                                    <span className="text-base font-black italic tracking-tighter text-foreground">Foresite</span>
                                                    <span className="px-1.5 py-0.5 rounded-full bg-primary/10 text-[6px] font-bold text-primary uppercase">Target</span>
                                                </div>
                                                <div className="text-[7px] font-bold uppercase tracking-[0.2em] text-primary/60">Agentic & Contextual</div>
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Slide>

                {/* 7. Comprehensive Competitive Analysis Matrix - Refined Deep Dive */}
                <Slide className="bg-muted/[0.01]">
                    <div className="flex flex-col h-full w-full">
                        {/* Direct Detailed Matrix View - Now Full Screen */}
                        <div className="flex-grow flex flex-col min-h-0">
                            <div className="flex-grow flex flex-col border-b border-border/10 bg-background/40 backdrop-blur-3xl overflow-hidden shadow-none relative">
                                <div className="absolute top-0 left-0 px-8 py-6 bg-background/95 backdrop-blur z-20 border-b border-border/10 w-full flex justify-between items-center transition-all duration-300">
                                    <div className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60">Competitive Landscape: Agentic vs. Legacy Decomposition</div>
                                </div>

                                <div className="flex-grow overflow-auto custom-scrollbar-visible mt-[64px] bg-background/60 border border-border/10 rounded-lg">
                                    <table className="w-full text-left border-collapse min-w-[1600px]">
                                        <thead>
                                            <tr className="border-b border-border/10 bg-muted/[0.04]">
                                                <th className="sticky left-0 bg-background/95 backdrop-blur z-30 p-8 w-[200px] border-r border-border/10">
                                                    <div className="text-[11px] font-black uppercase tracking-widest text-primary/60">Comparative Metric</div>
                                                </th>
                                                {[
                                                    { name: "Qualtrics", type: "Legacy" },
                                                    { name: "UserTesting", type: "Panel" },
                                                    { name: "Maze", type: "Panel" },
                                                    { name: "Dovetail", type: "Repo" },
                                                    { name: "Strella", type: "AI Mod" },
                                                    { name: "Listen Labs", type: "AI Mod" },
                                                    { name: "Outset.ai", type: "AI Mod" },
                                                    { name: "Metaforms", type: "Auto-Ops" },
                                                    { name: "Sprig", type: "Product" },
                                                    { name: "Hotjar", type: "Behavior" },
                                                    { name: "Foresite", type: "Agentic", highlight: true },
                                                ].map((comp, i) => (
                                                    <th key={i} className={cn(
                                                        "p-6 min-w-[160px] align-bottom border-r border-border/5",
                                                        comp.highlight ? "bg-primary/[0.05] border-r-primary/10" : ""
                                                    )}>
                                                        <div className={cn(
                                                            "text-xl font-black tracking-tighter mb-1",
                                                            comp.highlight ? "text-primary italic scale-110 origin-left" : "text-foreground"
                                                        )}>{comp.name}</div>
                                                        <span className="text-[9px] uppercase tracking-widest font-black opacity-30">{comp.type}</span>
                                                    </th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-border/5 text-[11px] font-medium">
                                            {[
                                                {
                                                    metric: "Revenue / Scale",
                                                    desc: "Market maturity",
                                                    vals: ["$1.5B Revenue", "$250M Est.", "Series B (~$40M)", "Series A (~$20M)", "Series A ($14M)", "Series B ($69M)", "Series B ($30M)", "Series A ($10M)", "Series B (~$40M)", "$50M+ ARR", "Pre-Seed (New)"]
                                                },
                                                {
                                                    metric: "Primary Cost",
                                                    desc: "Target entry point",
                                                    vals: ["$100k+ / yr", "$40k+ / yr", "$15k+ / yr", "$15/user/mo", "$1/min", "Usage Only", "$10k / seat / yr", "Custom Repo", "$175+/mo", "$79+/mo", "$10/seat"]
                                                },
                                                {
                                                    metric: "Core Action",
                                                    desc: "Functional value",
                                                    vals: ["Static Survey", "Video Recording", "Prototype Test", "Insight Vault", "Voice Interview", "Voice Interview", "Survey Mod.", "Ops Automaton", "Micro-Survey", "Visual Heatmap", "Strategic Reasoner"]
                                                },
                                                {
                                                    metric: "Context Ingestion",
                                                    desc: "Data awareness",
                                                    vals: ["Zero", "Screener only", "Project-specific", "Manual Imports", "Single Session", "Single Session", "Single Session", "Fixed Schema", "Event Triggers", "DOM Clicks", "Live Org-Context Sync"]
                                                },
                                                {
                                                    metric: "Setup Velocity",
                                                    desc: "Speed to first insight",
                                                    vals: ["Weeks (Services)", "Days (Logistics)", "Days (Designers)", "Ongoing (Archival)", "Hours", "Hours", "Minutes", "Days (Coding)", "Instant (Live)", "Instant (Live)", "<10 Minutes"]
                                                },
                                                {
                                                    metric: "Logic Layer",
                                                    desc: "Intelligence depth",
                                                    vals: ["Manual", "Human Review", "Basic Stats", "Categorization", "Simple Adaptive", "Simple Adaptive", "LLM-Wrapper", "Procedural", "Trigger Logic", "Heatmap Overlay", "Autonomous Goal-Reasoning"]
                                                },
                                                {
                                                    metric: "Key Limitation",
                                                    desc: "Critical weakness",
                                                    vals: ["Services Heavy", "Participant Lag", "Surface Level", "Manual Maintenance", "High Latency", "No Multi-Session", "Non-Conversational", "Service Dependent", "Shallow Signals", "Missing 'Why'", "Execution Density"]
                                                },
                                            ].map((row, i) => (
                                                <tr key={i} className={cn(
                                                    "group hover:bg-muted/[0.08] transition-colors",
                                                    i % 2 === 0 ? "bg-muted/[0.06]" : "bg-transparent"
                                                )}>
                                                    <td className={cn(
                                                        "sticky left-0 backdrop-blur-sm z-10 p-6 border-r border-border/10",
                                                        i % 2 === 0 ? "bg-muted/[0.06]" : "bg-background/95"
                                                    )}>
                                                        <div className="font-black text-foreground uppercase tracking-tight text-[10px]">{row.metric}</div>
                                                        <div className="text-[8px] text-muted-foreground/40 uppercase tracking-widest mt-1 font-bold">{row.desc}</div>
                                                    </td>
                                                    {row.vals.map((val, j) => (
                                                        <td key={j} className={cn(
                                                            "p-6 leading-relaxed border-r border-border/5 last:border-0",
                                                            j === 10
                                                                ? "text-primary font-bold bg-primary/[0.05] border-r-primary/10"
                                                                : "text-muted-foreground/70"
                                                        )}>
                                                            {val}
                                                        </td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </Slide>

                {/* 8. Economics */}
                <Slide>
                    <div className="flex flex-col h-full w-full py-2">
                        <SlideHeader
                            eyebrow="Business Model"
                            title="SaaS + Compute Economies"
                            subtitle="High-margin recurring revenue paired with scalable consumption-based usage."
                        />
                        <div className="grid lg:grid-cols-2 gap-8 items-stretch flex-grow">

                            <div className="flex-grow p-6 rounded-[2rem] bg-primary/[0.03] border border-primary/10 relative overflow-hidden group flex flex-col">
                                <div className="absolute top-0 right-0 p-5 text-right">
                                    <div className="text-2xl font-black tracking-tighter text-primary">$10<span className="text-[10px] text-primary/40 font-bold ml-1">/seat</span></div>
                                    <div className="text-[7px] font-bold text-primary/40 uppercase tracking-widest mt-1">Monthly Subscription</div>
                                </div>
                                <div className="text-[9px] font-black uppercase tracking-[0.3em] text-primary/40 mb-4">Access Control</div>
                                <h3 className="text-2xl font-black mb-3 tracking-tighter">Seat Infrastructure</h3>
                                <p className="text-sm text-muted-foreground/60 font-light leading-relaxed mb-6 max-w-sm">
                                    Includes <span className="text-primary font-bold">$10 in monthly credits</span> per seat. Designed to scale research literacy across the entire organization.
                                </p>

                                <div className="space-y-2">
                                    {['Institutional Memory', 'Role-Based Access', 'Data Sovereignty'].map((feature) => (
                                        <div key={feature} className="flex items-center gap-2">
                                            <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                                            <span className="text-[11px] font-bold tracking-tight text-muted-foreground/80">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-auto pt-5 border-t border-primary/5">
                                    <div className="text-[8px] font-black text-primary/30 uppercase tracking-widest italic font-serif">"The Operating System for Institutional Context"</div>
                                </div>
                            </div>

                            {/* Right Column: Consumption Engine */}
                            <div className="p-6 rounded-[2rem] bg-muted/[0.03] border border-border/5 relative overflow-hidden flex flex-col justify-center">
                                <div className="text-[9px] font-black uppercase tracking-[0.3em] text-muted-foreground/30 mb-4">Performance Engine</div>
                                <h3 className="text-2xl font-black mb-6 tracking-tighter">Usage-Based Growth</h3>

                                <div className="space-y-3">
                                    <div className="p-5 rounded-[1.2rem] bg-background/50 border border-border/5 flex items-center justify-between group hover:border-primary/20 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
                                                <Mic className="h-4 w-4 text-primary" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold">Voice Interviews</div>
                                                <div className="text-[8px] text-muted-foreground/40 font-medium uppercase tracking-wider">High-Fidelity Dialogue</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xl font-black tracking-tighter text-primary">$0.50<span className="text-[9px] text-primary/40 font-bold ml-1">/min</span></div>
                                        </div>
                                    </div>

                                    <div className="p-5 rounded-[1.2rem] bg-background/50 border border-border/5 flex items-center justify-between group hover:border-emerald-500/20 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="h-9 w-9 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                                <Target className="h-4 w-4 text-emerald-500" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold">Usability Testing</div>
                                                <div className="text-[8px] text-muted-foreground/40 font-medium uppercase tracking-wider">Per session minute</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xl font-black tracking-tighter text-emerald-500">$1.00<span className="text-[9px] text-emerald-500/40 font-bold ml-1">/min</span></div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6 p-5 rounded-xl bg-muted/[0.05] border border-border/5 relative overflow-hidden group hover:bg-muted/[0.08] transition-all">
                                    <div className="flex justify-between items-center mb-2">
                                        <div className="text-[8px] font-black text-muted-foreground/40 uppercase tracking-widest">Global Scaling</div>
                                        <div className="px-2 py-0.5 rounded-full bg-primary/10 text-[7px] font-black text-primary uppercase">Org-Level</div>
                                    </div>
                                    <div className="text-xs font-bold mb-1">Bulk Credit Reserves</div>
                                    <p className="text-[10px] text-muted-foreground/60 italic leading-relaxed">
                                        Enterprise teams purchase shared credit pools for population-scale simulations, usability audits, and strategic thematic mapping.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Slide>

                {/* 9. The Strategic Roadmap - Phases of Intelligence */}
                <Slide className="bg-gradient-to-b from-background to-primary/[0.01]">
                    <div className="flex flex-col h-full lg:py-12">
                        <SlideHeader
                            eyebrow="The Roadmap"
                            title="Phases of Intelligence."
                            subtitle="Moving from one-off interviews to continuous, population-scale simulation."
                        />

                        {/* 3-Phase Roadmap with integrated activities */}
                        <div className="flex-grow grid md:grid-cols-3 gap-10 w-full max-w-7xl mx-auto items-stretch">
                            {[
                                {
                                    phase: "Phase 1: Present",
                                    title: "Agentic Interviews",
                                    desc: "Foundational & Usability research. Voice interviews, screen-aware testing, and activities like card sorting.",
                                    icon: Mic,
                                    status: "Active"
                                },
                                {
                                    phase: "Phase 2",
                                    title: "Synthetic Panels",
                                    desc: "Simulating population response at scale via high-fidelity digital twins and predictive behavioral models.",
                                    icon: Users,
                                    status: "In Development"
                                },
                                {
                                    phase: "Phase 3",
                                    title: "Always-On Engine",
                                    desc: "Continuous autonomous research loops integrated directly into product touchpoints and CRMs.",
                                    icon: Zap,
                                    status: "Vision"
                                },
                            ].map((item, i) => (
                                <div key={i} className="relative p-10 rounded-[3rem] bg-muted/[0.15] border border-border/20 flex flex-col items-center text-center group transition-colors hover:bg-muted/[0.2]">
                                    <div className="w-16 h-16 rounded-[1.5rem] flex items-center justify-center mb-8 bg-primary/10 text-primary">
                                        <item.icon className="h-8 w-8" />
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/40 mb-4">{item.phase}</span>
                                    <h3 className="text-3xl font-bold mb-4 tracking-tight">{item.title}</h3>
                                    <p className="text-base text-muted-foreground/80 font-light leading-relaxed mb-8">{item.desc}</p>

                                    <div className="mt-auto">
                                        <span className="px-4 py-1.5 rounded-full bg-background/50 text-[9px] font-bold uppercase tracking-widest text-muted-foreground/50 border border-border/5">
                                            {item.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Slide>

                {/* 10. Market Opportunity */}
                <Slide>
                    <div className="flex flex-col h-full lg:py-6 overflow-hidden">
                        <SlideHeader
                            eyebrow="Market Opportunity"
                            title="Unlocking the $140 Billion Market."
                            subtitle="A strategic analysis of the Global Data & Insights economy and the addressable landscape for Foresite."
                        />

                        <div className="flex-grow grid lg:grid-cols-[1.1fr,1.3fr] gap-12 items-center mt-6 min-h-0">
                            {/* Left: Industry Breakdown & Growth */}
                            <div className="space-y-6 flex flex-col justify-center h-full">
                                <div className="p-8 rounded-[2.5rem] bg-muted/[0.03] border border-border/5 relative overflow-hidden">
                                    <div className="text-[9px] font-black uppercase tracking-[0.3em] text-primary/40 mb-6">Industry Landscape</div>
                                    <h4 className="text-xl font-bold mb-6">Total Market: $140 Billion</h4>

                                    <div className="space-y-4">
                                        {[
                                            { label: "Tech-Enabled Research (ResTech)", value: "$62B", color: "bg-primary", pct: "44%" },
                                            { label: "Traditional Service Agencies", value: "$45B", color: "bg-primary/40", pct: "32%" },
                                            { label: "Reporting & Consulting", value: "$33B", color: "bg-primary/10", pct: "24%" },
                                        ].map((item, i) => (
                                            <div key={i} className="space-y-1.5">
                                                <div className="flex justify-between text-xs font-medium">
                                                    <span className="text-muted-foreground/80">{item.label}</span>
                                                    <span className="font-bold">{item.value}</span>
                                                </div>
                                                <div className="h-1.5 w-full bg-muted/10 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        whileInView={{ width: item.pct }}
                                                        transition={{ duration: 1, delay: i * 0.1 }}
                                                        className={cn("h-full rounded-full", item.color)}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-6 text-[8px] text-muted-foreground/40 font-bold uppercase tracking-widest italic">Global Data, Analytics & Insights Industry (2025 Estimates)</div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="p-8 rounded-[2.5rem] bg-emerald-500/[0.03] border border-emerald-500/10 transition-colors hover:bg-emerald-500/[0.05]">
                                        <div className="text-[9px] font-bold text-emerald-500/60 uppercase tracking-widest mb-2">ResTech Growth</div>
                                        <div className="text-4xl font-black text-emerald-500 tracking-tighter">~15% <span className="text-sm">CAGR</span></div>
                                        <div className="text-[10px] font-medium text-emerald-500/40 mt-2 uppercase tracking-tight">High-Growth Segment</div>
                                    </div>
                                    <div className="p-8 rounded-[2.5rem] bg-muted/[0.03] border border-border/5 transition-colors hover:bg-muted/[0.05]">
                                        <div className="text-[9px] font-bold text-muted-foreground/40 uppercase tracking-widest mb-2">Traditional Growth</div>
                                        <div className="text-4xl font-black text-muted-foreground/40 tracking-tighter">~3% <span className="text-sm">CAGR</span></div>
                                        <div className="text-[10px] font-medium text-muted-foreground/20 mt-2 uppercase tracking-tight">Stagnant Service Logic</div>
                                    </div>
                                </div>
                            </div>

                            {/* Right: TAM/SAM/SOM Technical Sizing - Shared Right Tangent Alignment */}
                            <div className="relative h-full w-full flex items-center justify-end">
                                <div className="relative w-full max-w-[480px] aspect-square flex items-center justify-end">
                                    {/* TAM Circle (Base Visibility) */}
                                    <div className="w-full aspect-square rounded-full border-2 border-border/30 bg-muted/[0.03] relative shadow-[0_0_120px_rgba(0,0,0,0.01)] transition-all">
                                        <div className="absolute top-10 left-10 text-left z-10">
                                            <div className="text-[10px] font-black text-muted-foreground/30 uppercase tracking-[0.5em] mb-1">TAM</div>
                                            <div className="text-3xl font-black tracking-tighter text-muted-foreground/40">$140B</div>
                                        </div>

                                        {/* SAM Circle (Nested and Right-Aligned Tangent) */}
                                        <div className="w-[75%] aspect-square rounded-full border-2 border-primary/20 bg-primary/[0.03] absolute right-0 top-1/2 -translate-y-1/2 shadow-[0_0_80px_rgba(var(--primary-rgb),0.02)] transition-all">
                                            <div className="absolute top-8 left-8 text-left z-10">
                                                <div className="text-[10px] font-black text-primary/30 uppercase tracking-[0.5em] mb-1">SAM</div>
                                                <div className="text-2xl font-black tracking-tighter text-primary/50">$62B</div>
                                            </div>

                                            {/* SOM Circle (The Target - Right-Aligned Tangent) */}
                                            <div className="w-[55%] aspect-square rounded-full bg-primary absolute right-0 top-1/2 -translate-y-1/2 shadow-[0_40px_120px_rgba(var(--primary-rgb),0.3)] flex flex-col items-center justify-center p-10 text-center ring-[12px] ring-background/50 backdrop-blur-2xl z-20 overflow-hidden">
                                                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
                                                <div className="text-[10px] font-black text-white/50 uppercase tracking-[0.4em] mb-2">SOM</div>
                                                <div className="text-5xl font-black tracking-tighter text-white italic leading-none">$6.5B</div>
                                                <div className="text-xs font-bold text-white/40 mt-4 uppercase tracking-widest leading-none">Predictive AI</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Slide>

                {/* 11. Team */}
                <Slide>
                    <div className="flex flex-col h-full w-full py-2">
                        <SlideHeader
                            eyebrow="The Team"
                            title="Where Insight Meets Intelligence"
                            subtitle="We aren't building a tool; we are building the team we never had."
                        />

                        <div className="grid lg:grid-cols-2 gap-8 items-stretch flex-grow">
                            {/* Mehul Chaudhary */}
                            <div className="p-8 rounded-[2.5rem] bg-muted/[0.04] relative overflow-hidden flex flex-col">
                                <div className="absolute top-0 right-0 p-8">
                                    <div className="h-24 w-24 rounded-full bg-muted/10 flex items-center justify-center overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 ring-4 ring-background shadow-xl">
                                        <img
                                            src="https://media.licdn.com/dms/image/v2/D5603AQGd9V_FiYOhKA/profile-displayphoto-scale_400_400/B56ZtqUEiuLAAg-/0/1767015207960?e=1770249600&v=beta&t=7o89mt5_KZdDjztQiptMMV0aSj6jt-kn32rRJL_1gpM"
                                            alt="Mehul Chaudhary"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>
                                <div className="mb-6">
                                    <h3 className="text-3xl font-black tracking-tighter mb-1">Mehul Chaudhary</h3>
                                    <p className="text-sm font-bold text-primary italic">Co-Founder & CEO / Product, Design & Sales</p>
                                </div>

                                <div className="space-y-6 flex-grow">
                                    <div className="space-y-3">
                                        <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/30">Professional Background</div>
                                        <div className="flex flex-wrap gap-2">
                                            {['Indihood', 'Swiggy', 'Flipkart', 'Uber', 'Amazon'].map(exp => (
                                                <span key={exp} className="px-3 py-1 rounded-full bg-muted/[0.05] border border-border/5 text-[10px] font-bold text-muted-foreground/60">ex-{exp}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/30">Focus</div>
                                        <p className="text-sm text-muted-foreground/80 leading-relaxed font-medium">
                                            Leading product vision, design philosophy, and go-to-market strategy. Focused on building serendipitous experiences through deep user understanding and strategic market positioning.
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-auto pt-6 border-t border-primary/5 flex justify-between items-center">
                                    <div className="text-[10px] font-black text-primary/40 uppercase tracking-widest">IIT Guwahati (Design)</div>
                                </div>
                            </div>

                            {/* Abhishek Soni */}
                            <div className="p-8 rounded-[2.5rem] bg-muted/[0.04] relative overflow-hidden flex flex-col">
                                <div className="absolute top-0 right-0 p-8">
                                    <div className="h-24 w-24 rounded-full bg-muted/10 flex items-center justify-center overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 ring-4 ring-background shadow-xl">
                                        <img
                                            src="https://media.licdn.com/dms/image/v2/D5603AQFjLE5cGRqz7Q/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1691245446037?e=1770249600&v=beta&t=WbhBQJ-rBNzYMECPPjQg5aT7yvIi1xxTM17eBOX_nsM"
                                            alt="Abhishek Soni"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>
                                <div className="mb-6">
                                    <h3 className="text-3xl font-black tracking-tighter mb-1">Abhishek Soni</h3>
                                    <p className="text-sm font-bold text-primary italic">Co-Founder & CTO / AI Engineering</p>
                                </div>

                                <div className="space-y-6 flex-grow">
                                    <div className="space-y-3">
                                        <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/30">Technical Pedigree</div>
                                        <div className="flex flex-wrap gap-2">
                                            {['Goldman Sachs', 'Premji Invest', 'Bridgetown Research'].map(exp => (
                                                <span key={exp} className="px-3 py-1 rounded-full bg-muted/[0.05] border border-border/5 text-[10px] font-bold text-muted-foreground/60">ex-{exp}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/30">Domain</div>
                                        <p className="text-sm text-muted-foreground/80 leading-relaxed font-medium">
                                            Architecting the AI reasoning core and distributed systems. Scaling complex thematic mapping and population-scale simulations.
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-auto pt-6 border-t border-border/5 flex justify-between items-center">
                                    <div className="text-[10px] font-black text-primary/40 uppercase tracking-widest">IIT Kanpur (CSE)</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Slide>

                {/* 12. Final Ask */}
                <Slide className="bg-gradient-to-t from-primary/[0.03] via-background to-background">
                    <div className="flex flex-col items-center justify-center text-center h-full">
                        <h2 className="text-7xl md:text-9xl font-black tracking-tighter mb-16 italic bg-gradient-to-br from-foreground to-foreground/60 bg-clip-text text-transparent">Let's Build It.</h2>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
                            <Button size="lg" className="h-16 px-10 rounded-[1.5rem] text-lg font-bold bg-primary hover:scale-[1.05] transition-all shadow-lg" asChild>
                                <a href="mailto:mehul@theforesite.com">Get in Touch</a>
                            </Button>
                            <Button size="lg" variant="outline" className="h-16 px-10 rounded-[1.5rem] text-lg font-bold hover:bg-muted/[0.05] border-2" asChild>
                                <Link href="/">Learn More</Link>
                            </Button>
                        </div>
                        <p className="text-sm text-muted-foreground/60 mb-2">mehul@theforesite.com</p>
                        <p className="mt-16 text-[10px] font-bold uppercase tracking-[0.5em] text-muted-foreground/30">Proprietary & Confidential · Foresite AI</p>
                    </div>
                </Slide>
            </div >

            {/* Navigation Arrows */}
            < div className="absolute bottom-8 right-8 flex gap-3 z-50" >
                <Button
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 rounded-2xl border-border/10 hover:bg-muted/5 group"
                    onClick={() => scrollToSlide(Math.max(0, currentSlide - 1))}
                    disabled={currentSlide === 0}
                >
                    <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                </Button>
                <Button
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 rounded-2xl border-border/10 bg-primary/5 hover:bg-primary/10 text-primary border-primary/20 group"
                    onClick={() => scrollToSlide(Math.min(totalSlides - 1, currentSlide + 1))}
                    disabled={currentSlide === totalSlides - 1}
                >
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
            </div >

            {/* Hide standard layout components if they bleed in */}
            < style jsx global > {`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .custom-scrollbar-visible::-webkit-scrollbar {
          display: block;
          width: 6px;
          height: 6px;
        }
        .custom-scrollbar-visible::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.02);
          border-radius: 10px;
        }
        .custom-scrollbar-visible::-webkit-scrollbar-thumb {
          background: rgba(var(--primary-rgb), 0.2);
          border-radius: 10px;
          transition: background 0.2s;
        }
        .custom-scrollbar-visible::-webkit-scrollbar-thumb:hover {
          background: rgba(var(--primary-rgb), 0.4);
        }
      `}</style >
        </main >
    );
}