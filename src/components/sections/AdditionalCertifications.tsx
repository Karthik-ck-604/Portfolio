import React, { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Calendar, Eye } from "lucide-react";
import { additionalCertifications } from "@/data/certifications";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card } from "@/components/common/Card";
import { DocumentViewerModal } from "@/components/common/DocumentViewerModal";
import { staggerContainer, fadeUp } from "@/utils/motion";

export const AdditionalCertifications: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState<{ url: string; title: string } | null>(null);

  return (
    <section
      id="additional-certifications"
      className="relative py-16 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-16 bg-[#0F0F0F] overflow-hidden"
    >
      <div className="relative container-shell z-10">
        
        {/* Section Header */}
        <SectionHeading
          eyebrow="Courses & Learning"
          title="Additional certifications & learning"
          subtitle="Workshops, technical courses, and coding assessments."
        />

        {/* Compact Grid */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 mt-10 sm:mt-12"
        >
          {additionalCertifications.map((cert) => (
            <motion.div key={cert.name} variants={fadeUp}>
              <Card
                hoverGlow={true}
                borderAccentOnHover={true}
                translateOnHover={true}
                onClick={() => setSelectedDoc({ url: cert.credentialUrl, title: cert.name })}
                className="p-5 h-full flex flex-col justify-between bg-[#161616]/70 hover:bg-[#161616] cursor-pointer border border-[#2A2A2A]"
                data-cursor="pointer"
              >
                <div className="flex flex-col gap-3">
                  {/* Category & Header */}
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#A8A8A8] select-none">
                    <div className="flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#EF4444]" />
                      <span>{cert.provider}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h4 className="text-xs sm:text-sm font-semibold text-[#F8F8F8] font-sans tracking-wide leading-snug line-clamp-2 min-h-[38px]">
                    {cert.name}
                  </h4>
                </div>

                {/* Footer issue year & quick preview indicator */}
                <div className="flex items-center justify-between border-t border-[#2A2A2A] pt-3 mt-4 text-[10px] text-[#A8A8A8] font-mono select-none">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[#EF4444]" />
                    <span>{cert.year}</span>
                  </div>
                  
                  <span className="flex items-center gap-1 text-[#EF4444] font-semibold">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Credential</span>
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Accessible Document Viewer Modal */}
      {selectedDoc && (
        <DocumentViewerModal
          isOpen={!!selectedDoc}
          onClose={() => setSelectedDoc(null)}
          fileUrl={selectedDoc.url}
          title={selectedDoc.title}
        />
      )}
    </section>
  );
};
