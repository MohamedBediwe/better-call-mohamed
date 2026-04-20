"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { Project } from "@/data/projects";

interface CaseModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function CaseModal({ project, onClose }: CaseModalProps) {

  // Lock body scroll when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    // Cleanup — always restore scroll on unmount
    return () => { document.body.style.overflow = ""; };
  }, [project]);

  // Close on Escape key
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, y: 60, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="
              fixed inset-x-4 top-[50%] -translate-y-1/2
              md:inset-x-auto md:left-1/2 md:-translate-x-1/2
              md:w-full md:max-w-2xl
              z-50 max-h-[85vh] overflow-y-auto
              bg-[#0f0f0f] border border-white/10
            "
          >
            {/* Modal Header */}
            <div className="
              sticky top-0 z-10
              flex items-start justify-between
              p-6 border-b border-white/[0.07]
              bg-[#0f0f0f]
            ">
              <div>
                <span className="font-display text-accent text-sm tracking-[0.25em] block mb-1">
                  {project.caseNumber}
                </span>
                <h2 className="font-display text-white text-4xl tracking-wide leading-none">
                  {project.title}
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close modal"
                className="
                  font-body text-white/40 hover:text-white
                  transition-colors text-2xl leading-none mt-1 ml-4
                "
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 flex flex-col gap-8">

              {/* Tagline */}
              <p className="font-body italic text-white/60 text-lg leading-relaxed border-l-2 border-accent pl-4">
                "{project.tagline}"
              </p>

              {/* Overview */}
              <div>
                <h3 className="font-display text-accent text-xl tracking-widest uppercase mb-3">
                  The Brief
                </h3>
                <p className="font-body text-white/60 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Challenge */}
              <div>
                <h3 className="font-display text-accent text-xl tracking-widest uppercase mb-3">
                  The Challenge
                </h3>
                <p className="font-body text-white/60 leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              {/* Outcome */}
              <div>
                <h3 className="font-display text-accent text-xl tracking-widest uppercase mb-3">
                  The Verdict
                </h3>
                <p className="font-body text-white/60 leading-relaxed">
                  {project.outcome}
                </p>
              </div>

              {/* All Tags */}
              <div>
                <h3 className="font-display text-accent text-xl tracking-widest uppercase mb-3">
                  Tech Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="
                        font-body text-[0.7rem] tracking-[0.18em] uppercase
                        px-3 py-1.5
                        bg-accent/[0.07] text-accent/70
                        border border-accent/[0.15]
                      "
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              {(project.liveUrl || project.githubUrl) && (
                <div className="flex flex-wrap gap-3 pt-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        font-display text-lg tracking-widest
                        bg-accent text-dark px-8 py-3
                        hover:bg-white transition-colors duration-200
                      "
                    >
                      Live Demo →
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        font-display text-lg tracking-widest
                        border border-white/25 text-white px-8 py-3
                        hover:border-accent hover:text-accent
                        transition-colors duration-200
                      "
                    >
                      GitHub →
                    </a>
                  )}
                </div>
              )}

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}