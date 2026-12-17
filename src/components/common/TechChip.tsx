import React from "react";
import { cn } from "@/lib/utils";

interface TechChipProps {
  label: string;
  featured?: boolean;
}

export const TechChip: React.FC<TechChipProps> = ({ label, featured = false }) => {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center h-7 px-3 rounded-md text-xs font-medium font-mono tracking-tight transition-colors duration-200 select-none border",
        featured
          ? "border-[#DC2626]/50 bg-[rgba(220,38,38,0.08)] text-[#EF4444]"
          : "border-[#2A2A2A] bg-[#0F0F0F] text-[#E2E2E2] hover:border-[#DC2626]/50 hover:text-[#F8F8F8]"
      )}
    >
      {label}
    </span>
  );
};
