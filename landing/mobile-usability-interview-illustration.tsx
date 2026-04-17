"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ForesightMascot } from "@/components/ui/foresight-mascot";
import { MessageCircle, User, Zap, Sparkles, Mic } from "lucide-react";
import { useEffect, useState } from "react";

export function MobileUsabilityInterviewIllustration() {
    const [activeStage, setActiveStage] = useState(0); // 0: Idle, 1: Dead-tap, 2: Scroll, 3: Transition
    const [aiSpeech, setAiSpeech] = useState("");

    const stages = [
        {
            speech: "Feel free to explore the home screen.",
            isSpeaking: false,
        },
        {
            speech: "What were you trying to achieve by tapping there?",
            isSpeaking: true,
            action: "dead-tap"
        },
        {
            speech: "Are you looking for something specific further down?",
            isSpeaking: true,
            action: "scroll"
        },
        {
            speech: "I see you've reached the dashboard. How does this feel?",
            isSpeaking: true,
            action: "transition"
        }
    ];

    useEffect(() => {
        let isMounted = true;

        const cycle = async () => {
            if (!isMounted) return;

            // Stage 0: Idle
            setActiveStage(0);
            setAiSpeech(stages[0].speech);
            await new Promise(r => setTimeout(r, 2000));
            if (!isMounted) return;

            // Stage 1: Dead-tap
            setActiveStage(1);
            setAiSpeech(stages[1].speech);
            await new Promise(r => setTimeout(r, 3500));
            if (!isMounted) return;

            // Stage 2: Scroll
            setActiveStage(2);
            setAiSpeech(stages[2].speech);
            await new Promise(r => setTimeout(r, 3500));
            if (!isMounted) return;

            // Stage 3: Transition
            setActiveStage(3);
            setAiSpeech(stages[3].speech);
            await new Promise(r => setTimeout(r, 4000));
            if (!isMounted) return;

            cycle();
        };

        cycle();
        return () => { isMounted = false; };
    }, []);

    return (
        <div className="relative w-full aspect-square min-h-[500px] flex items-center justify-center p-4 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.03)_0%,transparent_70%)]" />

            <div className="relative w-full h-full flex flex-col items-center justify-center gap-4">

                {/* AI Interface Overlay (Stacked Card) */}
                <div className="w-full max-w-[240px] bg-background/95 backdrop-blur-xl border border-primary/10 rounded-2xl p-3 flex flex-col gap-2.5 z-30">
                    <div className="flex items-start gap-3">
                        <div className="relative shrink-0 mt-0.5">
                            <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center overflow-visible">
                                <ForesightMascot isVisible={true} isSpeaking={stages[activeStage]?.isSpeaking} size="xs" />
                            </div>
                        </div>

                        <div className="flex-1 space-y-0.5">
                            <div className="flex items-center gap-2">
                                <span className="text-[9px] font-bold text-primary uppercase tracking-wider">AI Moderator</span>
                                {activeStage > 0 && (
                                    <motion.span
                                        initial={{ opacity: 0, x: -5 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className={`text-[8px] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-tight ${activeStage === 1 ? 'bg-red-500/10 text-red-500' :
                                            activeStage === 2 ? 'bg-orange-500/10 text-orange-500' :
                                                'bg-green-500/10 text-green-500'
                                            }`}
                                    >
                                        {activeStage === 1 ? 'UX_GAP' : activeStage === 2 ? 'INTENT' : 'SYNC'}
                                    </motion.span>
                                )}
                            </div>
                            <AnimatePresence mode="wait">
                                <motion.p
                                    key={aiSpeech}
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -5 }}
                                    className="text-[10px] leading-relaxed font-medium text-foreground/80"
                                >
                                    {aiSpeech}
                                </motion.p>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Mobile Screen Mockup */}
                <div className="relative w-full max-w-[240px] aspect-[9/18] bg-background border border-border/40 rounded-[32px] overflow-hidden shadow-lg shadow-black/5">

                    {/* Status Bar */}
                    <div className="absolute top-0 inset-x-0 h-8 flex items-center justify-center bg-background/80 backdrop-blur-md z-20 border-b border-border/20">
                        <div className="w-12 h-3.5 bg-primary/10 rounded-full" />
                    </div>

                    {/* App Content Area */}
                    <div className="absolute inset-0 pt-10 px-4 pb-24 overflow-hidden bg-muted/5">
                        <AnimatePresence mode="wait">
                            {activeStage < 3 ? (
                                <motion.div
                                    key="home-screen"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{
                                        opacity: 1,
                                        x: 0,
                                        y: activeStage === 2 ? -180 : 0 // Deeper Scroll animation
                                    }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.8, ease: "easeInOut" }}
                                    className="flex flex-col gap-4"
                                >
                                    {/* Mock App UI - Home (Copied from Web) */}
                                    <div className="h-24 w-full bg-muted/20 rounded-xl border border-border/40 flex items-center justify-center overflow-hidden relative shrink-0">
                                        <div className="w-full h-full bg-gradient-to-br from-primary/5 to-transparent" />
                                    </div>
                                    <div className="space-y-3 shrink-0">
                                        <div className="h-1.5 w-full bg-muted/40 rounded-full" />
                                        <div className="h-1.5 w-full bg-muted/40 rounded-full" />
                                        <div className="h-1.5 w-2/3 bg-muted/40 rounded-full" />
                                    </div>
                                    {/* Extended content for deep scrolling */}
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="h-24 w-full bg-muted/10 rounded-xl border border-border/10 shrink-0" />
                                    ))}
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="dashboard-screen"
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, ease: "backOut" }}
                                    className="flex flex-col gap-4 h-full"
                                >
                                    {/* Mock App UI - Dashboard (Copied from Web) */}
                                    <div className="h-6 w-3/4 bg-primary/20 rounded-md" />
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="h-20 bg-muted/20 rounded-lg border border-border/40" />
                                        <div className="h-20 bg-muted/20 rounded-lg border border-border/40" />
                                    </div>
                                    <div className="flex-1 bg-muted/10 rounded-xl border border-border/10 p-2">
                                        <div className="h-full w-full bg-gradient-to-t from-primary/5 to-transparent rounded-lg" />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Interaction Highlight Overlay */}
                        <AnimatePresence>
                            {activeStage === 1 && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 1.5 }}
                                    className="absolute top-40 right-8 w-10 h-10 rounded-full border-2 border-red-500/50 bg-red-500/10 flex items-center justify-center z-10"
                                >
                                    <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

            </div>
        </div>
    );
}
