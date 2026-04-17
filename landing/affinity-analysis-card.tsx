"use client";

import { motion } from "framer-motion";
import { ForesightMascot } from "@/components/ui/foresight-mascot";
import { Lightbulb, Users, TrendingUp, AlertCircle } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

export function AffinityAnalysisCard() {
  const isMobile = useIsMobile();
  // Canvas sections with their positions and themes - responsive positioning
  const canvases = [
    {
      id: "insights",
      label: "Key Insights",
      icon: Lightbulb,
      position: { top: "5%", left: "5%" },
      mobilePosition: { top: "8%", left: "4%" },
      color: "bg-primary/5"
    },
    {
      id: "behaviors",
      label: "User Behaviors",
      icon: Users,
      position: { top: "5%", right: "5%" },
      mobilePosition: { top: "8%", right: "4%" },
      color: "bg-primary/5"
    },
    {
      id: "opportunities",
      label: "Opportunities",
      icon: TrendingUp,
      position: { bottom: "5%", left: "5%" },
      mobilePosition: { bottom: "8%", left: "4%" },
      color: "bg-primary/5"
    },
    {
      id: "pain-points",
      label: "Pain Points",
      icon: AlertCircle,
      position: { bottom: "5%", right: "5%" },
      mobilePosition: { bottom: "8%", right: "4%" },
      color: "bg-primary/5"
    },
  ];

  // Information dots flowing to canvases with L-shaped lines
  const FlowingDots = ({
    targetCanvas,
    delay,
    canvasIndex
  }: {
    targetCanvas: typeof canvases[0];
    delay: number;
    canvasIndex: number;
  }) => {
    // Determine the path direction based on canvas position
    const isTop = !!targetCanvas.position.top;
    const isLeft = !!targetCanvas.position.left;

    // Offset each line from center to prevent merging
    const offsetX = canvasIndex === 0 ? -1.5 : canvasIndex === 1 ? 1.5 : canvasIndex === 2 ? -1.5 : 1.5;
    const offsetY = canvasIndex < 2 ? -1.5 : 1.5;

    // Calculate precise L-shaped path with reduced height
    let path = "";
    let cornerX = 0, cornerY = 0, endX = 0, endY = 0;

    if (isTop && isLeft) {
      // Top-left: go up first, then left (reduced height from 15 to 22)
      cornerX = 50 + offsetX;
      cornerY = 22;
      endX = 19;
      endY = 22;
      path = `M ${50 + offsetX} ${50 + offsetY} L ${cornerX} ${cornerY} L ${endX} ${endY}`;
    } else if (isTop && !isLeft) {
      // Top-right: go up first, then right (reduced height from 15 to 22)
      cornerX = 50 + offsetX;
      cornerY = 22;
      endX = 81;
      endY = 22;
      path = `M ${50 + offsetX} ${50 + offsetY} L ${cornerX} ${cornerY} L ${endX} ${endY}`;
    } else if (!isTop && isLeft) {
      // Bottom-left: go down first, then left (reduced height from 85 to 78)
      cornerX = 50 + offsetX;
      cornerY = 78;
      endX = 19;
      endY = 78;
      path = `M ${50 + offsetX} ${50 + offsetY} L ${cornerX} ${cornerY} L ${endX} ${endY}`;
    } else {
      // Bottom-right: go down first, then right (reduced height from 85 to 78)
      cornerX = 50 + offsetX;
      cornerY = 78;
      endX = 81;
      endY = 78;
      path = `M ${50 + offsetX} ${50 + offsetY} L ${cornerX} ${cornerY} L ${endX} ${endY}`;
    }

    // Calculate path segments for dot animation
    const segment1Length = Math.abs(cornerY - (50 + offsetY));
    const segment2Length = Math.abs(endX - cornerX);
    const totalLength = segment1Length + segment2Length;
    const cornerTime = segment1Length / totalLength;

    return (
      <g>
        {/* L-shaped 1px line - very light */}
        <motion.path
          d={path}
          stroke="hsl(var(--primary))"
          strokeWidth="0.25"
          fill="none"
          opacity="0.15"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.15 }}
          transition={{
            duration: 1.2,
            delay: canvasIndex * 0.15,
            ease: "easeOut"
          }}
        />

        {/* Pulsating glowing photon dots flowing along the path */}
        {[0, 1, 2].map((i) => {
          const dotDelay = delay + i * 1;

          return (
            <g key={i}>
              {/* Single pulsating dot with glow - using primary color */}
              <motion.circle
                cx={50 + offsetX}
                cy={50 + offsetY}
                r="0.6"
                fill="hsl(var(--primary))"
                filter="url(#glow)"
                animate={{
                  cx: [
                    50 + offsetX,
                    cornerX,
                    endX
                  ],
                  cy: [
                    50 + offsetY,
                    cornerY,
                    endY
                  ],
                  opacity: [0, 0.9, 0.9, 0],
                  r: [0.6, 0.8, 0.6, 0.6]
                }}
                transition={{
                  duration: 2.5,
                  delay: dotDelay,
                  repeat: Infinity,
                  ease: "linear",
                  times: [0, cornerTime, 1, 1]
                }}
              />
            </g>
          );
        })}
      </g>
    );
  };

  // Generate sticky notes for each canvas - 4 per canvas
  const stickyNotes = [
    // Key Insights (canvas 0)
    { canvas: canvases[0], text: "Easy to use", chipIndex: 0 },
    { canvas: canvases[0], text: "Fast response", chipIndex: 1 },
    { canvas: canvases[0], text: "Intuitive UI", chipIndex: 2 },
    { canvas: canvases[0], text: "Clear value", chipIndex: 3 },

    // User Behaviors (canvas 1)
    { canvas: canvases[1], text: "Daily usage", chipIndex: 0 },
    { canvas: canvases[1], text: "Mobile first", chipIndex: 1 },
    { canvas: canvases[1], text: "Quick sessions", chipIndex: 2 },
    { canvas: canvases[1], text: "Power users", chipIndex: 3 },

    // Opportunities (canvas 2)
    { canvas: canvases[2], text: "AI features", chipIndex: 0 },
    { canvas: canvases[2], text: "Automation", chipIndex: 1 },
    { canvas: canvases[2], text: "Integration", chipIndex: 2 },
    { canvas: canvases[2], text: "Analytics", chipIndex: 3 },

    // Pain Points (canvas 3)
    { canvas: canvases[3], text: "Slow loading", chipIndex: 0 },
    { canvas: canvases[3], text: "Confusing UI", chipIndex: 1 },
    { canvas: canvases[3], text: "Limited help", chipIndex: 2 },
    { canvas: canvases[3], text: "Bugs", chipIndex: 3 },
  ];

  return (
    <div className="relative w-full h-full min-h-[400px] md:min-h-[500px] flex items-center justify-center p-4 md:p-8">
      {/* Background grid */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)] opacity-20" />
      </div>

      {/* Canvas sections in corners - above lines */}
      {canvases.map((canvas, canvasIndex) => {
        // Get notes for this canvas
        const canvasNotes = stickyNotes.filter(note => note.canvas.id === canvas.id);

        return (
          <motion.div
            key={canvas.id}
            className={`absolute ${isMobile ? 'w-28 h-24' : 'w-32 h-28 md:w-44 md:h-36'} z-10`}
            style={isMobile ? canvas.mobilePosition : canvas.position}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: canvasIndex * 0.1, duration: 0.6 }}
          >
            <div className="relative h-full bg-card/80 backdrop-blur-sm rounded-2xl p-2 md:p-4 overflow-hidden border border-border/50 shadow-sm">
              {/* Canvas header */}
              <div className="flex items-center gap-1 md:gap-2 mb-1 md:mb-2">
                <canvas.icon className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 text-primary/70" />
                <span className="text-[8px] md:text-[10px] font-semibold text-foreground/80">
                  {canvas.label}
                </span>
              </div>

              {/* Collected notes that form from incoming dots - 4 chips per canvas */}
              <div className="space-y-0.5 md:space-y-1">
                {canvasNotes.map((note, noteIndex) => {
                  // Stagger each chip by 0.8s, with 2.5s travel time
                  const chipDelay = 2.5 + (note.chipIndex * 0.8);
                  // Total cycle time: 2.5s (travel) + 3.2s (4 chips * 0.8s) = 5.7s
                  // Add some buffer for the cycle to complete
                  const cycleTime = 6.5;

                  return (
                    <motion.div
                      key={noteIndex}
                      className="bg-primary/15 dark:bg-primary/25 rounded-full px-1.5 md:px-2.5 py-0.5 md:py-1 text-[7px] md:text-[8px] font-medium text-foreground/70"
                      initial={{
                        opacity: 0,
                        scale: 0.3,
                        x: -20,
                        filter: "blur(4px)"
                      }}
                      animate={{
                        opacity: [0, 1, 1, 0],
                        scale: [0.3, 1, 1, 0.3],
                        x: [-20, 0, 0, -20],
                        filter: ["blur(4px)", "blur(0px)", "blur(0px)", "blur(4px)"]
                      }}
                      transition={{
                        delay: chipDelay,
                        duration: cycleTime,
                        ease: "easeOut",
                        repeat: Infinity,
                        repeatDelay: 0,
                        times: [0, 0.1, 0.85, 1]
                      }}
                    >
                      {note.text}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        );
      })}

      {/* Central Agent - above everything */}
      <motion.div
        className={`relative z-20 ${isMobile ? 'scale-75' : ''}`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="relative">
          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 bg-primary/15 dark:bg-primary/25 rounded-full blur-2xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Agent without container */}
          <div className="relative">
            <ForesightMascot
              isVisible={true}
              isThinking={true}
              size="lg"
            />
          </div>
        </div>
      </motion.div>

      {/* L-shaped lines and flowing photon dots - behind canvases */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ zIndex: 1 }}>
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {canvases.map((canvas, index) => (
          <FlowingDots
            key={canvas.id}
            targetCanvas={canvas}
            delay={index * 0.4}
            canvasIndex={index}
          />
        ))}
      </svg>
    </div>
  );
}
