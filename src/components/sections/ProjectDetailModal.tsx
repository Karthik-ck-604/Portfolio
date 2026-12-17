import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Github,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  Layers,
  Target,
  AlertTriangle,
  Wrench,
  Cpu,
} from "lucide-react";
import { Project } from "@/data/projects";
import { Badge } from "@/components/common/Badge";
import { TechChip } from "@/components/common/TechChip";
import { Button } from "@/components/common/Button";
import { ProjectVisual } from "./ProjectVisual";
import { useSmoothScroll } from "@/context/SmoothScrollContext";

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  const { lenis } = useSmoothScroll();

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "unset";
      lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, lenis, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} details`}
            data-lenis-prevent
            className="fixed inset-4 sm:inset-8 md:inset-12 max-w-4xl mx-auto my-auto bg-[#0F0F0F] border border-[#2A2A2A] rounded-xl shadow-2xl z-[101] flex flex-col overflow-hidden max-h-[90vh]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[#2A2A2A] bg-[#161616]">
              <div className="flex flex-col gap-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="primary">{project.domain}</Badge>
                  <Badge variant="secondary">{project.status}</Badge>
                  <span className="text-xs font-mono text-[#A8A8A8]">
                    {project.year}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-heading font-bold text-[#F8F8F8] leading-snug">
                  {project.title}
                </h3>
              </div>

              <button
                onClick={onClose}
                data-cursor="pointer"
                className="w-9 h-9 rounded-lg border border-[#2A2A2A] hover:border-[#DC2626] flex items-center justify-center text-[#A8A8A8] hover:text-[#F8F8F8] transition-colors shrink-0 cursor-pointer"
                aria-label="Close project details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
              <ProjectVisual projectId={project.id} />

              {/* Overview */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#EF4444]">
                  Project Overview
                </h4>
                <p className="text-sm text-[#E2E2E2] leading-relaxed">
                  {project.overview}
                </p>
              </div>

              {/* Problem & Objective */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-[#161616] border border-[#2A2A2A] space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#EF4444]">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Problem Statement
                  </div>
                  <p className="text-xs sm:text-sm text-[#E2E2E2] leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#161616] border border-[#2A2A2A] space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#EF4444]">
                    <Target className="w-3.5 h-3.5" />
                    Project Objective
                  </div>
                  <p className="text-xs sm:text-sm text-[#E2E2E2] leading-relaxed">
                    {project.objective}
                  </p>
                </div>
              </div>

              {/* Architecture (if available) */}
              {project.architecture && (
                <div className="p-4 rounded-lg bg-[#161616] border border-[#2A2A2A] space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#EF4444]">
                    <Cpu className="w-3.5 h-3.5" />
                    System Architecture
                  </div>
                  <p className="text-xs sm:text-sm text-[#E2E2E2] leading-relaxed">
                    {project.architecture}
                  </p>
                </div>
              )}

              {/* DataPilot 6-Step SQL Analytics Workflow */}
              {project.workflowSteps && project.workflowSteps.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#EF4444]">
                    <Layers className="w-3.5 h-3.5" />
                    SQL Analytics Workflow
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {project.workflowSteps.map((wf, i) => (
                      <div
                        key={wf.step}
                        className="p-3.5 rounded-lg bg-[#161616] border border-[#2A2A2A] flex flex-col gap-1"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-[#EF4444]">
                            STEP 0{i + 1}
                          </span>
                          {i < (project.workflowSteps?.length ?? 0) - 1 && (
                            <ArrowRight className="w-3 h-3 text-[#A8A8A8]/60 hidden lg:block" />
                          )}
                        </div>
                        <h5 className="text-xs font-heading font-bold text-[#F8F8F8]">
                          {wf.step}
                        </h5>
                        <p className="text-[11px] text-[#A8A8A8] leading-snug">
                          {wf.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Features */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#EF4444]">
                  Key Features
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#EDEDED] bg-[#161616]/70 border border-[#2A2A2A] rounded-lg p-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Challenges & Solutions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-[#161616] border border-[#2A2A2A] space-y-1.5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#A8A8A8]">
                    Challenges Faced
                  </h4>
                  <p className="text-xs sm:text-sm text-[#E2E2E2] leading-relaxed">
                    {project.challenges}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-[#161616] border border-[#2A2A2A] space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#EF4444]">
                    <Wrench className="w-3.5 h-3.5" />
                    Solutions Implemented
                  </div>
                  <p className="text-xs sm:text-sm text-[#E2E2E2] leading-relaxed">
                    {project.solutions}
                  </p>
                </div>
              </div>

              {/* Technologies */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#EF4444]">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <TechChip key={tech} label={tech} />
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            {(project.githubUrl || project.liveUrl) && (
              <div className="px-5 sm:px-7 py-3.5 border-t border-[#2A2A2A] bg-[#161616] flex flex-wrap items-center justify-end gap-3">
                {project.githubUrl && (
                  <Button
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="sm"
                    icon={<Github className="w-4 h-4" />}
                    iconPosition="left"
                    ariaLabel={`View ${project.name} on GitHub`}
                  >
                    GitHub Repository
                  </Button>
                )}
                {project.liveUrl && (
                  <Button
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="sm"
                    icon={<ExternalLink className="w-4 h-4" />}
                    ariaLabel={`Open ${project.name} live demo`}
                  >
                    Live Demo
                  </Button>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
