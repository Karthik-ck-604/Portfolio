import React from "react";

const ROW_ONE = [
  "Full Stack Development",
  "React.js",
  "TypeScript",
  "Node.js",
  "Express.js",
  "Tailwind CSS",
  "FastAPI",
  "REST APIs",
];

const ROW_TWO = [
  "Data Analytics",
  "SQL",
  "DuckDB",
  "Python",
  "Pandas",
  "NumPy",
  "Power BI",
  "Microsoft Excel",
  "MySQL",
  "MongoDB",
];

const MarqueeRow: React.FC<{ items: string[]; reverse?: boolean }> = ({
  items,
  reverse = false,
}) => {
  const repeated = [...items, ...items];
  return (
    <div className="flex overflow-hidden w-full">
      <div
        className={`flex shrink-0 items-center gap-3 sm:gap-4 py-1.5 ${
          reverse ? "animate-marquee-right" : "animate-marquee-left"
        }`}
      >
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-lg border border-[#2A2A2A] bg-[#0F0F0F]/90 text-xs sm:text-sm font-mono text-[#E2E2E2] whitespace-nowrap shrink-0"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const TechMarquee: React.FC = () => {
  return (
    <div
      aria-label="Core technologies marquee"
      className="marquee-track relative w-full py-5 bg-[#050505] border-t border-[#1E1E1E] overflow-hidden select-none"
    >
      {/* Left & right fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#050505] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[#050505] to-transparent z-10" />

      <div className="flex flex-col gap-2.5">
        <MarqueeRow items={ROW_ONE} />
        <MarqueeRow items={ROW_TWO} reverse />
      </div>
    </div>
  );
};
