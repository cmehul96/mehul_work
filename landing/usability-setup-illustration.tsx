"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Layout, CheckCircle2, Zap, Search, Sparkles, FileText, MessageSquare, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { ForesightMascot } from "@/components/ui/foresight-mascot";
import { useIsMobile } from "@/hooks/use-mobile";

export function UsabilitySetupIllustration() {
    const isMobile = useIsMobile();
    const [stage, setStage] = useState(0); // 0: Screen Extraction, 1: AI Logic Generation
    const [scannedScreens, setScannedScreens] = useState<number>(0);

    useEffect(() => {
        let isMounted = true;

        const cycle = async () => {
            if (!isMounted) return;

            // Stage 0: Screen Extraction
            setStage(0);
            setScannedScreens(0);
            for (let i = 1; i <= 4; i++) {
                await new Promise(r => setTimeout(r, 600));
                if (!isMounted) return;
                setScannedScreens(i);
            }
            await new Promise(r => setTimeout(r, 1000));
            if (!isMounted) return;

            // Stage 1: AI Logic Generation (Task & Questionnaire)
            setStage(1);
            await new Promise(r => setTimeout(r, 4500));
            if (!isMounted) return;

            cycle();
        };

        cycle();
        return () => { isMounted = false; };
    }, []);

    return (
        <div className={`relative w-full ${isMobile ? 'aspect-square min-h-[450px]' : 'aspect-[16/10] lg:aspect-[4/3]'} flex items-center justify-center p-4 lg:p-10 bg-card/60 backdrop-blur-sm rounded-[32px] border border-border/40 overflow-hidden`}>
            {/* Background Decor */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,hsl(var(--primary)/0.02)_0%,transparent_70%)]" />

            {/* Background grid overlay */}
            <div className="absolute inset-0 overflow-hidden rounded-[32px]">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)] opacity-20" />
            </div>

            <div className={`relative w-full h-full flex flex-col items-center justify-center ${isMobile ? 'gap-4 scale-90' : 'gap-8'} max-w-4xl mx-auto`}>

                {/* TOP: Input Status */}
                <motion.div
                    className="flex items-center gap-3 px-4 py-2 bg-background/40 border border-primary/20 rounded-full backdrop-blur-sm"
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                >
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-[10px] font-bold text-primary tracking-widest uppercase">Figma Link Connected</span>
                    <div className="w-px h-3 bg-primary/20 mx-1" />
                    <span className="text-[10px] font-medium text-foreground/40 font-mono">figma.com/file/genesis_v2...</span>
                </motion.div>

                <div className={`flex-1 w-full grid ${isMobile ? 'grid-cols-1 gap-4' : 'lg:grid-cols-2 gap-12 lg:gap-20'} items-center`}>

                    {/* LEFT: Screen Repository */}
                    <div className="relative h-full flex items-center justify-center min-h-[220px]">
                        <div className="relative w-full max-w-[280px] h-[220px]">
                            <AnimatePresence>
                                {[0, 1, 2, 3].map((i) => (
                                    i < scannedScreens && (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, scale: 0.8, x: 40, y: 20 }}
                                            animate={{
                                                opacity: 1,
                                                scale: 1,
                                                x: i * 15,
                                                y: i * 15,
                                                zIndex: 10 + i,
                                                filter: stage === 1 ? 'grayscale(0.5) opacity(0.3)' : 'none'
                                            }}
                                            exit={{ opacity: 0, scale: 0.8 }}
                                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                            className="absolute inset-0 bg-background/80 rounded-xl overflow-hidden"
                                        >
                                            <div className="absolute top-0 inset-x-0 h-6 bg-muted/20 border-b border-border/40 flex items-center px-2 justify-between">
                                                <div className="flex gap-1">
                                                    <div className="w-1 h-1 rounded-full bg-muted/40" />
                                                    <div className="w-1 h-1 rounded-full bg-muted/40" />
                                                </div>
                                                <span className="text-[6px] font-bold text-muted-foreground/40 uppercase">Screen {i + 1}</span>
                                            </div>
                                            <div className="p-3 pt-8 space-y-2">
                                                <div className="h-1.5 w-3/4 bg-muted/20 rounded" />
                                                <div className="grid grid-cols-2 gap-2">
                                                    <div className="h-12 bg-primary/10 rounded" />
                                                    <div className="h-12 bg-primary/10 rounded" />
                                                </div>
                                                <div className="h-1 w-full bg-muted/10 rounded" />
                                            </div>
                                            {/* AI Scan Overlay */}
                                            {stage === 0 && i === scannedScreens - 1 && (
                                                <motion.div
                                                    className="absolute inset-0 bg-primary/5 z-20"
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                >
                                                    <motion.div
                                                        className="absolute top-0 inset-x-0 h-px bg-primary shadow-[0_0_10px_hsl(var(--primary))]"
                                                        animate={{ top: ['0%', '100%', '0%'] }}
                                                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                                    />
                                                </motion.div>
                                            )}
                                        </motion.div>
                                    )
                                ))}
                            </AnimatePresence>

                            {/* Progress Indicator Card */}
                            <motion.div
                                className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-lg z-[50] flex items-center gap-2"
                                animate={{ y: [0, -2, 0] }}
                            >
                                <Search className="w-3 h-3 text-primary" />
                                <span className="text-[8px] font-black text-primary uppercase tracking-tighter">
                                    {stage === 0 ? `EXTRACTING_SCREENS: ${scannedScreens}/4` : 'STRUCTURE_IDENTIFIED'}
                                </span>
                            </motion.div>
                        </div>
                    </div>

                    {/* RIGHT: AI Logic Area */}
                    <div className="relative h-full flex items-center justify-center min-h-[220px]">
                        <AnimatePresence mode="wait">
                            {stage === 1 ? (
                                <motion.div
                                    key="synthesis"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="w-full max-w-[280px] space-y-4 lg:space-y-6"
                                >
                                    <div className="flex flex-col items-center gap-4">
                                        <ForesightMascot isVisible={true} isSpeaking={false} isThinking={true} size="md" />
                                        <div className="text-center">
                                            <div className="text-[10px] font-bold text-primary tracking-widest uppercase mb-1">Discussion Guide & Tasks</div>
                                            <p className="text-[8px] text-muted-foreground font-medium italic">Building testable scenarios...</p>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <motion.div
                                            className="bg-primary/10 p-2.5 rounded-xl flex items-center gap-3"
                                            initial={{ x: -10, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ delay: 0.5 }}
                                        >
                                            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                                                <FileText className="w-4 h-4" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="text-[9px] font-bold text-foreground">Task Scenarios</div>
                                                <div className="text-[7px] text-muted-foreground">Auto-mapped from user flows</div>
                                            </div>
                                            <CheckCircle2 className="w-3 h-3 text-primary" />
                                        </motion.div>

                                        <motion.div
                                            className="bg-muted/10 p-2.5 rounded-xl flex items-center gap-3"
                                            initial={{ x: -10, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ delay: 0.8 }}
                                        >
                                            <div className="w-8 h-8 rounded-lg bg-muted/20 flex items-center justify-center text-muted-foreground">
                                                <MessageSquare className="w-4 h-4" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="text-[9px] font-bold text-foreground">Discussion Guide</div>
                                                <div className="text-[7px] text-muted-foreground">Contextual probing probes</div>
                                            </div>
                                            <CheckCircle2 className="w-3 h-3 text-primary" />
                                        </motion.div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="idle"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="flex flex-col items-center gap-4 py-8"
                                >
                                    <div className="relative">
                                        <div className="w-14 h-14 rounded-2xl bg-primary/5 border border-dashed border-primary/20 flex items-center justify-center">
                                            <Layout className="w-6 h-6 text-primary/40" />
                                        </div>
                                        <motion.div
                                            className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-background border border-primary/20 flex items-center justify-center"
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                        >
                                            <Sparkles className="w-2 h-2 text-primary" />
                                        </motion.div>
                                    </div>
                                    <div className="text-center space-y-1">
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60">Analyzing Layout</span>
                                        <p className="text-[8px] text-muted-foreground font-medium">Extracting structural nodes...</p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                </div>

                {/* BOTTOM Progress Status */}
                {!isMobile && (
                    <div className="w-full flex justify-center items-center pt-6 border-t border-border/20">
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2">
                                <div className={`w-1.5 h-1.5 rounded-full ${stage === 0 ? 'bg-primary' : 'bg-primary/30'}`} />
                                <span className={`text-[8px] font-bold uppercase tracking-widest ${stage === 0 ? 'text-primary' : 'text-muted-foreground/40'}`}>Extraction</span>
                            </div>
                            <ArrowRight className="w-3 h-3 text-muted-foreground/20" />
                            <div className="flex items-center gap-2">
                                <div className={`w-1.5 h-1.5 rounded-full ${stage === 1 ? 'bg-primary' : 'bg-primary/30'}`} />
                                <span className={`text-[8px] font-bold uppercase tracking-widest ${stage === 1 ? 'text-primary' : 'text-muted-foreground/40'}`}>Task & Questionnaire</span>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}
