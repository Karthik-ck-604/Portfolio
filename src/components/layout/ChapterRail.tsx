import React from "react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { scrollToSection } from "@/lib/scrollToSection";
import { cn } from "@/lib/utils";

const CHAPTERS = [
  { id: "hero", num: "01", label: "Home" },
  { id: "about", num: "02", label: "About" },
  { id: "services", num: "03", label: "What I Do" },
  { id: "skills", num: "04", label: "Skills" },
  { id: "projects", num: "05", label: "Projects" },
  { id: "experience", num: "06", label: "Experience" },
  { id: "education", num: "07", label: "Education" },
  { id: "certifications", num: "08", label: "Certifications" },
  { id: "contact", num: "09", label: "Contact" },
];

export const ChapterRail: React.FC = () => {
  const active = useActiveSection(CHAPTERS.map((c) => c.id));

  return (
    <aside
      aria-label="Page sections"
      className="hidden xl:flex fixed right-4 2xl:right-7 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5 select-none"
    >
      {CHAPTERS.map((ch) => {
        const isActive = active === ch.id;
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => scrollToSection(ch.id)}
            data-cursor="pointer"
            aria-label={`Jump to ${ch.label}`}
            className="group flex items-center gap-2.5 py-0.5 cursor-pointer outline-none bg-transparent border-0"
          >
            <span
              className={cn(
                "text-[10px] font-mono uppercase tracking-wider transition-all duration-200",
                isActive
                  ? "opacity-100 text-[#EF4444] translate-x-0"
                  : "opacity-0 group-hover:opacity-100 text-[#A8A8A8] translate-x-1 group-hover:translate-x-0"
              )}
            >
              {ch.num} · {ch.label}
            </span>
            <span
              className={cn(
                "block rounded-full transition-all duration-300",
                isActive
                  ? "w-6 h-[3px] bg-[#DC2626] shadow-[0_0_8px_rgba(220,38,38,0.65)]"
                  : "w-2.5 h-[2px] bg-[#2A2A2A] group-hover:w-4 group-hover:bg-[#A8A8A8]"
              )}
            />
          </button>
        );
      })}
    </aside>
  );
};
