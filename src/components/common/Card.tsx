import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverGlow?: boolean;
  borderAccentOnHover?: boolean;
  translateOnHover?: boolean;
  animateIn?: boolean;
  delay?: number;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      children,
      hoverGlow = true,
      borderAccentOnHover = true,
      translateOnHover = true,
      animateIn = false,
      delay = 0,
      onMouseMove,
      ...props
    },
    ref
  ) => {
    const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (hoverGlow) {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }
      onMouseMove?.(e);
    };

    const cardStyles = cn(
      "group/card relative bg-[#161616]/85 backdrop-blur-sm border border-[#2A2A2A] rounded-xl transition-all duration-300 ease-out overflow-hidden",
      borderAccentOnHover && "hover:border-[#DC2626]/65",
      translateOnHover &&
        "hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(0,0,0,0.5)]",
      hoverGlow && "hover:shadow-[0_0_0_1px_rgba(220,38,38,0.16)]",
      className
    );

    const spotlightLayer = hoverGlow ? (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background:
            "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(220, 38, 38, 0.08), transparent 70%)",
        }}
      />
    ) : null;

    if (animateIn) {
      return (
        <motion.div
          ref={ref as never}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
          onMouseMove={handlePointerMove}
          className={cardStyles}
          {...(props as never)}
        >
          {spotlightLayer}
          <div className="relative z-10 h-full flex flex-col justify-between">
            {children}
          </div>
        </motion.div>
      );
    }

    return (
      <div
        ref={ref}
        onMouseMove={handlePointerMove}
        className={cardStyles}
        {...props}
      >
        {spotlightLayer}
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";
