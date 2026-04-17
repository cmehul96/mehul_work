"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ForesightMascot } from "@/components/ui/foresight-mascot";
import { MessageCircle, User, Zap, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

export function UsabilityInterviewIllustration() {
    const isMobile = useIsMobile();
    const [activeStage, setActiveStage] = useState(0); // 0: Idle, 1: Dead-tap, 2: Scroll, 3: Transition
    const [interactionPoint, setInteractionPoint] = useState({ x: 50, y: 35 });
    const [aiThought, setAiThought] = useState("");
    const [aiSpeech, setAiSpeech] = useState("");
    const [scrollOffset, setScrollOffset] = useState(0);
    const [currentScreen, setCurrentScreen] = useState("home");

    const stages = [
        {
            thought: "Analyzing user behavior stream...",
            speech: "Feel free to explore the home screen.",
            isSpeaking: false,
        },
        {
            thought: "UX FRICTION: Tap on non-interactive area detected.",
            speech: "What were you trying to achieve by tapping there?",
            isSpeaking: true,
            action: "dead-tap"
        },
        {
            thought: "INTENT: Rapid scroll suggests information gap.",
            speech: "Are you looking for something specific further down?",
            isSpeaking: true,
            action: "scroll"
        },
        {
            thought: "FLOW: Successful transition to dashboard.",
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
            setAiThought(stages[0].thought);
            setAiSpeech(stages[0].speech);
            setCurrentScreen("home");
            setScrollOffset(0);
            await new Promise(r => setTimeout(r, 2000));
            if (!isMounted) return;

            // Stage 1: Non-clickable element tap (Dead-tap)
            setActiveStage(1);
            setInteractionPoint({ x: 70, y: 35 });
            setAiThought(stages[1].thought);
            setAiSpeech(stages[1].speech);
            await new Promise(r => setTimeout(r, 3500));
            if (!isMounted) return;

            // Stage 2: Scroll intent detection - Deeper and smoother
            setActiveStage(2);
            setAiThought(stages[2].thought);
            setAiSpeech(stages[2].speech);
            for (let i = 0; i <= 120; i++) {
                if (!isMounted) return;
                setScrollOffset(i);
                await new Promise(r => setTimeout(r, 12));
            }
            await new Promise(r => setTimeout(r, 2000));
            if (!isMounted) return;

            // Stage 3: Screen transition awareness
            setActiveStage(3);
            setAiThought(stages[3].thought);
            setAiSpeech(stages[3].speech);
            setCurrentScreen("dashboard");
            await new Promise(r => setTimeout(r, 4000));
            if (!isMounted) return;

            cycle();
        };

        cycle();
        return () => { isMounted = false; };
    }, []);

    return (
        <div className={`relative w-full ${isMobile ? 'aspect-[4/5] min-h-[500px]' : 'aspect-[16/10] lg:aspect-[4/3]'} flex items-center justify-center p-4 lg:p-10 bg-card/60 backdrop-blur-sm rounded-[32px] border border-border/40 overflow-hidden`}>
            {/* Background Decor */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.02)_0%,transparent_80%)]" />

            {/* Background grid overlay */}
            <div className="absolute inset-0 overflow-hidden rounded-[32px]">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)] opacity-20" />
            </div>

            <div className={`relative w-full h-full flex items-center justify-between gap-2 lg:gap-8 max-w-5xl mx-auto ${isMobile ? 'scale-[0.8] origin-center' : ''}`}>

                {/* User Side (Left) */}
                <motion.div
                    className="flex flex-col items-center gap-3 lg:gap-4 z-10"
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                >
                    <div className="relative">
                        <div className="w-10 h-10 lg:w-16 lg:h-16 rounded-full bg-gradient-to-br from-muted/20 to-transparent border border-border/40 flex items-center justify-center overflow-hidden">
                            <User className="w-5 h-5 lg:w-8 lg:h-8 text-muted-foreground/60" />
                        </div>
                        <div className="absolute -top-1 -right-1 w-2.5 h-2.5 lg:w-4 lg:h-4 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                            <div className="w-1 h-1 lg:w-1.5 lg:h-1.5 rounded-full bg-green-500/80 animate-pulse" />
                        </div>
                    </div>
                    <div className="px-1.5 lg:px-2 py-0.5 bg-background/60 rounded-full border border-border/40 text-[7px] lg:text-[8px] font-bold text-muted-foreground uppercase tracking-widest">
                        Tester
                    </div>
                </motion.div>

                {/* Mobile Device (Middle) */}
                <div className="relative flex-1 max-w-[140px] lg:max-w-[200px] aspect-[9/18.5] bg-muted/20 rounded-[28px] lg:rounded-[40px] border-[5px] lg:border-[8px] border-foreground/5 overflow-hidden flex flex-col items-stretch">
                    {/* Modern Notch (Floating Pill) */}
                    <div className="absolute top-1.5 lg:top-2 inset-x-0 flex justify-center z-30">
                        <div className="w-8 lg:w-12 h-1 lg:h-1.5 bg-foreground/20 rounded-full backdrop-blur-md" />
                    </div>

                    <div className="flex-1 bg-background/40 flex flex-col relative overflow-hidden">
                        <AnimatePresence mode="wait">
                            {currentScreen === "home" ? (
                                <motion.div
                                    key="home"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1, y: -scrollOffset }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-x-0 top-0 p-3 lg:p-5 flex flex-col gap-3 lg:gap-5"
                                >
                                    <div className="h-4 lg:h-5 w-2/3 bg-muted/40 rounded-md" />
                                    <div className="space-y-4">
                                        <div className="h-24 lg:h-36 w-full bg-muted/20 rounded-xl border border-border/40 flex items-center justify-center overflow-hidden relative">
                                            <div className="w-full h-full bg-gradient-to-br from-primary/5 to-transparent" />
                                        </div>
                                        <div className="space-y-3">
                                            <div className="h-1.5 w-full bg-muted/40 rounded-full" />
                                            <div className="h-1.5 w-full bg-muted/40 rounded-full" />
                                            <div className="h-1.5 w-2/3 bg-muted/40 rounded-full" />
                                        </div>
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="h-24 lg:h-36 w-full bg-muted/10 rounded-xl border border-border/10" />
                                        ))}
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="dashboard"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="absolute inset-0 p-3 lg:p-5 flex flex-col gap-4 lg:gap-5"
                                >
                                    <div className="h-4 lg:h-6 w-3/4 bg-primary/20 rounded-md" />
                                    <div className="grid grid-cols-2 gap-2 lg:gap-3">
                                        <div className="h-16 lg:h-20 bg-muted/20 rounded-lg border border-border/40" />
                                        <div className="h-16 lg:h-20 bg-muted/20 rounded-lg border border-border/40" />
                                    </div>
                                    <div className="flex-1 bg-muted/10 rounded-xl border border-border/10 p-2">
                                        <div className="h-full w-full bg-gradient-to-t from-primary/5 to-transparent rounded-lg" />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Interaction Overlays - Contained within Mobile Frame */}
                        <AnimatePresence>
                            {activeStage === 1 && (
                                <motion.div
                                    key="dead-tap"
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 1.5, opacity: 0 }}
                                    transition={{ duration: 0.4, ease: "backOut" }}
                                    className="absolute z-40 pointer-events-none"
                                    style={{ left: `${interactionPoint.x}%`, top: `${interactionPoint.y}%` }}
                                >
                                    <div className="w-8 h-8 lg:w-10 lg:h-10 -translate-x-1/2 -translate-y-1/2 bg-red-400/20 rounded-full border border-red-400/40" />
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-red-400 rounded-full shadow-[0_0_8px_rgba(248,113,113,0.8)]" />
                                    <div className="absolute top-4 lg:top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-red-500 text-[5px] lg:text-[6px] px-1 py-0.5 rounded font-black uppercase tracking-tighter">
                                        DEAD TAP
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* AI Agent Side (Right) - Constrained Bubbles */}
                <div className="flex flex-col items-center gap-2 lg:gap-4 z-10 w-[120px] lg:w-[200px] h-[340px] lg:h-[420px] justify-center relative">

                    {/* TOP BUBBLE: Internal Thought Node - Narrower */}
                    <div className="w-full min-h-[50px] lg:min-h-[70px] relative">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeStage}
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                className={`absolute bottom-2 inset-x-0 mx-auto max-w-[140px] lg:max-w-[180px] p-2 lg:p-2.5 bg-primary/10 backdrop-blur-md rounded-xl lg:rounded-2xl flex flex-col gap-0.5 shadow-none transition-colors duration-500`}
                            >
                                <div className="flex items-center gap-1">
                                    <Sparkles className={`w-2 h-2 lg:w-2.5 lg:h-2.5 ${activeStage === 1 ? 'text-red-400/60' : 'text-primary'}`} />
                                    <span className={`text-[5px] lg:text-[7px] font-black ${activeStage === 1 ? 'text-red-400/40' : 'text-primary/40'} uppercase tracking-widest`}>REASONING</span>
                                </div>
                                <p className={`text-[7px] lg:text-[9px] font-semibold leading-tight ${activeStage === 1 ? 'text-red-400' : 'text-foreground/70'}`}>
                                    {aiThought}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* AI MASCOT (Middle) */}
                    <motion.div
                        className="relative scale-60 lg:scale-80"
                        animate={{ y: [0, 2, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <ForesightMascot
                            isVisible={true}
                            isSpeaking={stages[activeStage]?.isSpeaking}
                            isThinking={activeStage === 0}
                            size="md"
                        />
                    </motion.div>

                    {/* BOTTOM BUBBLE: User-Facing Speech - Narrower */}
                    <div className="w-full min-h-[60px] lg:min-h-[80px] relative">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeStage}
                                initial={{ opacity: 0, y: -5, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 5, scale: 0.98 }}
                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                className="absolute top-2 inset-x-0 mx-auto max-w-[160px] lg:max-w-[200px] p-2.5 lg:p-3.5 bg-background/95 rounded-xl lg:rounded-2xl flex flex-col gap-1 justify-center shadow-[0_4px_30px_-10px_rgba(var(--primary-rgb),0.1)]"
                            >
                                <div className="flex items-center gap-1.5">
                                    <MessageCircle className="w-2 h-2 lg:w-2.5 lg:h-2.5 text-primary" />
                                    <span className="text-[5px] lg:text-[7px] font-black text-primary/60 uppercase tracking-widest">SPEECH</span>
                                </div>
                                <p className="text-[8px] lg:text-[10px] font-bold text-foreground leading-snug">
                                    {aiSpeech}
                                </p>
                                {(activeStage === 1 || activeStage === 2 || activeStage === 3) && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="flex items-center gap-1 pt-1 lg:pt-1.5 border-t border-border/40"
                                    >
                                        <Zap className={`w-1.5 h-1.5 lg:w-2 lg:h-2 fill-current animate-pulse ${activeStage === 1 ? 'text-red-400' : 'text-primary'}`} />
                                        <span className={`text-[5px] lg:text-[6px] font-black tracking-tighter uppercase whitespace-nowrap ${activeStage === 1 ? 'text-red-400' : 'text-primary'}`}>
                                            {activeStage === 1 ? 'UX_GAP' : activeStage === 2 ? 'INTENT' : 'SYNC'}
                                        </span>
                                    </motion.div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                </div>

            </div>
        </div>
    );
}
