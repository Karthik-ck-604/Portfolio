import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award, BookOpen } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { easeOutQuint } from "@/utils/motion";

export const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="relative py-20 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-16 bg-[#050505] border-y border-[#2A2A2A] overflow-hidden"
    >
      <div className="relative container-shell z-10">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education"
          subtitle="Undergraduate engineering foundation in computer science, IoT, and blockchain systems."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: easeOutQuint }}
          className="max-w-4xl"
        >
          <Card
            className="p-6 sm:p-8 bg-[#161616]/90 border border-[#2A2A2A]"
            translateOnHover={false}
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#DC2626]/10 border border-[#DC2626]/30 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6 text-[#EF4444]" />
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="primary">
                      Graduation Year: {profile.education.graduationYear}
                    </Badge>
                    <Badge variant="secondary">{profile.education.metric}</Badge>
                  </div>
                  <h3 className="text-lg sm:text-xl font-heading font-bold text-[#F8F8F8] leading-snug pt-1">
                    {profile.education.degree}
                  </h3>
                  <p className="text-sm text-[#EF4444] font-medium">
                    Specialization: {profile.education.specialization}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-5 border-t border-[#2A2A2A] text-xs sm:text-sm text-[#E2E2E2]">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-[#EF4444] shrink-0" />
                <span>{profile.education.institution}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-[#EF4444] shrink-0" />
                <span>Duration: {profile.education.duration}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Award className="w-4 h-4 text-[#EF4444] shrink-0" />
                <span>{profile.education.metric}</span>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};
