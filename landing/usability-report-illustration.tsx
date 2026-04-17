"use client";

import { motion } from "framer-motion";
import {
    AlertCircle,
    Zap,
    MousePointer2,
    Timer,
    Target,
    MessageSquareQuote,
    Activity,
    TrendingUp
} from "lucide-react";
import { useEffect, useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

export function UsabilityReportIllustration() {
    const isMobile = useIsMobile();
    return (
        <div className={`relative w-full ${isMobile ? 'aspect-[4/5] min-h-[500px]' : 'aspect-[16/10] lg:aspect-[4/3]'} flex items-center justify-center p-4 lg:p-8 bg-card/60 backdrop-blur-sm rounded-[32px] border border-border/40 overflow-hidden`}>
            {/* Background Decor */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,hsl(var(--primary)/0.02)_0%,transparent_80%)]" />

            {/* Background grid overlay */}
            <div className="absolute inset-0 overflow-hidden rounded-[32px]">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)] opacity-20" />
            </div>

            <div className={`relative w-full h-full grid ${isMobile ? 'grid-cols-1 overflow-hidden' : 'lg:grid-cols-12'} gap-6 lg:gap-10 max-w-5xl mx-auto items-start lg:pt-6`}>

                {/* Left: Enhanced Metrics Dashboard (Col 1-5) */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="hidden lg:flex lg:col-span-5 flex-col gap-4"
                >
                    {/* Section Header */}
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 text-primary">
                                <MousePointer2 className="w-4 h-4" />
                            </div>
                            <div className="text-[11px] font-black text-primary tracking-[0.2em] uppercase">Usability Insights</div>
                        </div>
                        <motion.div
                            className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/20"
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <div className="w-1 h-1 rounded-full bg-green-500" />
                            <span className="text-[6px] font-black text-green-500 uppercase tracking-widest">Live Analysis</span>
                        </motion.div>
                    </div>

                    {/* Metrics Grid - More Compact */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 bg-primary/10 rounded-xl space-y-1.5">
                            <div className="flex items-center justify-between">
                                <span className="text-[7px] font-bold text-muted-foreground uppercase tracking-widest">Success Rate</span>
                                <Target className="w-2.5 h-2.5 text-primary/60" />
                            </div>
                            <div className="text-lg font-black text-foreground">94.2%</div>
                            <div className="w-full h-1 bg-muted/20 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-primary"
                                    initial={{ width: 0 }}
                                    animate={{ width: '94.2%' }}
                                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                                />
                            </div>
                        </div>
                        <div className="p-3 bg-muted/20 rounded-xl space-y-1.5">
                            <div className="flex items-center justify-between">
                                <span className="text-[7px] font-bold text-muted-foreground uppercase tracking-widest">Session Time</span>
                                <Timer className="w-2.5 h-2.5 text-primary/60" />
                            </div>
                            <div className="text-lg font-black text-foreground">1m 48s</div>
                            <div className="text-[7px] font-bold text-green-500 uppercase">Optimum</div>
                        </div>
                        <div className="p-3 bg-muted/20 rounded-xl space-y-1.5">
                            <div className="flex items-center justify-between">
                                <span className="text-[7px] font-bold text-muted-foreground uppercase tracking-widest">Avg. Depth</span>
                                <Activity className="w-2.5 h-2.5 text-primary/60" />
                            </div>
                            <div className="text-lg font-black text-foreground">4.8</div>
                            <div className="text-[6px] font-bold text-muted-foreground/40 uppercase">Screens / Session</div>
                        </div>
                        <div className="p-3 bg-primary/10 rounded-xl space-y-1.5">
                            <div className="flex items-center justify-between">
                                <span className="text-[7px] font-bold text-muted-foreground uppercase tracking-widest">Efficiency</span>
                                <Zap className="w-2.5 h-2.5 text-primary/60" />
                            </div>
                            <div className="text-lg font-black text-foreground">88%</div>
                            <div className="text-[6px] font-medium text-green-500 uppercase tracking-widest">Verified Flow</div>
                        </div>
                    </div>

                    {/* Insights/Observations */}
                    <div className="space-y-2 mt-1">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="p-3 bg-red-400/10 rounded-xl flex items-start gap-3"
                        >
                            <div className="mt-0.5 w-5 h-5 rounded bg-red-400/10 flex items-center justify-center flex-shrink-0">
                                <AlertCircle className="w-3 h-3 text-red-500" />
                            </div>
                            <p className="text-[9px] text-foreground/80 font-medium italic leading-snug flex-1">
                                "18% users attempted to tap strictly static labels in navigation."
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1 }}
                            className="p-3 bg-primary/10 rounded-xl flex items-start gap-3"
                        >
                            <div className="mt-0.5 w-5 h-5 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <MessageSquareQuote className="w-3 h-3 text-primary" />
                            </div>
                            <p className="text-[9px] text-foreground/80 font-medium italic leading-snug flex-1">
                                "Core layout structure verified as highly intuitive."
                            </p>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Right: The Mapped Prototype (Col 6-12) */}
                <div className={`${isMobile ? 'col-span-1 scale-[0.8]' : 'col-span-12 lg:col-span-7'} flex flex-col items-center justify-center relative`}>

                    <div className="relative w-full aspect-square max-w-[380px] flex items-center justify-center">
                        {/* The Mobile Mockup - Compact & Shadow-Free */}
                        <div className="relative w-[170px] lg:w-[190px] aspect-[9/16] bg-muted/10 rounded-[32px] lg:rounded-[40px] border-[5px] lg:border-[7px] border-foreground/[0.03] overflow-hidden flex flex-col items-stretch z-20">
                            {/* Modern Notch (Floating Pill) */}
                            <div className="absolute top-1.5 lg:top-2 inset-x-0 flex justify-center z-30">
                                <div className="w-10 lg:w-12 h-0.5 bg-foreground/20 rounded-full" />
                            </div>

                            <div className="flex-1 bg-background flex flex-col overflow-hidden relative">
                                {/* Realistic App UI Skeleton */}
                                <div className="px-4 py-3 space-y-5 opacity-[0.1] grayscale select-none pointer-events-none">
                                    {/* Search Bar */}
                                    <div className="h-7 w-full bg-muted rounded-lg border border-border/40" />

                                    {/* Header Section */}
                                    <div className="space-y-2">
                                        <div className="h-3 w-32 bg-muted rounded" />
                                        <div className="h-2 w-20 bg-muted/60 rounded" />
                                    </div>

                                    {/* Grid Sections */}
                                    <div className="grid grid-cols-2 gap-3 pt-1">
                                        <div className="h-24 bg-muted rounded-xl" />
                                        <div className="h-24 bg-muted rounded-xl" />
                                        <div className="h-24 bg-muted rounded-xl" />
                                        <div className="h-24 bg-muted rounded-xl" />
                                    </div>

                                    {/* Sticky Navigation */}
                                    <div className="h-12 w-full bg-muted rounded-t-xl mt-auto border-t border-border/40 flex justify-around items-center px-4">
                                        <div className="w-5 h-5 bg-muted-foreground/20 rounded" />
                                        <div className="w-5 h-5 bg-muted-foreground/20 rounded" />
                                    </div>
                                </div>

                                {/* Heatmap Overlay Layer */}
                                <div className="absolute inset-0 z-10 pointer-events-none">
                                    {/* Dead Click Hotspots (Red) */}
                                    <motion.div
                                        className="absolute top-[150px] left-[15%] w-9 h-9 rounded-full bg-red-500/15 border border-red-500/20 flex items-center justify-center"
                                        animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.6, 0.3] }}
                                        transition={{ duration: 3, repeat: Infinity }}
                                    >
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.4)]" />
                                    </motion.div>

                                    <motion.div
                                        className="absolute top-[230px] right-[20%] w-7 h-7 rounded-full bg-red-500/15 border border-red-500/20 flex items-center justify-center"
                                        animate={{ scale: [1.2, 1, 1.2], opacity: [0.6, 0.3, 0.6] }}
                                        transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                                    >
                                        <div className="w-1 h-1 rounded-full bg-red-500" />
                                    </motion.div>

                                    {/* Navigation Click Hotspots (Primary) */}
                                    <motion.div
                                        className="absolute bottom-[20px] left-1/4 -translate-x-1/2 w-14 h-14 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center"
                                        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.8, 0.4] }}
                                        transition={{ duration: 2.5, repeat: Infinity }}
                                    >
                                        <div className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_12px_hsla(var(--primary)/0.6)]" />
                                    </motion.div>

                                    <motion.div
                                        className="absolute top-[120px] right-1/4 w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center"
                                        animate={{ scale: [1.1, 1, 1.1], opacity: [0.8, 0.4, 0.8] }}
                                        transition={{ duration: 3.2, repeat: Infinity, delay: 0.3 }}
                                    >
                                        <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_hsla(var(--primary)/0.5)]" />
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Legend Pill */}
                    <div className="mt-6 flex gap-4 px-4 py-2 bg-background/40 border border-border/40 rounded-full">
                        <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                            <span className="text-[7px] font-black text-muted-foreground uppercase tracking-widest">Dead Clicks</span>
                        </div>
                        <div className="w-px h-3 bg-border/60" />
                        <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            <span className="text-[7px] font-black text-muted-foreground uppercase tracking-widest">Navigation Intent</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
