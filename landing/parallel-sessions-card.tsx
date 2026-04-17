"use client";

import { motion } from "framer-motion";
import { ForesightMascot } from "@/components/ui/foresight-mascot";
import { User, MessageCircle } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

export function ParallelSessionsCard() {
  const isMobile = useIsMobile();
  // Advanced audio waveform visualization
  const AudioWaveform = ({
    delay = 0,
    isActive = true
  }: {
    delay?: number;
    isActive?: boolean;
  }) => {
    const bars = [3, 8, 5, 12, 7, 10, 4, 9, 6, 11, 5, 8];

    return (
      <div className="flex items-center justify-center gap-1 h-12 px-3">
        {bars.map((height, i) => (
          <motion.div
            key={i}
            className="w-0.5 rounded-full bg-gradient-to-t from-primary/40 to-primary"
            style={{ height: `${height * 1.5}px` }}
            animate={isActive ? {
              scaleY: [1, 1.8, 0.6, 1.4, 1],
              opacity: [0.5, 1, 0.7, 1, 0.5],
            } : {
              scaleY: 0.3,
              opacity: 0.3,
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: delay + i * 0.08,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    );
  };

  // Floating message bubbles
  const MessageBubble = ({
    delay = 0,
    direction = "up"
  }: {
    delay?: number;
    direction?: "up" | "down";
  }) => {
    return (
      <motion.div
        className="absolute"
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: [0, 1, 1, 0],
          scale: [0, 1, 1, 0.8],
          y: direction === "up" ? [0, -40] : [0, 40],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          delay: delay,
          ease: "easeOut"
        }}
      >
        <div className="bg-primary/20 backdrop-blur-sm rounded-2xl p-2 border border-primary/30">
          <MessageCircle className="w-3 h-3 text-primary" />
        </div>
      </motion.div>
    );
  };

  // Session card component
  const SessionCard = ({
    userName,
    delay,
    isThinking = false
  }: {
    userName: string;
    delay: number;
    isThinking?: boolean;
  }) => {
    return (
      <motion.div
        className="relative flex flex-col items-center gap-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Agent Card with enhanced styling */}
        <motion.div
          className="relative group"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.3 }}
        >
          {/* Main card */}
          <div className={`relative bg-card/50 backdrop-blur-sm rounded-3xl ${isMobile ? 'p-2' : 'p-5'}`}>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-3xl opacity-50" />
            <div className="relative">
              <ForesightMascot
                isVisible={true}
                isSpeaking={!isThinking}
                isThinking={isThinking}
                size={isMobile ? "sm" : "md"}
              />
            </div>
          </div>

          {/* Floating message bubbles around agent */}
          <MessageBubble delay={delay} direction="up" />
          <MessageBubble delay={delay + 1.2} direction="up" />
        </motion.div>

        {/* Audio waveform connection */}
        <div className="my-2">
          <AudioWaveform delay={delay} isActive={!isThinking} />
        </div>

        {/* User Card with enhanced styling */}
        <motion.div
          className="relative group"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.3 }}
        >
          {/* Main card */}
          <div className="relative bg-transparent backdrop-blur-sm rounded-xl px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="relative">
                {/* Animated ring */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-primary/10"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.2, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <div className={`relative ${isMobile ? 'w-6 h-6' : 'w-10 h-10'} rounded-full bg-gradient-to-br from-primary/20 via-primary/10 to-primary/5 flex items-center justify-center`}>
                  <User className={`${isMobile ? 'w-3 h-3' : 'w-5 h-5'} text-primary`} />
                </div>
              </div>
              <div className={isMobile ? 'min-w-0' : ''}>
                <div className={`${isMobile ? 'text-[8px]' : 'text-xs'} font-semibold text-foreground truncate`}>{userName}</div>
                <div className={`${isMobile ? 'text-[7px]' : 'text-[10px]'} text-muted-foreground flex items-center gap-1 mt-0.5`}>
                  <motion.div
                    className="w-1.5 h-1.5 rounded-full bg-green-500"
                    animate={{
                      opacity: [1, 0.5, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  />
                  Active
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  return (
    <div className={`relative w-full h-full ${isMobile ? 'min-h-[350px] py-4' : 'min-h-[500px]'} flex items-center justify-center px-4`}>
      {/* Animated background grid */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)] opacity-20" />
      </div>

      {/* Main content grid */}
      <div className={`relative grid grid-cols-3 ${isMobile ? 'gap-1 scale-[1.05]' : 'gap-20'} w-full max-w-7xl`}>
        <SessionCard userName="User A" delay={0} />
        <SessionCard userName="User B" delay={0.2} isThinking={true} />
        <SessionCard userName="User C" delay={0.4} />
      </div>

      {/* Connecting lines between sessions (subtle) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
        <defs>
          <linearGradient id="lineGradientHorizontal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lineGradientVertical" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Always use horizontal lines as sessions are now parallel on all screens */}
        <>
          <motion.line
            x1={isMobile ? "25%" : "33%"}
            y1="50%"
            x2="50%"
            y2="50%"
            stroke="url(#lineGradientHorizontal)"
            strokeWidth="2"
            strokeDasharray="5,5"
            animate={{
              strokeDashoffset: [0, -10],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <motion.line
            x1="50%"
            y1="50%"
            x2={isMobile ? "75%" : "67%"}
            y2="50%"
            stroke="url(#lineGradientHorizontal)"
            strokeWidth="2"
            strokeDasharray="5,5"
            animate={{
              strokeDashoffset: [0, -10],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
              delay: 0.5
            }}
          />
        </>
      </svg>
    </div>
  );
}
