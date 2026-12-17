import React from "react";
import { motion } from "framer-motion";
import {
  Layout,
  Server,
  Database,
  BarChart3,
  PieChart,
  Wrench,
  Sparkles,
} from "lucide-react";
import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card } from "@/components/common/Card";
import { TechChip } from "@/components/common/TechChip";
import { staggerContainer, fadeUp } from "@/utils/motion";

const iconMap: Record<string, React.ReactNode> = {
  Layout: <Layout className="w-5 h-5 text-[#EF4444]" />,
  Server: <Server className="w-5 h-5 text-[#EF4444]" />,
  Database: <Database className="w-5 h-5 text-[#EF4444]" />,
  BarChart3: <BarChart3 className="w-5 h-5 text-[#EF4444]" />,
  PieChart: <PieChart className="w-5 h-5 text-[#EF4444]" />,
  Wrench: <Wrench className="w-5 h-5 text-[#EF4444]" />,
};

export const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="relative py-20 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12 lg:px-16 bg-[#0F0F0F] border-b border-[#2A2A2A] overflow-hidden"
    >
      <div className="relative container-shell z-10">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Technical Skills"
          subtitle="Structured across full-stack engineering, database management, data analytics, and visualization."
        />

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {skillCategories.map((cat) => (
            <motion.div key={cat.id} variants={fadeUp}>
              <Card
                hoverGlow={true}
                borderAccentOnHover={true}
                translateOnHover={true}
                className="p-6 h-full flex flex-col gap-4"
              >
                <div className="flex items-center gap-3 border-b border-[#2A2A2A] pb-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#050505] border border-[#2A2A2A] flex items-center justify-center shrink-0">
                    {iconMap[cat.iconName] || (
                      <Sparkles className="w-5 h-5 text-[#EF4444]" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-sm font-heading font-bold text-[#F8F8F8] tracking-wide">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-[#A8A8A8] mt-0.5">{cat.description}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {cat.skills.map((skill) => (
                    <TechChip key={skill} label={skill} />
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
