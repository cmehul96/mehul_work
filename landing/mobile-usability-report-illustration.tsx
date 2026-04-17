"use client";

import { motion } from "framer-motion";
import {
    Activity,
    AlertCircle,
    MessageSquareQuote,
    MousePointer2,
    Target,
    Timer,
    TrendingUp,
    Zap
} from "lucide-react";

export function MobileUsabilityReportIllustration() {
    return (
        <div className="relative w-full aspect-square min-h-[500px] flex items-center justify-center p-4 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.03)_0%,transparent_70%)]" />

            <div className="relative w-full h-full flex flex-col items-center justify-center gap-6">

                {/* 1. Metrics Cards (Stacked on top) */}
                <div className="w-full max-w-[280px] grid grid-cols-2 gap-3">
                    <div className="p-3 bg-primary/10 rounded-xl space-y-1.5 border border-primary/10">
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
                    <div className="p-3 bg-muted/20 rounded-xl space-y-1.5 border border-border/20">
                        <div className="flex items-center justify-between">
                            <span className="text-[7px] font-bold text-muted-foreground uppercase tracking-widest">Time</span>
                            <Timer className="w-2.5 h-2.5 text-primary/60" />
                        </div>
                        <div className="text-lg font-black text-foreground">1m 48s</div>
                        <div className="text-[7px] font-bold text-green-500 uppercase">Optimum</div>
                    </div>
                </div>

                {/* 2. Mobile Mockup with Heatmap */}
                <div className="relative w-full max-w-[200px] aspect-[9/18] bg-background border border-border/40 rounded-[32px] overflow-hidden shadow-lg shadow-black/5">

                    {/* Status Bar */}
                    <div className="absolute top-0 inset-x-0 h-8 flex items-center justify-center bg-background/80 backdrop-blur-md z-20 border-b border-border/20">
                        <div className="w-12 h-3.5 bg-primary/10 rounded-full" />
                    </div>

                    {/* App Content Area */}
                    <div className="absolute inset-0 pt-10 px-4 pb-24 overflow-hidden bg-muted/5 flex flex-col gap-4">

                        {/* Mock App UI */}
                        <div className="h-7 w-full bg-muted/40 rounded-lg border border-border/40 shrink-0" />

                        <div className="space-y-2 shrink-0">
                            <div className="h-3 w-32 bg-muted/60 rounded" />
                            <div className="h-2 w-20 bg-muted/40 rounded" />
                        </div>

                        <div className="grid grid-cols-2 gap-3 pt-1">
                            <div className="h-20 bg-muted/40 rounded-xl border border-border/20" />
                            <div className="h-20 bg-muted/40 rounded-xl border border-border/20" />
                            <div className="h-20 bg-muted/40 rounded-xl border border-border/20" />
                            <div className="h-20 bg-muted/40 rounded-xl border border-border/20" />
                        </div>

                        {/* Heatmap Overlay Layer */}
                        <div className="absolute inset-0 z-10 pointer-events-none">
                            {/* Dead Click Hotspots (Red) */}
                            <motion.div
                                className="absolute top-[160px] left-[20%] w-8 h-8 rounded-full bg-red-500/15 border border-red-500/20 flex items-center justify-center"
                                animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.6, 0.3] }}
                                transition={{ duration: 3, repeat: Infinity }}
                            >
                                <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.4)]" />
                            </motion.div>

                            {/* Navigation Click Hotspots (Primary) */}
                            <motion.div
                                className="absolute bottom-[40px] left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center"
                                animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.8, 0.4] }}
                                transition={{ duration: 2.5, repeat: Infinity }}
                            >
                                <div className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_12px_hsla(var(--primary)/0.6)]" />
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* 3. Insight Card (Bottom) */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="w-full max-w-[280px] p-3 bg-primary/5 border border-primary/10 rounded-xl flex items-start gap-3 backdrop-blur-sm"
                >
                    <div className="mt-0.5 w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <MessageSquareQuote className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <p className="text-[10px] text-foreground/80 font-medium italic leading-relaxed flex-1">
                        "Core layout structure verified as highly intuitive."
                    </p>
                </motion.div>

            </div>
        </div>
    );
}
