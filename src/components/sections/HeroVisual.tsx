import React, { useState, useEffect } from "react";
import { motion, useReducedMotion, TargetAndTransition } from "framer-motion";

const profileImg = "/assets/hero_section_profile.png";

interface HeroVisualProps {
  isLoaded?: boolean;
}

export const HeroVisual: React.FC<HeroVisualProps> = ({ isLoaded = true }) => {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX - window.innerWidth / 2) / 45;
      const y = (clientY - window.innerHeight / 2) / 45;
      setMouseOffset({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [prefersReducedMotion]);

  const floatAnimation = prefersReducedMotion
    ? {}
    : {
        y: [0, -4, 0],
        transition: {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        },
      };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={isLoaded ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-xs sm:max-w-sm lg:max-w-[420px] 2xl:max-w-[490px] min-[2200px]:max-w-[560px] mx-auto select-none flex items-center justify-center pointer-events-none"
    >
      {/* Subtle rotating orbital frame */}
      <div className="animate-slow-spin absolute inset-4 rounded-full border border-dashed border-[#DC2626]/20 z-0 pointer-events-none" />
      {/* Restrained crimson ambient backlight */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[95%] aspect-square bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.16)_0%,transparent_70%)] blur-[60px] z-0 pointer-events-none" />

      <motion.div
        animate={{
          ...floatAnimation,
          x: prefersReducedMotion ? 0 : mouseOffset.x,
          y: prefersReducedMotion ? 0 : [mouseOffset.y, mouseOffset.y - 4, mouseOffset.y],
        } as TargetAndTransition}
        transition={
          prefersReducedMotion
            ? {}
            : {
                x: { type: "spring", stiffness: 80, damping: 25 },
                y: { type: "spring", stiffness: 80, damping: 25 },
              }
        }
        className="relative z-10 w-full"
      >
        {/* Subtle developer frame brackets */}
        <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#DC2626]/80 z-20 pointer-events-none" />
        <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#DC2626]/80 z-20 pointer-events-none" />
        <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#DC2626]/80 z-20 pointer-events-none" />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#DC2626]/80 z-20 pointer-events-none" />

        {/* Role & stack chips */}
        <div className="absolute top-[10%] -right-2 sm:-right-4 z-30 flex items-center gap-2 px-3 py-1 rounded-lg bg-[#0F0F0F]/95 border border-[#2A2A2A] shadow-lg">
          <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444] shrink-0" />
          <span className="text-[10px] font-mono font-semibold tracking-wider text-[#F8F8F8] uppercase">
            REACT · NODE.JS
          </span>
        </div>

        <div className="absolute top-[48%] -left-3 sm:-left-5 z-30 flex items-center gap-2 px-3 py-1 rounded-lg bg-[#0F0F0F]/95 border border-[#2A2A2A] shadow-lg">
          <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] shrink-0" />
          <span className="text-[10px] font-mono font-semibold tracking-wider text-[#F8F8F8] uppercase">
            SQL · PYTHON
          </span>
        </div>

        <div className="absolute bottom-[16%] -right-2 sm:-right-4 z-30 flex items-center gap-2 px-3 py-1 rounded-lg bg-[#0F0F0F]/95 border border-[#2A2A2A] shadow-lg">
          <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444] shrink-0" />
          <span className="text-[10px] font-mono font-semibold tracking-wider text-[#F8F8F8] uppercase">
            DATA ANALYTICS
          </span>
        </div>

        <div className="absolute bottom-[5%] left-[6%] sm:left-[8%] z-30 flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#0F0F0F]/95 border border-[#DC2626]/30 shadow-lg">
          <span className="text-[9px] sm:text-[10px] font-mono font-semibold tracking-widest text-[#EF4444] uppercase">
            FULL STACK · ANALYST
          </span>
        </div>

        <img
          src={profileImg}
          alt="Karthikeyan C Portrait"
          loading="eager"
          decoding="sync"
          draggable={false}
          className="w-full h-auto object-contain select-none pointer-events-none"
          style={{
            filter: "drop-shadow(0 18px 36px rgba(0, 0, 0, 0.85))",
            willChange: "transform, filter",
          }}
        />

        {/* Subtle edge fades */}
        <div
          className="absolute bottom-0 left-0 right-0 h-2/5 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, #050505 0%, #050505 10%, rgba(5,5,5,0.72) 42%, transparent 100%)",
          }}
        />
        <div
          className="absolute top-0 left-0 bottom-0 w-1/5 pointer-events-none"
          style={{
            background: "linear-gradient(to right, #050505 0%, transparent 100%)",
          }}
        />
        <div
          className="absolute top-0 right-0 bottom-0 w-1/5 pointer-events-none"
          style={{
            background: "linear-gradient(to left, #050505 0%, transparent 100%)",
          }}
        />
        <div
          className="absolute top-0 left-0 right-0 h-1/6 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, #050505 0%, transparent 100%)",
          }}
        />
      </motion.div>
    </motion.div>
  );
};
