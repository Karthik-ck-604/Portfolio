import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  ArrowDown,
  Download,
  Terminal,
} from "lucide-react";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/socials";
import { Button } from "@/components/common/Button";
import { scrollToSection } from "@/lib/scrollToSection";
import { HeroBackground } from "./HeroBackground";
import { HeroVisual } from "./HeroVisual";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";
import { easeOutQuint, blurReveal, fadeUp, staggerContainer } from "@/utils/motion";

interface MetricCardProps {
  valueText: string;
  labelText: string;
  delayIndex: number;
  isLoaded: boolean;
}

const MetricCard: React.FC<MetricCardProps> = ({
  valueText,
  labelText,
  delayIndex,
  isLoaded,
}) => {
  const numericPart = parseInt(valueText.replace(/\D/g, ""), 10);
  const suffixPart = valueText.replace(/\d/g, "");
  const animatedValue = useAnimatedCounter(
    0,
    isLoaded ? numericPart || 0 : 0,
    1.4,
    0.3 + delayIndex * 0.08
  );
  const finalDisplay = numericPart ? `${animatedValue}${suffixPart}` : valueText;

  return (
    <motion.div
      variants={{
        initial: { opacity: 0, y: 16 },
        animate: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: easeOutQuint },
        },
      }}
      className="flex flex-col border border-[#2A2A2A] bg-[#0F0F0F]/80 hover:border-[#DC2626]/60 rounded-xl p-3.5 2xl:p-4 gap-1 select-none transition-colors duration-200"
    >
      <span className="text-xl md:text-2xl 2xl:text-3xl font-bold font-mono text-[#F8F8F8] tracking-tight leading-none">
        <span className="text-[#EF4444]">{finalDisplay.replace(/[^0-9]/g, "")}</span>
        <span>{suffixPart}</span>
      </span>
      <span className="text-[11px] 2xl:text-xs text-[#A8A8A8] font-sans leading-tight">
        {labelText}
      </span>
    </motion.div>
  );
};

interface HeroProps {
  isLoaded?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ isLoaded = true }) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const leftOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.18]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -20]);
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection("projects");
  };

  const handleScrollToAbout = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection("about");
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 sm:pt-28 md:pt-32 pb-20 px-4 sm:px-6 md:px-12 lg:px-16 overflow-hidden"
    >
      <HeroBackground />

      <div className="relative container-shell grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 2xl:gap-20 items-center z-10">
        {/* Left Side with subtle scroll-linked parallax */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: leftY, opacity: leftOpacity }
          }
          className="lg:col-span-7 w-full max-w-full"
        >
          <motion.div
            initial="initial"
            animate={isLoaded ? "animate" : "initial"}
            variants={staggerContainer}
            className="flex flex-col items-start w-full max-w-full"
          >
            {/* Expertise Indicator */}
            <motion.div
              variants={fadeUp}
              custom={{ delay: 0.15 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-[#2A2A2A] bg-[#0F0F0F]/90 mb-5"
            >
              <Terminal className="w-3.5 h-3.5 text-[#EF4444] shrink-0" />
              <span className="text-[11px] 2xl:text-xs font-mono font-semibold tracking-[0.16em] text-[#EF4444] uppercase">
                {profile.expertiseIndicator}
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={blurReveal}
              custom={{ delay: 0.25 }}
              style={{ fontSize: "clamp(2.25rem, 4.6vw, 5.25rem)" }}
              className="font-heading font-bold text-[#F8F8F8] tracking-tight leading-[1.06] mb-3"
            >
              Hi, I&apos;m Karthikeyan<span className="text-[#DC2626]">.</span>
            </motion.h1>

            {/* Professional Title */}
            <motion.p
              variants={fadeUp}
              custom={{ delay: 0.35 }}
              className="text-lg sm:text-xl md:text-2xl 2xl:text-3xl font-heading font-semibold text-[#EDEDED] mb-4"
            >
              {profile.heroTitle}
            </motion.p>

            {/* Description */}
            <motion.p
              variants={blurReveal}
              custom={{ delay: 0.45 }}
              className="text-[#A8A8A8] font-sans text-base sm:text-lg 2xl:text-xl leading-relaxed max-w-2xl 2xl:max-w-3xl mb-8"
            >
              {profile.description}
            </motion.p>

            {/* Mobile Portrait */}
            <motion.div
              variants={fadeUp}
              custom={{ delay: 0.5 }}
              className="flex lg:hidden w-full my-6 justify-center"
            >
              <HeroVisual isLoaded={isLoaded} />
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              variants={fadeUp}
              custom={{ delay: 0.55 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8 w-full sm:w-auto"
            >
              <Button
                href="#projects"
                onClick={handleScrollToProjects}
                variant="primary"
                size="md"
                icon={<ArrowRight className="w-4 h-4" />}
                ariaLabel="Explore My Projects"
                className="w-full sm:w-auto"
              >
                Explore My Projects
              </Button>

              <Button
                href={profile.resumeUrl}
                download="Karthikeyan_C_Resume.pdf"
                variant="secondary"
                size="md"
                icon={<Download className="w-4 h-4" />}
                iconPosition="left"
                ariaLabel="Download Resume PDF"
                className="w-full sm:w-auto"
              >
                Download Resume
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={fadeUp}
              custom={{ delay: 0.65 }}
              className="flex flex-wrap items-center gap-3 mb-9"
            >
              {socialLinks.map((link) => {
                const Icon =
                  link.name === "GitHub"
                    ? Github
                    : link.name === "LinkedIn"
                    ? Linkedin
                    : Mail;
                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target={link.name !== "Email" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    data-cursor="pointer"
                    className="group relative flex items-center gap-2 px-3.5 h-10 border border-[#2A2A2A] bg-[#0F0F0F]/75 rounded-lg text-xs font-medium text-[#A8A8A8] hover:text-[#F8F8F8] hover:border-[#DC2626]/60 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
                    aria-label={link.tooltip}
                  >
                    <Icon className="w-4 h-4 text-[#EF4444]" />
                    <span>{link.name}</span>
                  </a>
                );
              })}
            </motion.div>

            {/* Verified Key Facts */}
            <motion.div
              variants={staggerContainer}
              custom={{ staggerChildren: 0.06, delayChildren: 0.7 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-xl 2xl:max-w-2xl"
            >
              {profile.metrics.map((metric, idx) => (
                <MetricCard
                  key={metric.label}
                  valueText={metric.value}
                  labelText={metric.label}
                  delayIndex={idx}
                  isLoaded={isLoaded}
                />
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right Side Portrait (Desktop & 4K) with counter-depth parallax */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: visualY, scale: visualScale }
          }
          className="hidden lg:flex lg:col-span-5 justify-center items-center"
        >
          <HeroVisual isLoaded={isLoaded} />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.4, 0.9, 0.4], y: [0, 6, 0] }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.4,
        }}
        className="absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer select-none px-4 bg-transparent border-0"
        onClick={handleScrollToAbout}
        aria-label="Scroll to About section"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A8A8A8]/70">
          Scroll
        </span>
        <ArrowDown className="w-3.5 h-3.5 text-[#EF4444]" />
      </motion.button>
    </section>
  );
};
