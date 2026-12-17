import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { Calendar, CheckCircle2, FileText, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { easeOutQuint } from "@/utils/motion";
import { DocumentViewerModal } from "@/components/common/DocumentViewerModal";
import { cn } from "@/lib/utils";

interface ExperienceCardProps {
  exp: (typeof experiences)[0];
  idx: number;
  isReached: boolean;
  dotRef: (el: HTMLDivElement | null) => void;
  onViewCertificate: (url: string, title: string) => void;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({
  exp,
  idx,
  isReached,
  dotRef,
  onViewCertificate,
}) => {
  const isEven = idx % 2 === 0;
  const prefersReducedMotion = useReducedMotion();

  const cardVariants = {
    hidden: {
      opacity: 0,
      x: prefersReducedMotion ? 0 : isEven ? -28 : 28,
      scale: prefersReducedMotion ? 1 : 0.98,
      transition: { duration: 0.38, ease: [0.4, 0, 0.2, 1] as const },
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.5, ease: easeOutQuint },
    },
  };

  return (
    <div
      className={cn(
        "relative flex flex-col md:flex-row w-full mb-12 last:mb-0",
        isEven ? "md:justify-start" : "md:justify-end"
      )}
    >
      {/* Connector Node / Point centered on the vertical timeline */}
      <div
        ref={dotRef}
        className={cn(
          "absolute left-4 md:left-1/2 -translate-x-1/2 top-6 -translate-y-1/2 w-4 h-4 rounded-full z-20 transition-all duration-300 border-[3px]",
          isReached
            ? "bg-[#DC2626] border-[#F8F8F8] scale-110 shadow-[0_0_14px_rgba(220,38,38,0.85)]"
            : "bg-[#050505] border-[#2A2A2A] scale-100"
        )}
      />

      {/* Horizontal connector branch from the dot to the card edge */}
      {/* Mobile connector (dot at 16px -> card at 40px) */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isReached ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 0.3, ease: easeOutQuint }}
        className="md:hidden absolute left-4 top-6 -translate-y-1/2 w-6 h-[2px] bg-[#DC2626] origin-left z-10 pointer-events-none"
      />
      {/* Desktop connector (dot at 50% -> card edge 40px away) */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isReached ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 0.3, ease: easeOutQuint }}
        className={cn(
          "hidden md:block absolute top-6 -translate-y-1/2 w-10 h-[2px] bg-[#DC2626] z-10 pointer-events-none",
          isEven ? "right-1/2 origin-right" : "left-1/2 origin-left"
        )}
      />

      {/* Card container aligned right next to the horizontal connector */}
      <motion.div
        initial="hidden"
        animate={isReached ? "visible" : "hidden"}
        variants={cardVariants}
        className={cn(
          "w-full pl-10 md:pl-0 md:w-[calc(50%-2.5rem)]",
          isEven ? "md:mr-auto" : "md:ml-auto"
        )}
      >
        <Card
          hoverGlow={true}
          borderAccentOnHover={true}
          translateOnHover={true}
          className={cn(
            "p-6 md:p-7 bg-[#161616]/90 border transition-colors duration-300",
            isReached ? "border-[#DC2626]/40" : "border-[#2A2A2A]"
          )}
        >
          <div className="relative border-b border-[#2A2A2A] pb-4 mb-4 select-none">
            {exp.website ? (
              <a
                href={exp.website}
                target="_blank"
                rel="noreferrer"
                className="block text-[#EF4444] text-xs font-mono tracking-widest uppercase font-semibold transition-colors hover:text-[#F87171] focus-visible:rounded-sm"
                aria-label={`Visit ${exp.company} website`}
              >
                {exp.company}
              </a>
            ) : (
              <span className="block text-[#EF4444] text-xs font-mono tracking-widest uppercase font-semibold">
                {exp.company}
              </span>
            )}
            <h3 className="mt-1 text-[clamp(0.95rem,3.5vw,1.25rem)] font-heading font-bold tracking-wide text-[#F8F8F8] leading-snug">
              {exp.role}
            </h3>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A8A8A8] font-mono">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#EF4444]" />
                {exp.duration}
              </span>
              {exp.location && (
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#EF4444]" />
                  {exp.location}
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-[#E2E2E2] leading-relaxed mb-4">
            {exp.summary}
          </p>

          <ul className="flex flex-col gap-2.5 mb-5">
            {exp.achievements.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-2.5 text-xs text-[#EDEDED] leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 mb-4 border-t border-[#2A2A2A] pt-4">
            {exp.technologies.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono font-medium text-[#E2E2E2] bg-[#050505] border border-[#2A2A2A] py-1 px-2.5 rounded-md select-none"
              >
                {tech}
              </span>
            ))}
          </div>

          {exp.certificateUrl && (
            <div className="flex pt-2">
              <Button
                onClick={() =>
                  onViewCertificate(
                    exp.certificateUrl,
                    `${exp.role} - ${exp.company}`
                  )
                }
                variant="secondary"
                size="sm"
                icon={<FileText className="w-3.5 h-3.5" />}
                iconPosition="left"
                ariaLabel={`View certificate for my role at ${exp.company}`}
              >
                Verification Certificate
              </Button>
            </div>
          )}
        </Card>
      </motion.div>
    </div>
  );
};

export const Experience: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState<{
    url: string;
    title: string;
  } | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [dotThresholds, setDotThresholds] = useState<number[]>(() =>
    experiences.map((_, i) =>
      experiences.length > 1 ? i / (experiences.length - 1) : 0
    )
  );
  const [reachedIndices, setReachedIndices] = useState<boolean[]>(() =>
    experiences.map(() => false)
  );
  const prefersReducedMotion = useReducedMotion();

  // Compute exact normalized Y threshold for every dot along the vertical line (top-6 to bottom-6)
  const measureDots = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const containerRect = container.getBoundingClientRect();
    const lineInset = 24; // matches top-6 (24px) & bottom-6 (24px)
    const lineSpan = Math.max(1, containerRect.height - lineInset * 2);

    const nextThresholds = experiences.map((_, idx) => {
      const dotEl = dotRefs.current[idx];
      if (!dotEl) {
        return experiences.length > 1 ? idx / (experiences.length - 1) : 0;
      }
      const dotRect = dotEl.getBoundingClientRect();
      const dotCenterY = dotRect.top + dotRect.height / 2 - containerRect.top;
      return Math.min(1, Math.max(0, (dotCenterY - lineInset) / lineSpan));
    });

    setDotThresholds(nextThresholds);
  }, []);

  useEffect(() => {
    measureDots();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measureDots);
      return () => window.removeEventListener("resize", measureDots);
    }

    const ro = new ResizeObserver(measureDots);
    ro.observe(container);
    window.addEventListener("resize", measureDots);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measureDots);
    };
  }, [measureDots]);

  // Grow red line from first dot to bottom as user scrolls through Experience
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 78%", "end 62%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const syncCardsWithLine = useCallback(
    (progress: number) => {
      if (prefersReducedMotion) {
        setReachedIndices(experiences.map(() => true));
        return;
      }
      setReachedIndices((prev) => {
        let changed = false;
        const next = prev.map((already, idx) => {
          const threshold = dotThresholds[idx] ?? 0;
          // Reversible reveal: reveals when the line touches the dot, hides smoothly when scrolling back up
          const shouldReveal =
            idx === 0
              ? progress >= 0.02
              : progress >= Math.max(0.04, threshold - 0.015);
          if (shouldReveal !== already) changed = true;
          return shouldReveal;
        });
        return changed ? next : prev;
      });
    },
    [dotThresholds, prefersReducedMotion]
  );

  useEffect(() => {
    syncCardsWithLine(lineScaleY.get());
  }, [dotThresholds, lineScaleY, syncCardsWithLine]);

  useMotionValueEvent(lineScaleY, "change", (latest) => {
    syncCardsWithLine(latest);
  });

  return (
    <section
      id="experience"
      className="relative py-20 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12 lg:px-16 bg-[#0F0F0F] overflow-hidden"
    >
      <div className="relative container-shell z-10">
        <SectionHeading
          eyebrow="Work History"
          title="Experience"
          subtitle="Professional roles and industry internships."
        />

        {/* Timeline wrapper */}
        <div ref={containerRef} className="relative w-full mt-12 md:mt-16">
          {/* Static dark grey backing track (rendered first at z-0) */}
          <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-6 bottom-6 w-[2px] bg-[#2A2A2A] z-0" />

          {/* Scroll-linked crimson progress line (rendered above track at z-10) */}
          <motion.div
            style={{ scaleY: prefersReducedMotion ? 1 : lineScaleY }}
            className="absolute left-4 md:left-1/2 -translate-x-1/2 top-6 bottom-6 w-[2px] bg-[#DC2626] origin-top z-10 shadow-[0_0_8px_rgba(220,38,38,0.45)]"
          />

          {/* Timeline Cards Container */}
          <div className="relative flex flex-col w-full">
            {experiences.map((exp, idx) => (
              <ExperienceCard
                key={exp.company}
                exp={exp}
                idx={idx}
                isReached={reachedIndices[idx] ?? false}
                dotRef={(el) => {
                  dotRefs.current[idx] = el;
                }}
                onViewCertificate={(url, title) => setSelectedDoc({ url, title })}
              />
            ))}
          </div>
        </div>
      </div>

      {selectedDoc && (
        <DocumentViewerModal
          isOpen={!!selectedDoc}
          onClose={() => setSelectedDoc(null)}
          fileUrl={selectedDoc.url}
          title={selectedDoc.title}
        />
      )}
    </section>
  );
};
