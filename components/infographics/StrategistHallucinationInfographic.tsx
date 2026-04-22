"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ProjectThemeColors } from '../../theme';

interface StrategistHallucinationInfographicProps {
  theme: ProjectThemeColors;
}

export const StrategistHallucinationInfographic: React.FC<StrategistHallucinationInfographicProps> = ({ theme }) => {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="h-[400px] w-full" />;

  return (
    <div className="w-full relative flex justify-center items-start overflow-visible font-sans pt-10 perspective-[2000px]">
      <svg width="100%" height="auto" viewBox="0 0 500 300" className="drop-shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] max-w-full">
        {/* Robot shadow */}
        <ellipse cx="200" cy="270" rx="90" ry="6" fill="#000000" opacity="0.1" />
        
        {/* Bubble */}
        <motion.g 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 1 }}
        >
            <circle cx="280" cy="70" r="50" fill="url(#bubbleGrad)" stroke="#ffffff" strokeWidth="2" opacity="0.9"/>
            <circle cx="265" cy="50" r="12" fill="#ffffff" opacity="0.6"/>
            
            <circle cx="225" cy="140" r="10" fill="url(#bubbleGrad)" stroke="#ffffff" />
            <circle cx="205" cy="165" r="5" fill="url(#bubbleGrad)" stroke="#ffffff" />
            <circle cx="195" cy="180" r="3" fill="url(#bubbleGrad)" stroke="#ffffff" />
        </motion.g>

        {/* Robot Head Unit */}
        <g transform="translate(80, 80)">
          
          {/* Antenna */}
          <line x1="45" y1="0" x2="35" y2="-40" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          <circle cx="35" cy="-40" r="6" fill="#cbd5e1" />
          
          {/* Background Inner Tech */}
          <path d="M 0 50 Q 0 -10 65 -10 L 95 -10 Q 145 -10 145 70 L 145 120 Q 145 160 120 160 L 30 160 Q 0 160 0 130 Z" fill="#64748b" />

          {/* Main Face Plate Left */}
          <path d="M 0 50 Q 0 -10 65 -10 L 80 -10 L 80 160 L 30 160 Q 0 160 0 130 Z" fill="url(#metalGrad)" />
          
          {/* Main Face Plate Right */}
          <path d="M 80 -10 L 95 -10 Q 145 -10 145 70 L 145 110 Q 145 140 120 150 L 120 160 L 80 160 Z" fill="url(#metalGrad2)" />
          
          {/* Jaw / Chin details removed */}


          {/* Rivets removed */}


          {/* Side Ear Mechanism */}
          <circle cx="5" cy="85" r="35" fill="#94a3b8" stroke="#475569" strokeWidth="4" />
          <circle cx="5" cy="85" r="22" fill="url(#metalGrad)" stroke="#64748b" strokeWidth="2" />
          <circle cx="5" cy="85" r="8" fill="#475569" />

          {/* Left Eye Container */}
          <circle cx="85" cy="70" r="16" fill="#334155" />
          {/* Left Eye Lens */}
          <circle cx="85" cy="70" r="10" fill="url(#eyeGrad)" />
          <circle cx="83" cy="68" r="3" fill="#ffffff" opacity="0.6"/>

          {/* Right Eye Container */}
          <circle cx="130" cy="65" r="14" fill="#334155" />
          {/* Right Eye Lens */}
          <circle cx="130" cy="65" r="8" fill="url(#eyeGrad)" />
          <circle cx="128" cy="63" r="2" fill="#ffffff" opacity="0.6"/>

          {/* Neck Base */}
          <rect x="50" y="160" width="50" height="25" fill="#475569" rx="4" />
          <rect x="45" y="180" width="60" height="12" fill="#334155" rx="3" />

          {/* Pinocchio Wooden Nose growing out */}
          {/* Starts from around (115, 85) */}
          <motion.path 
            d="M 110 95 Q 260 85 410 65 L 410 58 Q 260 70 110 80 Z" 
            fill="url(#woodGrad)"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 40, damping: 12, delay: 0.5 }}
            style={{ originX: 0, originY: 0.5, transformBox: "fill-box" }}
          />
          {/* Nose joint shadow */}
          <ellipse cx="111" cy="88" rx="8" ry="14" fill="#334155" opacity="0.3" transform="rotate(-5 111 88)" />
          
        </g>
        
        <defs>
          <linearGradient id="metalGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="50%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
          <linearGradient id="metalGrad2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#cbd5e1" />
            <stop offset="60%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>
          <linearGradient id="woodGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="50%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <radialGradient id="eyeGrad" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#5eeadd" />
            <stop offset="100%" stopColor="#0f766e" />
          </radialGradient>
          <radialGradient id="bubbleGrad" cx="30%" cy="30%" r="70%">
             <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9"/>
             <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.2"/>
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}
