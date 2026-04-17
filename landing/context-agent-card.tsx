"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ForesightMascot } from "@/components/ui/foresight-mascot";
import {
  Database,
  MessageSquare,
  Headphones,
  BarChart3
} from "lucide-react";

export function ContextAgentCard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [chipCenters, setChipCenters] = useState<
    Array<{ x: number; y: number } | null>
  >([null, null, null, null]);
  const [layoutReady, setLayoutReady] = useState(false);

  // Data source chips with their positions - positioned for optimal stream visibility
  const chips = [
    {
      id: "crm",
      label: "CRM",
      icon: Database,
      position: { top: "12%", left: "12%" },
      translate: "-translate-x-1/2 -translate-y-1/2"
    },
    {
      id: "social",
      label: "Social Chatter",
      icon: MessageSquare,
      position: { top: "12%", right: "12%" },
      translate: "translate-x-1/2 -translate-y-1/2"
    },
    {
      id: "historic",
      label: "Historic Data",
      icon: BarChart3,
      position: { bottom: "12%", left: "12%" },
      translate: "-translate-x-1/2 translate-y-1/2"
    },
    {
      id: "support",
      label: "Support",
      icon: Headphones,
      position: { bottom: "12%", right: "12%" },
      translate: "translate-x-1/2 translate-y-1/2"
    },
  ];

  // Calculate chip centers in SVG coordinates (0-100)
  useEffect(() => {
    const updateCenters = () => {
      if (!containerRef.current) return;

      const container = containerRef.current;
      const containerRect = container.getBoundingClientRect();
      const containerWidth = containerRect.width;
      const containerHeight = containerRect.height;

      // Check if all chips are rendered
      if (containerWidth === 0 || containerHeight === 0) return;

      const newCenters = chipRefs.current.map((chipEl) => {
        if (!chipEl) return null;

        // Get the circular chip element (first child of the group div)
        const circularChip = chipEl.querySelector('.relative.w-12, .relative.w-14');
        if (!circularChip) return null;

        const chipRect = circularChip.getBoundingClientRect();
        const chipCenterX = chipRect.left + chipRect.width / 2 - containerRect.left;
        const chipCenterY = chipRect.top + chipRect.height / 2 - containerRect.top;

        // Convert to SVG coordinates (0-100 scale)
        const svgX = (chipCenterX / containerWidth) * 100;
        const svgY = (chipCenterY / containerHeight) * 100;

        return { x: svgX, y: svgY };
      });

      // Only update if we have valid centers
      if (newCenters.some((center) => center !== null)) {
        setChipCenters(newCenters);
      }
    };

    // Initial calculation
    updateCenters();

    // Recalculate after layout stabilizes (chips finish animating)
    const timeouts = [
      setTimeout(updateCenters, 100),
      setTimeout(updateCenters, 600), // After fade-in animation completes
      setTimeout(() => {
        updateCenters();
        setLayoutReady(true); // Mark layout as stable
      }, 1000), // Final check
    ];

    window.addEventListener("resize", updateCenters);

    return () => {
      window.removeEventListener("resize", updateCenters);
      timeouts.forEach((timeout) => clearTimeout(timeout));
    };
  }, []);

  // Generate smooth orbital path using Catmull-Rom spline
  const generateOrbitPath = (startX: number, startY: number, centerX: number, centerY: number) => {
    const samples = 60;
    const points: Array<{ x: number; y: number }> = [];

    // Calculate all points
    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const startDist = Math.sqrt(
        Math.pow(startX - centerX, 2) + Math.pow(startY - centerY, 2)
      );

      const currentDist = startDist * Math.pow(1 - t, 2.2);
      const baseAngle = Math.atan2(startY - centerY, startX - centerX);
      const orbitalSpeed = 0.3 + (1 - currentDist / startDist) * 1.2;
      const currentAngle = baseAngle + t * Math.PI * orbitalSpeed;
      const wobble = Math.sin(t * Math.PI * 2) * (1 - t) * 1.5 * Math.pow(1 - t, 0.5);

      const x = centerX + Math.cos(currentAngle) * (currentDist + wobble);
      const y = centerY + Math.sin(currentAngle) * (currentDist + wobble);

      points.push({ x, y });
    }

    // Helper function for Catmull-Rom to Bezier conversion
    const catmullRomToBezier = (p0: { x: number; y: number }, p1: { x: number; y: number }, p2: { x: number; y: number }, p3: { x: number; y: number }) => {
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      return { cp1x, cp1y, cp2x, cp2y };
    };

    const pathCommands: string[] = [];
    pathCommands.push(`M ${points[0].x} ${points[0].y}`);

    // Create smooth curves using Catmull-Rom spline
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[Math.max(0, i - 1)];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[Math.min(points.length - 1, i + 2)];

      const { cp1x, cp1y, cp2x, cp2y } = catmullRomToBezier(p0, p1, p2, p3);
      pathCommands.push(`C ${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`);
    }

    return pathCommands.join(' ');
  };

  // Orbit paths component - one path per chip
  const OrbitPaths = ({ chipIndex }: { chipIndex: number }) => {
    const chipCenter = chipCenters[chipIndex];
    const centerX = 50;
    const centerY = 50;

    if (!chipCenter) return null;

    const pathData = generateOrbitPath(chipCenter.x, chipCenter.y, centerX, centerY);

    return (
      <motion.path
        d={pathData}
        fill="none"
        stroke="hsl(var(--primary) / 0.05)"
        strokeWidth="0.3"
        strokeDasharray="2 3"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: chipIndex * 0.05 }}
      />
    );
  };

  // Crisp particles following orbit paths
  const FlowingDots = ({ chipIndex }: { chipIndex: number }) => {
    const chipCenter = chipCenters[chipIndex];
    const centerX = 50;
    const centerY = 50;

    if (!chipCenter) return null;

    const particlesPerStream = 35;
    const streamDuration = 8; // Faster animation with acceleration
    const particleSpacing = streamDuration / particlesPerStream;

    const getOrbitalPath = (t: number) => {
      const startDist = Math.sqrt(
        Math.pow(chipCenter.x - centerX, 2) + Math.pow(chipCenter.y - centerY, 2)
      );

      const currentDist = startDist * Math.pow(1 - t, 2.2);
      const baseAngle = Math.atan2(chipCenter.y - centerY, chipCenter.x - centerX);
      const orbitalSpeed = 0.3 + (1 - currentDist / startDist) * 1.2;
      const currentAngle = baseAngle + t * Math.PI * orbitalSpeed;
      const wobble = Math.sin(t * Math.PI * 2) * (1 - t) * 1.5 * Math.pow(1 - t, 0.5);

      return {
        x: centerX + Math.cos(currentAngle) * (currentDist + wobble),
        y: centerY + Math.sin(currentAngle) * (currentDist + wobble),
      };
    };

    const samples = 60; // Match orbit path samples for perfect alignment

    // Physics-based easing with smooth acceleration and deceleration
    // Simulates gravitational pull: slow start, accelerate, then ease into center
    const physicsEasing = (t: number) => {
      // Three-phase motion for realistic physics:
      // 1. Slow start (0-0.2): Gentle push from source
      // 2. Acceleration (0.2-0.7): Gravitational pull increases
      // 3. Deceleration (0.7-1.0): Smooth arrival at center

      if (t < 0.2) {
        // Ease out of starting position (slow start)
        const localT = t / 0.2;
        return 0.05 * (1 - Math.pow(1 - localT, 3));
      } else if (t < 0.7) {
        // Strong acceleration phase (gravitational pull)
        const localT = (t - 0.2) / 0.5;
        return 0.05 + 0.5 * Math.pow(localT, 2.5);
      } else {
        // Ease into center (deceleration for smooth arrival)
        const localT = (t - 0.7) / 0.3;
        return 0.55 + 0.45 * (1 - Math.pow(1 - localT, 2));
      }
    };

    const keyframes = Array.from({ length: samples + 1 }, (_, idx) => {
      const linearT = idx / samples;
      const easedT = physicsEasing(linearT);
      return getOrbitalPath(easedT);
    });

    // Generate matching keyframes for all properties with physics-based timing
    const sizeKeyframes = Array.from({ length: samples + 1 }, (_, idx) => {
      const linearT = idx / samples;
      const easedT = physicsEasing(linearT);
      // Size grows as particle gains energy, then shrinks as it's absorbed
      if (easedT < 0.6) return 0.5 + easedT * 0.35;
      return 0.71 - ((easedT - 0.6) / 0.4) * 0.56;
    });

    // Opacity with smooth transitions
    const opacityKeyframes = Array.from({ length: samples + 1 }, (_, idx) => {
      const linearT = idx / samples;
      const easedT = physicsEasing(linearT);
      // Smooth fade in and out
      if (easedT < 0.08) return easedT * 10; // Gentle fade in
      if (easedT > 0.88) return (1 - easedT) * 8.33; // Smooth fade out
      return 0.8; // Constant visibility in middle
    });

    return (
      <g>
        {Array.from({ length: particlesPerStream }, (_, i) => {
          const dotDelay = i * particleSpacing;

          return (
            <motion.circle
              key={i}
              r="0.6"
              fill="hsl(var(--primary) / 0.85)"
              animate={{
                cx: keyframes.map((p) => p.x),
                cy: keyframes.map((p) => p.y),
                r: sizeKeyframes,
                opacity: opacityKeyframes,
              }}
              transition={{
                duration: streamDuration,
                delay: dotDelay,
                repeat: Infinity,
                repeatDelay: 0,
                ease: "linear", // Linear timing for keyframes (easing already baked into keyframes)
              }}
            />
          );
        })}
      </g>
    );
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[4/3] sm:aspect-[4/3] max-w-4xl mx-auto flex items-center justify-center"
    >
      {/* Background grid to match other landing cards */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)] opacity-20" />
      </div>
      {/* Data source chips */}
      {chips.map((chip, index) => (
        <motion.div
          key={chip.id}
          ref={(el) => {
            chipRefs.current[index] = el;
          }}
          className={`absolute ${chip.translate} z-10`}
          style={chip.position}
          initial={{ opacity: 0, y: index < 2 ? -20 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          onAnimationComplete={() => {
            // Trigger recalculation when animation completes
            setTimeout(() => {
              if (containerRef.current) {
                const container = containerRef.current;
                const containerRect = container.getBoundingClientRect();
                const containerWidth = containerRect.width;
                const containerHeight = containerRect.height;

                if (containerWidth > 0 && containerHeight > 0) {
                  const newCenters = chipRefs.current.map((chipEl) => {
                    if (!chipEl) return null;

                    // Get the circular chip element (first child of the group div)
                    const circularChip = chipEl.querySelector('.relative.w-16, .relative.w-20');
                    if (!circularChip) return null;

                    const chipRect = circularChip.getBoundingClientRect();
                    const chipCenterX = chipRect.left + chipRect.width / 2 - containerRect.left;
                    const chipCenterY = chipRect.top + chipRect.height / 2 - containerRect.top;

                    const svgX = (chipCenterX / containerWidth) * 100;
                    const svgY = (chipCenterY / containerHeight) * 100;

                    return { x: svgX, y: svgY };
                  });

                  setChipCenters(newCenters);
                }
              }
            }, 50);
          }}
        >
          <div className="relative group">
            {/* Circular chip - clean design without border */}
            <div className="chip-circle relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-muted/80 backdrop-blur-md flex items-center justify-center transition-all duration-300 group-hover:scale-105">
              {/* Icon */}
              <div className="relative z-10 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-primary/15 flex items-center justify-center">
                <chip.icon className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
              </div>
            </div>

            {/* Label below chip */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
              <span className="text-[9px] sm:text-[10px] font-semibold text-foreground/80 bg-background/80 backdrop-blur-sm px-2 py-0.5 rounded-full">
                {chip.label}
              </span>
            </div>
          </div>
        </motion.div>
      ))}

      {/* Center mascot - clean without background effects */}
      <motion.div
        className="relative z-20 scale-75 sm:scale-100"
        animate={{
          scale: [0.75, 0.78, 0.76, 0.79, 0.75],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <ForesightMascot
          isVisible={true}
          isThinking={true}
          size="lg"
        />
      </motion.div>

      {/* Orbital paths and flowing dots */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ zIndex: 5 }}
      >


        {/* Draw orbit paths first (background layer) */}
        {chips.map((_, index) => (
          <OrbitPaths key={`orbit-${index}`} chipIndex={index} />
        ))}

        {/* Draw particles on top of paths - only when layout is ready */}
        {layoutReady && chips.map((_, index) => (
          <FlowingDots key={`dots-${index}`} chipIndex={index} />
        ))}
      </svg>
    </div>
  );
}
