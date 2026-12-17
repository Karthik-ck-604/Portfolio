import React from "react";
import { motion } from "framer-motion";
import {
  Database,
  BarChart3,
  History,
  Share2,
  Mic,
  FileSpreadsheet,
  LineChart,
  CheckCircle2,
  Clock,
} from "lucide-react";

interface ProjectVisualProps {
  projectId: string;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ projectId }) => {
  const containerStyle =
    "relative w-full h-[220px] bg-[#0F0F0F] flex items-center justify-center overflow-hidden rounded-lg border border-[#2A2A2A]";

  if (projectId === "datapilot") {
    const chartBars = [
      { label: "Q1", val: 58, color: "#EF4444" },
      { label: "Q2", val: 76, color: "#DC2626" },
      { label: "Q3", val: 64, color: "#EF4444" },
      { label: "Q4", val: 92, color: "#DC2626" },
    ];

    return (
      <div className={containerStyle}>
        <div className="relative z-10 w-full h-full flex flex-col px-4 py-3.5 gap-2">
          <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-2">
            <div className="flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-[#EF4444]" />
              <span className="text-[10px] font-mono text-[#F8F8F8] font-semibold">
                DataPilot · SQL Workspace
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[8px] font-mono text-[#A8A8A8] bg-[#161616] border border-[#2A2A2A] px-1.5 py-0.5 rounded">
                dataset.csv
              </span>
              <span className="text-[8px] font-mono text-[#EF4444] border border-[#DC2626]/30 px-1.5 py-0.5 rounded">
                DuckDB
              </span>
            </div>
          </div>

          <div className="bg-[#050505] border border-[#2A2A2A] rounded-md px-2.5 py-1.5 font-mono text-[8px] leading-relaxed">
            <div>
              <span className="text-[#EF4444] font-semibold">SELECT</span>{" "}
              <span className="text-[#F8F8F8]">quarter, SUM(revenue)</span>{" "}
              <span className="text-[#EF4444] font-semibold">AS</span>{" "}
              <span className="text-[#EF4444]">total</span>
            </div>
            <div>
              <span className="text-[#EF4444] font-semibold">FROM</span>{" "}
              <span className="text-[#EDEDED]">sales_data</span>{" "}
              <span className="text-[#EF4444] font-semibold">GROUP BY</span>{" "}
              <span className="text-[#A8A8A8]">quarter</span>;
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 flex-1 min-h-0">
            <div className="col-span-7 bg-[#161616] border border-[#2A2A2A] rounded-md p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1 text-[7.5px] font-mono text-[#A8A8A8] uppercase">
                  <BarChart3 className="w-3 h-3 text-[#EF4444]" />
                  Result Chart
                </span>
                <span className="text-[7px] font-mono text-[#EF4444]">4 rows</span>
              </div>
              <div className="flex items-end gap-2 h-14 pt-1">
                {chartBars.map((b, i) => (
                  <div
                    key={b.label}
                    className="flex-1 flex flex-col items-center gap-1 h-full justify-end"
                  >
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${b.val}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 + i * 0.08, duration: 0.4 }}
                      className="w-full rounded-t"
                      style={{ backgroundColor: b.color }}
                    />
                    <span className="text-[6.5px] font-mono text-[#A8A8A8]">
                      {b.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-5 bg-[#161616] border border-[#2A2A2A] rounded-md p-2 flex flex-col gap-1">
              <span className="flex items-center gap-1 text-[7.5px] font-mono text-[#A8A8A8] uppercase">
                <History className="w-3 h-3 text-[#EF4444]" />
                History
              </span>
              {["GROUP BY quarter", "ORDER BY total DESC", "COUNT(*) ROWS"].map(
                (q) => (
                  <div
                    key={q}
                    className="text-[7px] font-mono text-[#EDEDED] bg-[#050505] border border-[#2A2A2A] rounded px-1.5 py-1 truncate"
                  >
                    {q}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "social-publisher") {
    const channels = [
      { name: "OAuth Account A", status: "Connected" },
      { name: "OAuth Account B", status: "Connected" },
      { name: "Publishing Queue", status: "Ready" },
    ];
    return (
      <div className={containerStyle}>
        <div className="relative z-10 w-full h-full flex flex-col px-4 py-3.5 gap-2.5">
          <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-2">
            <div className="flex items-center gap-1.5">
              <Share2 className="w-3.5 h-3.5 text-[#EF4444]" />
              <span className="text-[10px] font-mono text-[#F8F8F8] font-semibold">
                Social Publisher · Dashboard
              </span>
            </div>
            <span className="text-[8px] font-mono text-[#EF4444] border border-[#DC2626]/30 px-1.5 py-0.5 rounded">
              OAuth 2.0
            </span>
          </div>

          <div className="flex flex-col gap-2 flex-1 justify-center">
            {channels.map((c) => (
              <div
                key={c.name}
                className="flex items-center justify-between bg-[#161616] border border-[#2A2A2A] rounded-md px-3 py-2"
              >
                <span className="text-[9px] font-mono text-[#EDEDED]">
                  {c.name}
                </span>
                <span className="inline-flex items-center gap-1 text-[8px] font-mono text-[#EF4444]">
                  <CheckCircle2 className="w-3 h-3" />
                  {c.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "voice-to-task") {
    const bars = [8, 16, 26, 18, 30, 22, 12, 24, 28, 14, 18, 10];
    return (
      <div className={containerStyle}>
        <div className="relative z-10 w-full h-full flex flex-col px-4 py-3.5 gap-2.5">
          <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-2">
            <div className="flex items-center gap-1.5">
              <Mic className="w-3.5 h-3.5 text-[#EF4444]" />
              <span className="text-[10px] font-mono text-[#F8F8F8] font-semibold">
                Voice-to-Task · Sync
              </span>
            </div>
            <span className="text-[8px] font-mono text-[#A8A8A8] border border-[#2A2A2A] px-1.5 py-0.5 rounded">
              Google Sheets
            </span>
          </div>

          <div className="flex items-end gap-1.5 h-10 px-2 bg-[#050505] border border-[#2A2A2A] rounded-md py-1.5">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-full bg-[#DC2626]/80"
                style={{ height: `${h}px` }}
              />
            ))}
          </div>

          <div className="bg-[#161616] border border-[#2A2A2A] rounded-md p-2.5 flex flex-col gap-1.5">
            <span className="text-[8px] font-mono text-[#A8A8A8] uppercase">
              Extracted Task Row
            </span>
            <div className="grid grid-cols-3 gap-1.5 text-[8px] font-mono">
              <span className="bg-[#050505] border border-[#2A2A2A] rounded px-1.5 py-1 text-[#EF4444] truncate">
                Employee
              </span>
              <span className="col-span-2 bg-[#050505] border border-[#2A2A2A] rounded px-1.5 py-1 text-[#F8F8F8] truncate">
                Structured Task → Sheet
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "employee-data-analysis") {
    return (
      <div className={containerStyle}>
        <div className="relative z-10 w-full h-full flex flex-col px-4 py-3.5 gap-2">
          <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-2">
            <div className="flex items-center gap-1.5">
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#EF4444]" />
              <span className="text-[10px] font-mono text-[#F8F8F8] font-semibold">
                Employee Data Analysis · Excel
              </span>
            </div>
            <span className="text-[8px] font-mono text-[#A8A8A8] border border-[#2A2A2A] px-1.5 py-0.5 rounded">
              LARGE / SMALL
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-[7.5px] font-mono text-[#A8A8A8] px-1">
            <span>Metric</span>
            <span>Function</span>
            <span>Scope</span>
          </div>
          {[
            ["Salary Analysis", "Conditional / Lookup", "Summary"],
            ["Experience Tiers", "Sort & Filter", "Cleaned"],
            ["Top / Bottom", "LARGE · SMALL", "Ranked"],
          ].map((row) => (
            <div
              key={row[0]}
              className="grid grid-cols-3 gap-1.5 bg-[#161616] border border-[#2A2A2A] rounded px-2 py-1.5 text-[8px] font-mono"
            >
              <span className="text-[#F8F8F8] truncate">{row[0]}</span>
              <span className="text-[#EF4444] truncate">{row[1]}</span>
              <span className="text-[#A8A8A8] truncate">{row[2]}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={containerStyle}>
      <div className="relative z-10 flex flex-col items-center gap-2.5 text-center px-6">
        <div className="w-11 h-11 rounded-lg bg-[#161616] border border-[#2A2A2A] flex items-center justify-center">
          <LineChart className="w-5 h-5 text-[#A8A8A8]" />
        </div>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#2A2A2A] bg-[#161616] text-[10px] font-mono text-[#A8A8A8]">
          <Clock className="w-3 h-3 text-[#EF4444]" />
          Planned Future BI Project
        </div>
        <p className="text-xs text-[#A8A8A8] max-w-xs">
          Power BI, Power Query, DAX, Excel &amp; SQL dashboard concept.
        </p>
      </div>
    </div>
  );
};
