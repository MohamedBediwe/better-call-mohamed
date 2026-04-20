"use client";

import { motion } from "motion/react";
import type { Project } from "@/data/projects";

interface CaseCardProps {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}

// Status color helper
function getStatusColor(status: Project["status"]): string {
  switch (status) {
    case "Closed — Won":   return "text-accent border-accent/40";
    case "In Progress":    return "text-yellow-400 border-yellow-400/40";
    case "Exhibit A":      return "text-white border-white/40";
  }
}

export default function CaseCard({ project, index, onOpen }: CaseCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      onClick={() => onOpen(project)}
      className="
        group relative flex flex-col
        border border-white/[0.07] bg-white/[0.02]
        hover:border-accent/35
        transition-colors duration-300
        cursor-pointer overflow-hidden
      "
    >
      {/* Hover glow */}
      <div className="
        absolute inset-0 opacity-0 group-hover:opacity-100
        transition-opacity duration-300
        bg-[linear-gradient(135deg,rgba(255,230,0,0.04),transparent_50%)]
      " />

      {/* Card Header */}
      <div className="flex items-start justify-between p-6 pb-0">
        <span className="font-display text-accent text-sm tracking-[0.25em]">
          {project.caseNumber}
        </span>
        <span className={`
          font-body text-[0.65rem] tracking-[0.2em] uppercase
          px-2.5 py-1 border
          ${getStatusColor(project.status)}
        `}>
          {project.status}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-6 gap-3">
        <h2 className="font-display text-white text-3xl tracking-wide leading-tight">
          {project.title}
        </h2>
        <p className="font-body text-white/45 text-sm leading-relaxed">
          {project.tagline}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto pt-4">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="
                font-body text-[0.65rem] tracking-[0.18em] uppercase
                px-2.5 py-1
                bg-accent/[0.07] text-accent/70 border border-accent/[0.13]
              "
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="font-body text-[0.65rem] tracking-[0.18em] uppercase px-2.5 py-1 text-white/25">
              +{project.tags.length - 4} more
            </span>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="
        px-6 py-4 border-t border-white/[0.05]
        flex items-center justify-between
      ">
        <span className="font-body text-white/25 text-xs tracking-widest">
          {project.year}
        </span>
        <span className="
          font-display text-accent text-sm tracking-widest
          group-hover:gap-3 transition-all
          flex items-center gap-2
        ">
          Open File
          <motion.span
            initial={{ x: 0 }}
            whileHover={{ x: 4 }}
          >
            →
          </motion.span>
        </span>
      </div>
    </motion.article>
  );
}