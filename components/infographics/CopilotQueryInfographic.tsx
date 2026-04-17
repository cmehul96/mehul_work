"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MessageSquare } from 'lucide-react';
import { ProjectThemeColors } from '../../theme';

interface CopilotQueryInfographicProps {
  theme: ProjectThemeColors;
}

export const CopilotQueryInfographic: React.FC<CopilotQueryInfographicProps> = ({ theme }) => {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="h-[500px] w-full" />;

  return (
    <div className="w-full relative flex justify-center items-center overflow-visible font-sans perspective-[2000px]">
      
      {/* The Phone */}
      <motion.div 
        className="relative z-10 w-[280px] md:w-[320px] h-[550px] md:h-[600px] rounded-[3rem] bg-slate-200 dark:bg-slate-800 overflow-hidden"
        style={{ borderColor: theme.outlineVariant }}
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        {/* Notch */}
        <div className="absolute top-0 inset-x-0 h-7 flex justify-center z-50 pointer-events-none">
            <div className="w-[120px] h-full bg-slate-200 dark:bg-slate-800 rounded-b-3xl"></div>
        </div>

        {/* Screen */}
        <div className="w-full h-full relative flex flex-col bg-slate-50 dark:bg-slate-900 border-[8px] border-slate-200 dark:border-slate-800 rounded-[3rem] overflow-hidden">
            {/* Header */}
            <div className="pt-12 pb-4 px-6 flex items-center justify-between bg-white dark:bg-slate-950 relative z-20 shrink-0">
                <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5" style={{ color: theme.primary }} />
                    <span className="font-bold text-sm text-slate-800 dark:text-slate-200">Financial Assistant</span>
                </div>
            </div>

            {/* Chat Area */}
            <div className="px-5 py-6 flex flex-col gap-6 flex-1 overflow-hidden relative z-10">
                {/* User Message */}
                <motion.div 
                    className="flex flex-col items-end w-full"
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                >
                    <div className="p-4 rounded-2xl rounded-tr-sm text-[13px] leading-relaxed max-w-[85%] text-white font-medium" style={{ backgroundColor: theme.primary }}>
                        Hey, I'm looking at tech stocks. What exactly is a P/E ratio and why do investors use it?
                    </div>
                </motion.div>

                {/* AI Response */}
                <motion.div 
                    className="flex flex-col items-start w-full"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 1 }}
                >
                    <div className="flex gap-2.5 w-full">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-1 bg-white dark:bg-slate-950" style={{ color: theme.primary }}>
                            <Sparkles className="w-3.5 h-3.5" />
                        </div>
                        <div className="p-4 rounded-2xl rounded-tl-sm text-[13px] leading-relaxed max-w-[85%] bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                            <p className="mb-3">The <strong>P/E (Price-to-Earnings) ratio</strong> is a metric used to value a company.</p>
                            
                            <div className="flex flex-col gap-2 p-3 rounded-xl mb-3 bg-slate-50 dark:bg-slate-900">
                                <div className="flex items-center justify-between text-[11px] font-bold font-mono tracking-widest text-slate-500 dark:text-slate-400">
                                    <span style={{ color: theme.primary }}>PRICE</span>
                                    <span className="opacity-50">÷</span>
                                    <span style={{ color: theme.primary }}>EARNINGS</span>
                                </div>
                            </div>
                            
                            <p className="text-[12px] opacity-80 leading-relaxed text-slate-600 dark:text-slate-400">
                                It tells you what the market is willing to pay today for a stock based on its past or future earnings.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Typing Indicator */}
                <motion.div 
                    className="flex flex-col items-end w-full"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.2, delay: 1.8 }}
                >
                    <div className="px-4 py-3 rounded-2xl rounded-tr-sm bg-white dark:bg-slate-800 flex gap-1.5 items-center">
                        <motion.div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                        <motion.div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                        <motion.div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
                    </div>
                </motion.div>
            </div>
            
            {/* Input Bar Placeholder */}
            <div className="h-20 bg-white dark:bg-slate-950 z-20 flex items-center px-4 shrink-0">
                <div className="w-full h-10 rounded-full bg-slate-50 dark:bg-slate-900 flex items-center px-4 gap-3 text-xs" style={{ color: theme.textColorMuted }}>
                    <MessageSquare className="w-4 h-4 opacity-50" />
                    <span className="opacity-70 font-medium">Message Assistant...</span>
                </div>
            </div>
        </div>
      </motion.div>
    </div>
  );
}
