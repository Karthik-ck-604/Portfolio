import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Download, GraduationCap, Compass, Layers } from "lucide-react";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/socials";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { easeOutQuint } from "@/utils/motion";

export const About: React.FC = () => {
  const githubUrl = socialLinks.find((l) => l.name === "GitHub")?.url;
  const linkedinUrl = socialLinks.find((l) => l.name === "LinkedIn")?.url;

  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12 lg:px-16 bg-[#0F0F0F] border-y border-[#2A2A2A] overflow-hidden"
    >
      <div className="relative container-shell z-10">
        <SectionHeading
          eyebrow="Profile"
          title="About Me"
          subtitle={profile.tagline}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Bio & Action Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: easeOutQuint }}
            className="lg:col-span-7 flex flex-col gap-5"
          >
            <div className="flex flex-col gap-4 text-[#E2E2E2] font-sans text-base leading-relaxed max-w-2xl">
              {profile.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#2A2A2A]">
              <Button
                href={profile.resumeUrl}
                download="Karthikeyan_C_Resume.pdf"
                variant="primary"
                size="sm"
                icon={<Download className="w-4 h-4" />}
                iconPosition="left"
                ariaLabel="Download Resume PDF"
              >
                Download Resume
              </Button>
              {githubUrl && (
                <Button
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="sm"
                  icon={<Github className="w-4 h-4" />}
                  iconPosition="left"
                  ariaLabel="Visit GitHub Profile"
                >
                  GitHub
                </Button>
              )}
              {linkedinUrl && (
                <Button
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="sm"
                  icon={<Linkedin className="w-4 h-4" />}
                  iconPosition="left"
                  ariaLabel="Visit LinkedIn Profile"
                >
                  LinkedIn
                </Button>
              )}
            </div>
          </motion.div>

          {/* Right: Education snapshot, Career Focus & Technical Interests */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <Card className="p-6 flex flex-col gap-4" translateOnHover={false}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#DC2626]/10 border border-[#DC2626]/30 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5 text-[#EF4444]" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#EF4444]">
                    Education
                  </span>
                  <h3 className="text-sm font-heading font-bold text-[#F8F8F8]">
                    {profile.education.institution}
                  </h3>
                </div>
              </div>
              <p className="text-sm text-[#EDEDED] font-medium leading-snug">
                {profile.education.degree} ({profile.education.specialization})
              </p>
              <div className="flex items-center justify-between text-xs font-mono text-[#A8A8A8] pt-2 border-t border-[#2A2A2A]">
                <span>Class of {profile.education.graduationYear}</span>
                <span className="text-[#F8F8F8] font-semibold">{profile.education.metric}</span>
              </div>
            </Card>

            <Card className="p-6 flex flex-col gap-4" translateOnHover={false}>
              <div className="flex items-center gap-2.5">
                <Compass className="w-4 h-4 text-[#EF4444]" />
                <h3 className="text-sm font-heading font-bold text-[#F8F8F8] uppercase tracking-wider">
                  Career Focus
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#A8A8A8] leading-relaxed">
                Seeking <span className="text-[#F8F8F8] font-medium">Full Stack Developer</span> and{" "}
                <span className="text-[#F8F8F8] font-medium">Data Analyst</span> opportunities building reliable software and turning data into actionable insights.
              </p>

              <div className="pt-3 border-t border-[#2A2A2A]">
                <div className="flex items-center gap-2 mb-3">
                  <Layers className="w-4 h-4 text-[#EF4444]" />
                  <span className="text-xs font-heading font-bold text-[#F8F8F8] uppercase tracking-wider">
                    Technical Interests
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {profile.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#050505] border border-[#2A2A2A] text-[#E2E2E2]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
