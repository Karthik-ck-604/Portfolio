import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { blurReveal, easeOutQuint } from "@/utils/motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}) => {
  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        initial: {},
        animate: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className={cn(
        "flex flex-col mb-10 md:mb-14",
        align === "center"
          ? "items-center text-center mx-auto"
          : "items-start text-left",
        className
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3 mb-2.5",
          align === "center" && "justify-center"
        )}
      >
        <motion.span
          variants={{
            initial: { scaleX: 0 },
            animate: {
              scaleX: 1,
              transition: { duration: 0.5, ease: easeOutQuint },
            },
          }}
          className="h-[2px] w-7 bg-[#DC2626] origin-left rounded-full"
        />
        <motion.span
          variants={blurReveal}
          className="text-[#EF4444] font-mono text-xs 2xl:text-sm font-semibold tracking-[0.25em] uppercase"
        >
          {eyebrow}
        </motion.span>
      </div>

      <motion.h2
        variants={blurReveal}
        className="text-[#F8F8F8] font-heading font-bold text-3xl sm:text-4xl md:text-5xl 2xl:text-[3.25rem] leading-tight tracking-tight max-w-4xl"
      >
        {title}
        {align === "left" && <span className="text-[#DC2626]">.</span>}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={blurReveal}
          className="text-[#A8A8A8] font-sans text-base sm:text-lg 2xl:text-xl leading-relaxed mt-3 max-w-2xl 2xl:max-w-3xl"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
};
