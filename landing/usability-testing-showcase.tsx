"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { UsabilitySetupIllustration } from "./usability-setup-illustration";
import { MobileUsabilitySetupIllustration } from "./mobile-usability-setup-illustration";
import { MobileUsabilityInterviewIllustration } from "./mobile-usability-interview-illustration";
import { UsabilityInterviewIllustration } from "./usability-interview-illustration";
import { UsabilityReportIllustration } from "./usability-report-illustration";
import { MobileUsabilityReportIllustration } from "./mobile-usability-report-illustration";
import { Sparkles, Layers, MessageSquareMore, ClipboardCheck, ArrowRight, ChevronRight, Play } from "lucide-react";

export function UsabilityTestingShowcase() {
    const [activeStep, setActiveStep] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    const steps = [
        {
            title: "Creating Research Plan & Tasks",
            label: "Step 01",
            description: "AI agents scan and understand design files to create a dedicated research plan with questions and tasks.",
            icon: Layers,
            color: "blue",
            duration: 8500,
            component: UsabilitySetupIllustration
        },
        {
            title: "Autonomous Interviewing",
            label: "Step 02",
            description: "Interview Agent acts like a staff researcher with real-time intelligence of what's happening.",
            icon: MessageSquareMore,
            color: "purple",
            duration: 14000,
            component: UsabilityInterviewIllustration
        },
        {
            title: "Cognitive Analysis",
            label: "Step 03",
            description: "Comprehensive reporting with both qualitative and quantitative insights, stats, and design-level recommendations.",
            icon: ClipboardCheck,
            color: "indigo",
            duration: 8000,
            component: UsabilityReportIllustration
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
        setIsAutoPlaying(true); // Keep auto-playing but reset timer implicitly via key change/state
    };

    return (
        <section className="relative py-24 lg:py-32 overflow-hidden bg-background">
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
                        Agentic Usability Testing.<br />
                        <span className="text-primary italic">Expert-Level Insights.</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-muted-foreground leading-relaxed max-w-2xl"
                    >
                        Conduct high-fidelity usability tests at scale with autonomous AI agents that
                        identify friction, probe intent, and deliver tactical recommendations.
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
                                            : "bg-muted text-muted-foreground"
                                            }`}>
                                            <step.icon className="w-6 h-6" />
                                        </div>
                                        {/* Vertical Line Connector */}
                                        {idx < steps.length - 1 && (
                                            <div className="flex-1 w-px bg-border/40 my-3 group-last:hidden" />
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
                                                <motion.div layoutId="arrow">
                                                    <ChevronRight className="w-4 h-4 text-primary" />
                                                </motion.div>
                                            )}
                                        </h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed max-w-[320px]">
                                            {step.description}
                                        </p>

                                        {/* Progress Indicator Line - Nested within the column */}
                                        {activeStep === idx && (
                                            <div className="mt-6 w-full h-[1px] bg-border/40 relative overflow-hidden">
                                                <motion.div
                                                    key={`${idx}-${activeStep}-${isAutoPlaying}`}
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

                    {/* Interactive Illustration Area - Desktop */}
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
                                    {/* The dynamic component injection */}
                                    {(() => {
                                        const Component = steps[activeStep].component;
                                        return <Component />;
                                    })()}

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
                            <div className="relative overflow-hidden  bg-card/60  p-2 border border-black">
                                {(() => {
                                    if (idx === 0) return <MobileUsabilitySetupIllustration />;
                                    if (idx === 1) return <MobileUsabilityInterviewIllustration />;
                                    if (idx === 2) return <MobileUsabilityReportIllustration />;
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
