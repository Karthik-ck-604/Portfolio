import React, { useState } from "react";
import { motion } from "framer-motion";
import { Award, Cloud, ShieldAlert, Code2, Eye, Calendar } from "lucide-react";
import { professionalCertifications } from "@/data/certifications";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Badge } from "@/components/common/Badge";
import { DocumentViewerModal } from "@/components/common/DocumentViewerModal";
import { staggerContainer, fadeUp } from "@/utils/motion";

const providerIconMap: Record<string, React.ReactNode> = {
  "Oracle Cloud Infrastructure": <Cloud className="w-6 h-6 text-[#EF4444]" />,
  "Amazon Web Services (Udacity)": <Cloud className="w-6 h-6 text-[#EF4444]" />,
  "IBM": <Award className="w-6 h-6 text-[#EF4444]" />,
  "NPTEL (IIT Kharagpur)": <Code2 className="w-6 h-6 text-[#EF4444]" />,
  "Snowflake": <Cloud className="w-6 h-6 text-[#EF4444]" />,
  "Deloitte (Forage)": <ShieldAlert className="w-6 h-6 text-[#EF4444]" />
};

export const ProfessionalCertifications: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState<{ url: string; title: string } | null>(null);

  return (
    <section
      id="certifications"
      className="relative py-20 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12 lg:px-16 bg-[#0F0F0F] overflow-hidden"
    >
      <div className="relative container-shell z-10">
        
        {/* Section Header */}
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          subtitle="Verified industry credentials across Cloud, AI, and Cybersecurity."
        />

        {/* Premium Certifications Grid */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 mt-12 sm:mt-16 md:mt-24"
        >
          {professionalCertifications.map((cert) => (
            <motion.div key={cert.name} variants={fadeUp}>
              <Card
                hoverGlow={true}
                borderAccentOnHover={true}
                translateOnHover={true}
                className="p-6 md:p-7 h-full flex flex-col justify-between border border-[#2A2A2A] bg-[#161616]/90 rounded-xl"
              >
                <div className="flex flex-col gap-5">
                  {/* Category & Icon */}
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-lg bg-[#050505] border border-[#2A2A2A] flex items-center justify-center shrink-0">
                      {providerIconMap[cert.provider] || <Award className="w-6 h-6 text-[#EF4444]" />}
                    </div>
                    <Badge variant="primary" className="text-[9px] tracking-wider py-0.5 px-2">
                      Verified
                    </Badge>
                  </div>

                  {/* Title & Provider */}
                  <div>
                    <h3 className="text-base md:text-lg font-heading font-bold text-[#F8F8F8] leading-snug tracking-wide min-h-[48px]">
                      {cert.name}
                    </h3>
                    <span className="text-xs text-[#A8A8A8] mt-1.5 block">
                      {cert.provider}
                    </span>
                  </div>
                </div>

                {/* Footer Details & Action Button */}
                <div className="flex flex-col gap-4 border-t border-[#2A2A2A] pt-4 mt-6">
                  <div className="flex items-center justify-between text-xs text-[#A8A8A8] font-mono">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#EF4444]" />
                      <span>Issue Date</span>
                    </div>
                    <span className="text-[#F8F8F8] font-semibold">{cert.year}</span>
                  </div>

                  <Button
                    onClick={() => setSelectedDoc({ url: cert.credentialUrl, title: cert.name })}
                    variant="secondary"
                    size="sm"
                    icon={<Eye className="w-4 h-4" />}
                    iconPosition="left"
                    ariaLabel={`Verify certification for ${cert.name}`}
                    className="w-full text-center group"
                  >
                    Preview Certificate
                  </Button>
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
