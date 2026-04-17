"use client";

import { motion } from "framer-motion";
import { ForesightMascot } from "@/components/ui/foresight-mascot";
import { Users, Globe, Zap, Microchip } from "lucide-react";
import { cn } from "@/lib/utils";

export function SyntheticPanelsIllustration() {
    const panels = [
        { name: "Gen Z Techies", code: "Z-T", delay: 0, x: "70%", y: "25%", icon: Zap, color: "text-blue-500", floatDuration: 4 },
        { name: "Global HR Leads", code: "HR-L", delay: 0.5, x: "75%", y: "70%", icon: Users, color: "text-purple-500", floatDuration: 5 },
        { name: "SaaS Founders", code: "SF-01", delay: 1, x: "25%", y: "65%", icon: Microchip, color: "text-indigo-500", floatDuration: 4.5 },
        { name: "Retail Buyers", code: "RB-NX", delay: 1.5, x: "20%", y: "30%", icon: Globe, color: "text-emerald-500", floatDuration: 5.5 },
    ];

    return (
        <div className="relative w-full aspect-square max-w-[600px] flex items-center justify-center overflow-visible">
            {/* Background Grid - Very faint ambient effect */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.03)_0%,transparent_70%)] pointer-events-none" />

            {/* Ambient Orbital Rings - Very subtle now without hub */}
            <div className="absolute inset-0 border border-primary/[0.02] rounded-full scale-[1.1]" />
            <div className="absolute inset-16 border border-primary/[0.01] rounded-full" />

            {/* Floating Persona Nodes */}
            {panels.map((panel, idx) => (
                <motion.div
                    key={panel.name}
                    className="absolute z-40 transform -translate-x-1/2 -translate-y-1/2"
                    style={{
                        left: panel.x,
                        top: panel.y,
                    }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                        y: [0, -15, 0],
                        x: [0, 10, 0]
                    }}
                    transition={{
                        opacity: { duration: 1, delay: panel.delay },
                        scale: { duration: 1, delay: panel.delay },
                        y: {
                            duration: panel.floatDuration,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: panel.delay
                        },
                        x: {
                            duration: panel.floatDuration * 1.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: panel.delay
                        }
                    }}
                >
                    <div className="flex flex-col items-center gap-4 group">
                        {/* Persona Card */}
                        <motion.div
                            className="w-24 h-24 rounded-[2rem] bg-background border border-primary/10 flex flex-col items-center justify-center gap-1 transition-colors hover:border-primary/30"
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className={cn("mb-1", panel.color)}>
                                <panel.icon className="w-5 h-5 opacity-60" />
                            </div>
                            <div className="scale-[0.65]">
                                <ForesightMascot isVisible={true} isSpeaking={idx % 2 === 0} size="sm" />
                            </div>
                            <div className="text-[9px] font-black text-primary/30 tracking-tighter mt-1">{panel.code}</div>

                            {/* Active Point */}
                            <div className="absolute top-3 right-3 flex items-center gap-1">
                                <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
                            </div>
                        </motion.div>

                        {/* Label */}
                        <div className="flex flex-col items-center">
                            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-foreground">
                                {panel.name}
                            </span>
                            <span className="text-[8px] font-bold text-muted-foreground/20 uppercase tracking-[0.1em] mt-1">
                                Synthetic Persona
                            </span>
                        </div>
                    </div>
                </motion.div>
            ))}

            {/* Subtle background text or elements to fill space since hub is gone */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none opacity-[0.03]">
                <div className="text-[120px] font-black tracking-tighter uppercase leading-none select-none">
                    SYNTHETIC
                </div>
            </div>
        </div>
    );
}
