import React, { useState } from "react";
import { motion, LayoutGroup } from "framer-motion";
import {
  Github,
  ExternalLink,
  Eye,
  Star,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { projects, Project, ProjectDomain } from "@/data/projects";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Card } from "@/components/common/Card";
import { TechChip } from "@/components/common/TechChip";
import { Button } from "@/components/common/Button";
import { Badge } from "@/components/common/Badge";
import { ProjectVisual } from "./ProjectVisual";
import { ProjectDetailModal } from "./ProjectDetailModal";
import { cn } from "@/lib/utils";
import { easeOutQuint } from "@/utils/motion";

type FilterOption = "All Projects" | ProjectDomain;

const FILTER_TABS: FilterOption[] = [
  "All Projects",
  "Full Stack Development",
  "Data Analytics",
];

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All Projects");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((p) => p.domain === activeFilter);

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12 lg:px-16 bg-[#050505] overflow-hidden"
    >
      <div className="relative container-shell z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
          <SectionHeading
            eyebrow="Portfolio"
            title="Featured Projects"
            subtitle="Full-stack web applications and SQL/Python/Excel data analytics work."
            className="mb-0 md:mb-0"
          />

          {/* Animated Sliding Filter Tabs */}
          <LayoutGroup id="project-filters">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[#0F0F0F] border border-[#2A2A2A] self-start lg:self-auto"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(tab)}
                    data-cursor="pointer"
                    className={cn(
                      "relative px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-colors duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]",
                      isSelected
                        ? "text-[#F8F8F8]"
                        : "text-[#A8A8A8] hover:text-[#F8F8F8]"
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="projectFilterActivePill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#DC2626] z-0"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 2xl:gap-8">
          {filteredProjects.map((project, idx) => {
            const isFeatured = !!project.featured;
            const isPlanned = project.status === "Planned";

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: easeOutQuint,
                }}
                className={isFeatured ? "lg:col-span-2" : ""}
              >
                <Card
                  hoverGlow={true}
                  borderAccentOnHover={true}
                  translateOnHover={true}
                  className={cn(
                    "p-6 2xl:p-7 h-full flex flex-col justify-between gap-5",
                    isFeatured && "border-[#DC2626]/45 bg-[#161616]"
                  )}
                >
                  <div
                    className={cn(
                      "grid grid-cols-1 gap-6",
                      isFeatured && "lg:grid-cols-12 items-center"
                    )}
                  >
                    {/* Visual */}
                    <div className={cn(isFeatured ? "lg:col-span-5" : "")}>
                      <motion.div
                        whileHover={{ scale: 1.015 }}
                        transition={{ duration: 0.25, ease: easeOutQuint }}
                        onClick={() => setSelectedProject(project)}
                        data-cursor="pointer"
                        className="cursor-pointer group"
                      >
                        <ProjectVisual projectId={project.id} />
                      </motion.div>
                    </div>

                    {/* Details */}
                    <div
                      className={cn(
                        "flex flex-col items-start text-left gap-3.5",
                        isFeatured ? "lg:col-span-7" : ""
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        {project.featuredLabel && (
                          <Badge variant="primary" className="gap-1">
                            <Star className="w-3 h-3" />
                            {project.featuredLabel}
                          </Badge>
                        )}
                        <Badge variant="secondary">{project.domain}</Badge>
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-semibold border",
                            isPlanned
                              ? "border-amber-400/30 bg-amber-400/10 text-amber-300"
                              : "border-[#2A2A2A] bg-[#0F0F0F] text-[#A8A8A8]"
                          )}
                        >
                          {isPlanned ? (
                            <Clock className="w-3 h-3" />
                          ) : (
                            <CheckCircle2 className="w-3 h-3 text-[#EF4444]" />
                          )}
                          {isPlanned ? "Planned (Future Concept)" : project.status}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#F8F8F8] tracking-tight">
                        {project.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#A8A8A8] leading-relaxed">
                        {project.shortDescription}
                      </p>

                      {/* Key Features preview (top 3) */}
                      <ul className="flex flex-col gap-1.5 w-full">
                        {project.features.slice(0, 3).map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-xs text-[#E2E2E2]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#DC2626] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.technologies.slice(0, 8).map((tech) => (
                          <TechChip key={tech} label={tech} />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#2A2A2A]">
                    <Button
                      onClick={() => setSelectedProject(project)}
                      variant="primary"
                      size="sm"
                      icon={<Eye className="w-4 h-4" />}
                      iconPosition="left"
                      ariaLabel={`View project details for ${project.name}`}
                    >
                      View Project Details
                    </Button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <Button
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="secondary"
                          size="sm"
                          icon={<Github className="w-4 h-4" />}
                          iconPosition="left"
                          ariaLabel={`View ${project.name} code on GitHub`}
                        >
                          GitHub
                        </Button>
                      )}
                      {project.liveUrl && (
                        <Button
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="secondary"
                          size="sm"
                          icon={<ExternalLink className="w-3.5 h-3.5" />}
                          ariaLabel={`Open ${project.name} live demo`}
                        >
                          Live Demo
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* GitHub CTA */}
        <div className="flex justify-center mt-12 border-t border-[#2A2A2A] pt-10">
          <Card
            hoverGlow={true}
            borderAccentOnHover={true}
            translateOnHover={false}
            className="p-6 sm:p-7 w-full max-w-2xl flex flex-col sm:flex-row items-center justify-between gap-5 text-left"
          >
            <div>
              <h4 className="text-base font-heading font-bold text-[#F8F8F8] mb-1">
                Explore more repositories on GitHub
              </h4>
              <p className="text-xs text-[#A8A8A8]">
                View codebases, experiments, and ongoing builds on my GitHub profile.
              </p>
            </div>
            <Button
              href="https://github.com/Karthik-ck-604"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="sm"
              icon={<Github className="w-4 h-4" />}
              iconPosition="left"
              ariaLabel="Visit my GitHub profile"
              className="shrink-0 w-full sm:w-auto"
            >
              GitHub Profile
            </Button>
          </Card>
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
