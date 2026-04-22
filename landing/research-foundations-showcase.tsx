"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import {
    ContextAgentCard,
    ParallelSessionsCard,
    AffinityAnalysisCard
} from "./agent-cards";
import { Sparkles, Database, Users, ScrollText, ChevronRight, Play } from "lucide-react";

export function ResearchFoundationsShowcase() {
    const [activeStep, setActiveStep] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    const steps = [
        {
            title: "Plan Synthesis",
            label: "Step 01",
            description: "AI agents autonomously aggregate organizational knowledge from Jira tickets to CRM data to generate high-fidelity research plans.",
            icon: Database,
            color: "blue",
            duration: 8000,
            component: ContextAgentCard
        },
        {
            title: "Autonomous Interviews",
            label: "Step 02",
            description: "Interview agent conducts parallel interviews, identifying unmet needs with deep probing.",
            icon: Users,
            color: "purple",
            duration: 9000,
            component: ParallelSessionsCard
        },
        {
            title: "Analysis & Reporting",
            label: "Step 03",
            description: "Agent autonomously synthesizes research streams into expert-level reports and tactical, executive-ready roadmaps.",
            icon: ScrollText,
            color: "indigo",
            duration: 8000,
            component: AffinityAnalysisCard
        }
    ];

    const handleNext = useCallback(() => {
        setActiveStep((prev) => (prev + 1) % steps.length);
    }, [steps.length]);

    useEffect(() => {
        if (!isAutoPlaying) return;

        const currentDuration = steps[activeStep].duration;
        const interval = setInterval(() => {
            handleNext();
        }, currentDuration);

        return () => clearInterval(interval);
    }, [isAutoPlaying, handleNext, activeStep, steps]);

    const handleStepClick = (idx: number) => {
        setActiveStep(idx);
        setIsAutoPlaying(true);
    };

    return (
        <section className="relative py-24 lg:py-32 overflow-hidden bg-muted/20">
            <div className="container px-4 mx-auto relative z-10">

                {/* Header Section */}
                <div className="max-w-5xl mb-16 lg:mb-24 px-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl lg:text-7xl font-black text-foreground tracking-tight leading-[0.95] mb-8"
                    >
                        Foundational Discovery.<br />
                        <span className="text-primary italic">Infinite Context.</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-muted-foreground leading-relaxed max-w-3xl"
                    >
                        Eliminate research silos. Our agents autonomously bridge the gap between
                        raw organizational data and deep human insights in record time.
                    </motion.p>
                </div>

                <div className="hidden lg:grid lg:grid-cols-12 gap-8 lg:gap-12 items-start px-4">
                    {/* Step Navigation - Desktop */}
                    <div className="lg:col-span-5 space-y-6 lg:space-y-8">
                        {steps.map((step, idx) => (
                            <motion.button
                                key={step.title}
                                onClick={() => handleStepClick(idx)}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className={`w-full text-left p-0 transition-all duration-500 group relative ${activeStep === idx
                                    ? "opacity-100"
                                    : "opacity-40 grayscale hover:grayscale-0 hover:opacity-60"
                                    }`}
                            >
                                <div className="flex gap-6 lg:gap-8">
                                    {/* Icon Column */}
                                    <div className="flex flex-col items-center">
                                        <div className={`w-12 h-12  flex items-center justify-center transition-all duration-500 ${activeStep === idx
                                            ? "bg-primary text-primary-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]/20 scale-110"
                                            : "bg-background border border-black text-muted-foreground"
                                            }`}>
                                            <step.icon className="w-6 h-6" />
                                        </div>
                                        {/* Vertical Line Connector */}
                                        {idx < steps.length - 1 && (
                                            <div className="flex-1 w-px bg-border/40 my-3" />
                                        )}
                                    </div>

                                    {/* Content Column */}
                                    <div className="flex-1 pt-1 pb-4">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.2em]">{step.label}</span>
                                        </div>
                                        <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                                            {step.title}
                                            {activeStep === idx && (
                                                <motion.div layoutId="foundations-arrow">
                                                    <ChevronRight className="w-4 h-4 text-primary" />
                                                </motion.div>
                                            )}
                                        </h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed max-w-[340px]">
                                            {step.description}
                                        </p>

                                        {/* Progress Indicator */}
                                        {activeStep === idx && (
                                            <div className="mt-6 w-full h-[1px] bg-border/40 relative overflow-hidden">
                                                <motion.div
                                                    key={`foundations-${idx}-${activeStep}-${isAutoPlaying}`}
                                                    initial={{ width: "0%" }}
                                                    animate={{ width: isAutoPlaying ? "100%" : "0%" }}
                                                    transition={{ duration: steps[idx].duration / 1000, ease: "linear" }}
                                                    className="absolute inset-0 bg-primary"
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.button>
                        ))}
                    </div>

                    {/* Illustration Area - Desktop */}
                    <div className="lg:col-span-7 relative">
                        <div className="max-w-[800px] mx-auto lg:mt-2">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeStep}
                                    initial={{ opacity: 0, x: 20, scale: 0.98 }}
                                    animate={{ opacity: 1, x: 0, scale: 1 }}
                                    exit={{ opacity: 0, x: -20, scale: 0.98 }}
                                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                    className="w-full relative"
                                >
                                    <div className="relative overflow-hidden  bg-card/60  p-4 lg:p-8 border border-black">
                                        {(() => {
                                            const Component = steps[activeStep].component;
                                            return <Component />;
                                        })()}
                                    </div>

                                </motion.div>
                            </AnimatePresence>

                        </div>
                    </div>
                </div>

                {/* Mobile Layout - Vertical Sequence */}
                <div className="flex lg:hidden flex-col gap-16 px-4">
                    {steps.map((step, idx) => (
                        <div key={step.title} className="flex flex-col gap-8">
                            {/* Step Text */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10  bg-primary text-primary-foreground flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]/20">
                                        <step.icon className="w-5 h-5" />
                                    </div>
                                    <span className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.2em]">{step.label}</span>
                                </div>
                                <h3 className="text-2xl font-bold">{step.title}</h3>
                                <p className="text-base text-muted-foreground leading-relaxed">
                                    {step.description}
                                </p>
                            </div>

                            {/* Step Illustration */}
                            <div className="relative overflow-hidden  bg-card/60  p-3 border border-black">
                                {(() => {
                                    const Component = step.component;
                                    return <Component />;
                                })()}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
