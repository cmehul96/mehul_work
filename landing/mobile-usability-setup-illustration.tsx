"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Layout, CheckCircle2, FileText, MessageSquare, Search, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { ForesightMascot } from "@/components/ui/foresight-mascot";

export function MobileUsabilitySetupIllustration() {
    const [stage, setStage] = useState(0); // 0: Screen Extraction, 1: AI Logic Generation
    const [scannedScreens, setScannedScreens] = useState<number>(0);

    useEffect(() => {
        let isMounted = true;

        const cycle = async () => {
            if (!isMounted) return;

            // Stage 0: Screen Extraction
            setStage(0);
            setScannedScreens(0);
            for (let i = 1; i <= 3; i++) {
                await new Promise(r => setTimeout(r, 600));
                if (!isMounted) return;
                setScannedScreens(i);
            }
            await new Promise(r => setTimeout(r, 1000));
            if (!isMounted) return;

            // Stage 1: AI Logic Generation
            setStage(1);
            await new Promise(r => setTimeout(r, 4500));
            if (!isMounted) return;

            cycle();
        };

        cycle();
        return () => { isMounted = false; };
    }, []);

    return (
        <div className="relative w-full aspect-square min-h-[500px] flex items-center justify-center p-4 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,hsl(var(--primary)/0.03)_0%,transparent_70%)]" />

            <div className="relative w-full h-full flex flex-col items-center justify-center gap-4 scale-100 mx-auto">

                {/* Figma Status Badge */}
                <motion.div
                    className="flex items-center gap-2.5 px-3.5 py-1.5 bg-background/60 border border-primary/20 rounded-full backdrop-blur-md shadow-sm"
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_hsl(var(--primary))]" />
                    <div className="flex items-center gap-2">
                        <span className="text-[9px] font-bold text-primary tracking-widest uppercase">Figma Link Connected</span>
                        <div className="w-px h-3 bg-primary/20" />
                        <span className="text-[8px] font-medium text-muted-foreground/60 font-mono">figma.com/file/genesis...</span>
                    </div>
                </motion.div>

                <div className="flex-1 w-full flex flex-col gap-6 items-center justify-center">

                    {/* Phone Stack Area */}
                    <div className="relative w-full h-[200px] flex items-center justify-center">
                        <div className="relative w-[130px] h-[200px]">
                            <AnimatePresence>
                                {[0, 1, 2].map((i) => (
                                    i < scannedScreens && (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, scale: 0.8, x: 20, y: 30 }}
                                            animate={{
                                                opacity: 1,
                                                scale: 1,
                                                x: i * 12,
                                                y: i * 8,
                                                zIndex: 10 + i,
                                                filter: stage === 1 ? 'grayscale(0.5) opacity(0.2)' : 'none'
                                            }}
                                            exit={{ opacity: 0, scale: 0.8 }}
                                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                            className="absolute inset-0 bg-background border border-border/60 rounded-[28px] overflow-hidden"
                                        >
                                            {/* Phone UI elements */}
                                            <div className="absolute top-0 inset-x-0 h-6 border-b border-border/40 flex items-center px-3 justify-between bg-muted/5 backdrop-blur-sm">
                                                <div className="w-10 h-1.5 bg-muted/20 rounded-full mx-auto" />
                                            </div>

                                            <div className="p-3 pt-9 space-y-3">
                                                {/* Mock UI Patterns */}
                                                <div className="h-7 w-full bg-primary/5 rounded-xl border border-primary/10 flex items-center px-2 shadow-sm">
                                                    <div className="w-3 h-3 rounded-full bg-primary/20 mr-2 flex items-center justify-center">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                                                    </div>
                                                    <div className="h-1.5 w-1/2 bg-primary/10 rounded" />
                                                </div>

                                                <div className="space-y-2.5">
                                                    {[1, 2, 3].map(item => (
                                                        <div key={item} className="h-12 w-full bg-muted/5 rounded-[16px] border border-border/30 p-2.5 flex items-center gap-3">
                                                            <div className="w-7 h-7 rounded-lg bg-muted/10 shrink-0 shadow-inner" />
                                                            <div className="space-y-1.5 flex-1">
                                                                <div className="h-1.5 w-full bg-muted/10 rounded" />
                                                                <div className="h-1 w-2/3 bg-muted/5 rounded" />
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* AI Scan Overlay */}
                                            {stage === 0 && i === scannedScreens - 1 && (
                                                <motion.div
                                                    className="absolute inset-0 bg-primary/5 z-20 pointer-events-none"
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                >
                                                    <motion.div
                                                        className="absolute top-0 inset-x-0 h-[2px] bg-primary shadow-[0_0_15px_hsl(var(--primary))]"
                                                        animate={{ top: ['0%', '100%', '0%'] }}
                                                        transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                                                    />
                                                </motion.div>
                                            )}
                                        </motion.div>
                                    )
                                ))}
                            </AnimatePresence>

                            {/* Status Overlay */}
                            <motion.div
                                className="absolute -bottom-6 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-background/95 backdrop-blur-md border border-primary/20 rounded-full z-[60] shadow-xl flex items-center gap-2.5"
                                animate={{ y: [0, -3, 0] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <Search className="w-3 h-3 text-primary" />
                                <span className="text-[7.5px] font-black text-primary uppercase tracking-widest whitespace-nowrap">
                                    {stage === 0 ? `DEEP_SCAN: ${scannedScreens}/3` : 'APP_MAP_COMPLETE'}
                                </span>
                            </motion.div>
                        </div>
                    </div>

                    {/* Synthesis Result Area */}
                    <div className="w-full h-[160px] flex items-center justify-center relative mt-2">
                        <AnimatePresence mode="wait">
                            {stage === 1 ? (
                                <motion.div
                                    key="synthesis"
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="w-full max-w-[280px] flex flex-col items-center gap-5"
                                >
                                    <div className="flex flex-col items-center gap-3">
                                        <ForesightMascot isVisible={true} isThinking={true} size="md" />
                                        <div className="text-center">
                                            <div className="text-[10px] font-black text-primary tracking-[0.2em] uppercase">Generating Protocol</div>
                                            <div className="text-[8px] text-muted-foreground/60 italic font-medium mt-0.5">Synthesizing interaction flows...</div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3 w-full">
                                        <motion.div
                                            className="bg-primary/5 border border-primary/10 p-3 rounded-2xl flex flex-col items-center justify-center gap-2 group transition-all"
                                            initial={{ scale: 0.9, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            transition={{ delay: 0.4 }}
                                        >
                                            <FileText className="w-4 h-4 text-primary" />
                                            <span className="text-[8px] font-bold text-foreground tracking-tight">Mobile Tasks</span>
                                            <CheckCircle2 className="w-3 h-3 text-primary shadow-sm" />
                                        </motion.div>

                                        <motion.div
                                            className="bg-muted/5 border border-border/40 p-3 rounded-2xl flex flex-col items-center justify-center gap-2"
                                            initial={{ scale: 0.9, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            transition={{ delay: 0.6 }}
                                        >
                                            <MessageSquare className="w-4 h-4 text-primary/60" />
                                            <span className="text-[8px] font-bold text-foreground tracking-tight">Probing Logic</span>
                                            <CheckCircle2 className="w-3 h-3 text-primary shadow-sm" />
                                        </motion.div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="idle"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="flex flex-col items-center gap-3.5"
                                >
                                    <div className="relative">
                                        <div className="w-14 h-14 rounded-2xl bg-primary/5 border border-dashed border-primary/20 flex items-center justify-center shadow-inner">
                                            <Layout className="w-7 h-7 text-primary/20" />
                                        </div>
                                        <motion.div
                                            className="absolute -top-1.5 -right-1.5 p-1.5 bg-background rounded-full border border-border/40 shadow-sm"
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                                        >
                                            <Sparkles className="w-3 h-3 text-primary/40" />
                                        </motion.div>
                                    </div>
                                    <div className="text-center">
                                        <span className="text-[9px] font-black uppercase tracking-[0.3em] text-primary/30">Analyzing Nodes</span>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                </div>
            </div>
        </div>
    );
}
