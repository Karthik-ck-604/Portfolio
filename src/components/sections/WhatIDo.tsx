import React from "react";
import { motion } from "framer-motion";
import { Code2, BarChart3, CheckCircle2 } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card } from "@/components/common/Card";
import { staggerContainer, fadeUp } from "@/utils/motion";

export const WhatIDo: React.FC = () => {
  return (
    <section
      id="services"
      className="relative py-20 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12 lg:px-16 bg-[#050505] border-b border-[#2A2A2A] overflow-hidden"
    >
      <div className="relative container-shell z-10">
        <SectionHeading
          eyebrow="Capabilities"
          title="What I Do"
          subtitle="Two complementary disciplines: engineering scalable web applications and extracting clear insights from data."
        />

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8"
        >
          {profile.whatIDo.map((cat) => {
            const isFullStack = cat.id === "fullstack";
            const Icon = isFullStack ? Code2 : BarChart3;

            return (
              <motion.div key={cat.id} variants={fadeUp}>
                <Card
                  className="p-6 sm:p-8 h-full flex flex-col justify-between bg-[#161616]/90"
                  translateOnHover={false}
                >
                  <div>
                    {/* Top accent bar distinguishing each discipline */}
                    <div
                      className={`h-1 w-14 rounded-full mb-5 ${
                        isFullStack ? "bg-[#DC2626]" : "bg-[#EF4444]"
                      }`}
                    />

                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-widest text-[#EF4444] block mb-1">
                          {cat.eyebrow}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#F8F8F8]">
                          {cat.title}
                        </h3>
                      </div>
                      <div
                        className={`w-11 h-11 rounded-lg border flex items-center justify-center shrink-0 ${
                          isFullStack
                            ? "bg-[#DC2626]/10 border-[#DC2626]/30 text-[#EF4444]"
                            : "bg-[#EF4444]/10 border-[#EF4444]/30 text-[#EF4444]"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <p className="text-sm text-[#A8A8A8] leading-relaxed mb-6">
                      {cat.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-5 border-t border-[#2A2A2A]">
                      {cat.capabilities.map((cap) => (
                        <div
                          key={cap}
                          className="flex items-center gap-2.5 text-xs sm:text-sm text-[#EDEDED] py-1"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#DC2626] shrink-0" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
