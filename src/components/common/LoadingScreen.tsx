import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, LayoutGroup, useReducedMotion } from "framer-motion";

// ─────────────────────────────────────────────────────────────────────────────
// TIMING & EASING CONSTANTS (~7.45s unhurried, silky cinematic sequence)
// ─────────────────────────────────────────────────────────────────────────────
const LOADER_TIMING = {
  MORPH_START_MS: 1050,
  LETTER_STAGGER_MS: 65,
  LOCK_FLASH_MS: 2550,
  LOCK_FLASH_HOLD_MS: 750,
  ROLES_SHOW_MS: 3150,
  ROLES_HIDE_MS: 4850,
  ENTERING_MS: 5500,
  IRIS_START_MS: 6250,
  IRIS_DURATION_MS: 1200,
  REDUCED_MOTION_MS: 350,
} as const;

const IRIS_EASING: [number, number, number, number] = [0.65, 0, 0.35, 1];
const SILK_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const ACCENT_COLOR = "#EF4444";

// Fluid typography: fits 320px mobile in a single line and scales cleanly up to 4K
const NAME_FONT_SIZE = "clamp(1.05rem, 4.7vw, 5.5rem)";
const INITIAL_FONT_SIZE = "clamp(2.25rem, 7vw, 6.25rem)";
const SUBTITLE_FONT_SIZE = "clamp(0.7rem, 1.4vw, 1rem)";

export interface LetterItem {
  key: string;
  char: string;
  layoutId?: string;
  isAnchor: boolean;
}

// Frame 1: "CK" centered monogram
const INITIAL_LETTERS: LetterItem[] = [
  { key: "letter-C", char: "C", layoutId: "letter-C", isAnchor: true },
  { key: "letter-K", char: "K", layoutId: "letter-K", isAnchor: true },
];

// Frame 2: "CK" morphs smoothly into "KARTHIKEYAN C"
const FULL_NAME_LETTERS: LetterItem[] = [
  { key: "letter-K", char: "K", layoutId: "letter-K", isAnchor: true },
  { key: "letter-A-1", char: "A", isAnchor: false },
  { key: "letter-R-2", char: "R", isAnchor: false },
  { key: "letter-T-3", char: "T", isAnchor: false },
  { key: "letter-H-4", char: "H", isAnchor: false },
  { key: "letter-I-5", char: "I", isAnchor: false },
  { key: "letter-K-6", char: "K", isAnchor: false },
  { key: "letter-E-7", char: "E", isAnchor: false },
  { key: "letter-Y-8", char: "Y", isAnchor: false },
  { key: "letter-A-9", char: "A", isAnchor: false },
  { key: "letter-N-10", char: "N", isAnchor: false },
  { key: "letter-space-11", char: " ", isAnchor: false },
  { key: "letter-C", char: "C", layoutId: "letter-C", isAnchor: true },
];

const ROLES_TEXT = "FULL STACK DEVELOPER  |  DATA ANALYST";
const ENTERING_TEXT = "ENTERING PORTFOLIO";

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const isReduced = !!prefersReducedMotion;

  const [phase, setPhase] = useState<"entry" | "morph" | "subtitle" | "iris">(
    "entry"
  );
  const [subtitleStage, setSubtitleStage] = useState<
    "hidden" | "roles-show" | "roles-hide" | "entering"
  >("hidden");
  const [anchorFlashing, setAnchorFlashing] = useState(false);

  const nameRef = useRef<HTMLDivElement>(null);
  const [irisCenter, setIrisCenter] = useState(() => ({
    x: typeof window !== "undefined" ? window.innerWidth / 2 : 0,
    y: typeof window !== "undefined" ? window.innerHeight / 2 : 0,
  }));

  const updateIrisCenter = useCallback(() => {
    const el = nameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setIrisCenter({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  }, []);

  useEffect(() => {
    updateIrisCenter();
    window.addEventListener("resize", updateIrisCenter);
    const ro = new ResizeObserver(updateIrisCenter);
    if (nameRef.current) ro.observe(nameRef.current);
    return () => {
      window.removeEventListener("resize", updateIrisCenter);
      ro.disconnect();
    };
  }, [updateIrisCenter]);

  useEffect(() => {
    if (isReduced) {
      const tDone = setTimeout(
        () => onComplete(),
        LOADER_TIMING.REDUCED_MOTION_MS
      );
      return () => clearTimeout(tDone);
    }

    const tMorph = setTimeout(
      () => setPhase("morph"),
      LOADER_TIMING.MORPH_START_MS
    );

    let tFlashOff: ReturnType<typeof setTimeout> | undefined;
    const tFlash = setTimeout(() => {
      setAnchorFlashing(true);
      tFlashOff = setTimeout(
        () => setAnchorFlashing(false),
        LOADER_TIMING.LOCK_FLASH_HOLD_MS
      );
    }, LOADER_TIMING.LOCK_FLASH_MS);

    const tRolesShow = setTimeout(() => {
      setPhase("subtitle");
      setSubtitleStage("roles-show");
    }, LOADER_TIMING.ROLES_SHOW_MS);

    const tRolesHide = setTimeout(() => {
      setSubtitleStage("roles-hide");
    }, LOADER_TIMING.ROLES_HIDE_MS);

    const tEntering = setTimeout(() => {
      setSubtitleStage("entering");
    }, LOADER_TIMING.ENTERING_MS);

    const tIris = setTimeout(
      () => setPhase("iris"),
      LOADER_TIMING.IRIS_START_MS
    );

    const tComplete = setTimeout(() => {
      onComplete();
    }, LOADER_TIMING.IRIS_START_MS + LOADER_TIMING.IRIS_DURATION_MS);

    return () => {
      clearTimeout(tMorph);
      clearTimeout(tFlash);
      if (tFlashOff) clearTimeout(tFlashOff);
      clearTimeout(tRolesShow);
      clearTimeout(tRolesHide);
      clearTimeout(tEntering);
      clearTimeout(tIris);
      clearTimeout(tComplete);
    };
  }, [isReduced, onComplete]);

  const isExpanded = phase !== "entry";

  const irisClipPath =
    phase === "iris"
      ? `circle(0% at ${irisCenter.x}px ${irisCenter.y}px)`
      : `circle(150% at ${irisCenter.x}px ${irisCenter.y}px)`;

  if (isReduced) {
    return (
      <motion.div
        className="fixed inset-0 h-[100dvh] z-[9999] flex items-center justify-center bg-[#050505] select-none text-[#F8F8F8] px-4"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{
          duration: LOADER_TIMING.REDUCED_MOTION_MS / 1000,
          ease: "easeOut",
        }}
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <span
            style={{
              fontFamily: "'Cinzel', var(--font-heading)",
              fontSize: NAME_FONT_SIZE,
              fontWeight: 700,
              letterSpacing: "0.1em",
            }}
          >
            KARTHIKEYAN C
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: SUBTITLE_FONT_SIZE,
              color: "#A8A8A8",
            }}
          >
            {ENTERING_TEXT}
          </span>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="fixed inset-0 h-[100dvh] w-screen z-[9999] flex flex-col items-center justify-center bg-[#050505] select-none overflow-hidden px-3 sm:px-6"
      initial={{
        opacity: 1,
        clipPath: `circle(150% at ${irisCenter.x}px ${irisCenter.y}px)`,
      }}
      animate={{ clipPath: irisClipPath }}
      transition={{
        clipPath:
          phase === "iris"
            ? {
                duration: LOADER_TIMING.IRIS_DURATION_MS / 1000,
                ease: IRIS_EASING,
              }
            : { duration: 0.2 },
      }}
      role="presentation"
    >
      {/* Subtle scanlines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:100%_4px]" />

      {/* Crimson ambient spotlight centered behind name */}
      <motion.div
        animate={{ opacity: [0.65, 1, 0.75] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${irisCenter.x}px ${irisCenter.y}px, rgba(220,38,38,0.16) 0%, transparent 60%)`,
        }}
      />

      {/* Responsive HUD Corner Brackets (mobile -> 4K) */}
      <div className="pointer-events-none absolute inset-4 sm:inset-8 2xl:inset-14">
        <div className="absolute top-0 left-0 w-4 h-4 sm:w-6 sm:h-6 border-t-2 border-l-2 border-[#DC2626]/50" />
        <div className="absolute top-0 right-0 w-4 h-4 sm:w-6 sm:h-6 border-t-2 border-r-2 border-[#DC2626]/50" />
        <div className="absolute bottom-0 left-0 w-4 h-4 sm:w-6 sm:h-6 border-b-2 border-l-2 border-[#DC2626]/50" />
        <div className="absolute bottom-0 right-0 w-4 h-4 sm:w-6 sm:h-6 border-b-2 border-r-2 border-[#DC2626]/50" />
      </div>

      {/* Main Centered Stage */}
      <div className="relative flex flex-col items-center w-full max-w-[96vw] z-10">
        {/* Top micro status */}
        <motion.span
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 0.75, y: 0 }}
          transition={{ duration: 0.75, ease: SILK_EASE }}
          className="text-[9px] sm:text-[10px] 2xl:text-xs font-mono tracking-[0.28em] uppercase text-[#A8A8A8] mb-5 sm:mb-7"
        >
          {isExpanded ? "PORTFOLIO // 2026" : "INITIALIZING"}
        </motion.span>

        {/* CK -> KARTHIKEYAN C Letter Continuity Morph */}
        <LayoutGroup id="loader-morph">
          <motion.div
            ref={nameRef}
            className="flex items-center justify-center whitespace-nowrap max-w-full"
            style={{
              fontFamily: "'Cinzel', var(--font-heading)",
              fontSize: isExpanded ? NAME_FONT_SIZE : INITIAL_FONT_SIZE,
              fontWeight: 700,
              letterSpacing: isExpanded ? "0.09em" : "0.28em",
              color: "#F8F8F8",
            }}
            layout
            transition={{ type: "spring", stiffness: 75, damping: 20, mass: 1.1 }}
          >
            {(isExpanded ? FULL_NAME_LETTERS : INITIAL_LETTERS).map(
              (item, index) => {
                const isAnchor = item.isAnchor;
                const isFlashing = isAnchor && anchorFlashing;
                // Relative to when morph phase mounts (no double-delay)
                const nonAnchorDelay =
                  isExpanded && !isAnchor
                    ? (index * LOADER_TIMING.LETTER_STAGGER_MS) / 1000
                    : 0;

                return (
                  <motion.span
                    key={item.key}
                    layoutId={item.layoutId}
                    layout
                    initial={
                      !isAnchor
                        ? { opacity: 0, y: 10, scale: 0.92 }
                        : { opacity: 0, scale: 0.9 }
                    }
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      color: isFlashing ? ACCENT_COLOR : "#F8F8F8",
                      textShadow: isFlashing
                        ? "0 0 22px rgba(239, 68, 68, 0.85), 0 0 44px rgba(220, 38, 38, 0.45)"
                        : "none",
                    }}
                    transition={{
                      layout: { type: "spring", stiffness: 75, damping: 20, mass: 1.1 },
                      opacity: { duration: 0.65, delay: nonAnchorDelay, ease: SILK_EASE },
                      y: { duration: 0.65, delay: nonAnchorDelay, ease: SILK_EASE },
                      scale: { duration: 0.65, delay: nonAnchorDelay, ease: SILK_EASE },
                      color: { duration: 0.45, ease: "easeInOut" },
                      textShadow: { duration: 0.45, ease: "easeInOut" },
                    }}
                    className="inline-block"
                  >
                    {item.char === " " ? "\u00A0" : item.char}
                  </motion.span>
                );
              }
            )}
          </motion.div>
        </LayoutGroup>

        {/* Crimson underline beam */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={
            isExpanded
              ? { scaleX: 1, opacity: 1 }
              : { scaleX: 0.25, opacity: 0.5 }
          }
          transition={{ duration: 1.15, ease: SILK_EASE }}
          className="mt-4 sm:mt-5 h-[2px] w-28 sm:w-44 md:w-56 2xl:w-72 bg-gradient-to-r from-transparent via-[#DC2626] to-transparent origin-center"
        />

        {/* Subtitle & Roles sequence */}
        <div className="mt-5 sm:mt-6 min-h-[32px] flex items-center justify-center relative max-w-[92vw] px-2">
          {(subtitleStage === "roles-show" ||
            subtitleStage === "roles-hide") && (
            <motion.p
              initial={{ opacity: 1, clipPath: "inset(0% 100% 0% 0%)" }}
              animate={{
                clipPath:
                  subtitleStage === "roles-show"
                    ? "inset(0% 0% 0% 0%)"
                    : "inset(0% 100% 0% 0%)",
              }}
              transition={{
                duration: subtitleStage === "roles-show" ? 1.1 : 0.7,
                ease: [0.42, 0, 0.2, 1],
              }}
              className="text-center font-mono text-[10px] sm:text-xs md:text-sm 2xl:text-base font-semibold tracking-[0.12em] sm:tracking-[0.22em] uppercase text-[#EF4444]"
            >
              {ROLES_TEXT}
            </motion.p>
          )}

          {subtitleStage === "entering" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: SILK_EASE }}
              className="flex items-center justify-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444] animate-pulse shrink-0" />
              <p
                className="text-center font-heading font-medium tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[#A8A8A8]"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: SUBTITLE_FONT_SIZE,
                }}
              >
                {ENTERING_TEXT}
              </p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Bottom progress bar & Skip button */}
      <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20">
        <div className="w-36 sm:w-48 h-[2px] bg-[#1F1F1F] rounded-full overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: LOADER_TIMING.IRIS_START_MS / 1000,
              ease: "easeInOut",
            }}
            className="h-full w-full bg-gradient-to-r from-[#991B1B] via-[#DC2626] to-[#EF4444] origin-left"
          />
        </div>

        <button
          type="button"
          onClick={onComplete}
          data-cursor="pointer"
          className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A8A8A8]/70 hover:text-[#F8F8F8] transition-colors cursor-pointer bg-transparent border-0 px-3 py-1"
          aria-label="Skip intro loading screen"
        >
          Skip Intro →
        </button>
      </div>
    </motion.div>
  );
};
