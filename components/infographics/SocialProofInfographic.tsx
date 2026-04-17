"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { User, Play } from 'lucide-react';
import { ProjectThemeColors } from '../../theme';

interface SocialProofInfographicProps {
  theme: ProjectThemeColors;
}

export const SocialProofInfographic: React.FC<SocialProofInfographicProps> = ({ theme }) => {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="h-[300px] w-full" />;

  return (
    <div className="w-full relative flex items-center justify-between gap-4 font-sans py-8 overflow-visible mt-6">
      
      {/* Left Side: Light Mode Laptop */}
      <motion.div 
        className="w-1/2 flex justify-end relative"
        initial={{ x: -20, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="relative w-full max-w-[240px]">
          {/* Laptop Screen */}
          <div className="w-full aspect-[16/10] bg-slate-200 rounded-t-xl overflow-hidden flex flex-col relative px-2 pt-2">
            
            {/* Top Bar (Browser/Youtube style) */}
            <div className="w-full h-4 bg-white/50 rounded-t-sm flex items-center px-1.5 gap-1 shrink-0 mb-1">
               <div className="w-1.5 h-1.5 rounded-full bg-red-400"></div>
               <div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div>
               <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
            </div>

            {/* Video Area */}
            <div className="flex-1 bg-white rounded-t-sm relative flex flex-col items-center justify-center p-2 mb-2">
                <div className="w-full h-full bg-slate-50 flex flex-col items-center justify-center">
                   <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                     <Play className="w-3 h-3 text-white fill-white ml-0.5" />
                   </div>
                   {/* Stock Chart Line */}
                   <svg className="absolute inset-0 w-full h-full opacity-40 mix-blend-multiply pointer-events-none" viewBox="0 0 100 50">
                      <motion.path 
                        d="M 10 40 L 30 20 L 50 25 L 70 10 L 90 15" 
                        fill="none" 
                        stroke={theme.primary} 
                        strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                      />
                   </svg>
                </div>
            </div>
          </div>
          
          {/* Laptop Base */}
          <div className="w-[110%] -ml-[5%] h-2.5 bg-slate-300 rounded-b-lg rounded-t-sm" />
        </div>
      </motion.div>

      {/* Right Side: Two People Talking */}
      <motion.div 
        className="w-1/2 flex items-center justify-start relative gap-3 md:gap-6"
        initial={{ x: 20, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
          {/* Person 1 (Influencer/Friend) */}
          <div className="flex flex-col items-center relative z-10">
             <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-slate-200 flex items-center justify-center z-10 text-slate-400 relative">
                <User className="w-5 h-5 md:w-6 md:h-6" />
             </div>
             <div className="w-12 h-14 md:w-14 md:h-16 rounded-t-3xl bg-slate-100 mt-1 relative z-10" />
             
             {/* Speech Bubble from Person 1 */}
             <motion.div 
               className="absolute -top-12 left-4 md:left-8 bg-slate-100 p-2.5 rounded-2xl rounded-bl-sm min-w-[100px] z-20"
               initial={{ scale: 0, opacity: 0 }}
               whileInView={{ scale: 1, opacity: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.4, delay: 0.8 }}
             >
                <div className="text-[9px] font-bold text-slate-400 mb-0.5 uppercase tracking-tight">Friend</div>
                <div className="text-[11px] font-semibold text-slate-700 leading-tight">
                  "Buy RELIANCE!"
                </div>
             </motion.div>
          </div>

          {/* Person 2 (User) */}
          <div className="flex flex-col items-center relative z-0 mt-6 md:mt-10">
             <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-slate-200 flex items-center justify-center z-0 text-slate-400">
                <User className="w-5 h-5 md:w-6 md:h-6" />
             </div>
             <div className="w-12 h-14 md:w-14 md:h-16 rounded-t-3xl bg-slate-100 mt-1" />
             
             {/* Speech Bubble from Person 2 */}
             <motion.div 
               className="absolute -top-4 right-4 md:right-8 bg-teal-50 p-2 rounded-2xl rounded-br-sm z-20 whitespace-nowrap"
               initial={{ scale: 0, opacity: 0 }}
               whileInView={{ scale: 1, opacity: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.4, delay: 1.4 }}
               style={{ color: theme.primary }}
             >
                <div className="text-[11px] font-bold flex items-center gap-1">
                   ✓ Trusted
                </div>
             </motion.div>
          </div>
      </motion.div>
      
    </div>
  );
}
