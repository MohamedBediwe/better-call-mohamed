"use client";

import { useState, useCallback } from "react";
import { motion } from "motion/react";
import PageTransition from "@/components/PageTransition";
import CaseCard from "@/components/CaseCard";
import CaseModal from "@/components/CaseModal";
import { PROJECTS } from "@/data/projects";
import type { Project } from "@/data/projects";

export default function Cases() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleOpen = useCallback((project: Project) => {
    setSelectedProject(project);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <>
      <PageTransition>
        <section className="min-h-screen px-6 pt-40 pb-24">
          <div className="max-w-7xl mx-auto">

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-16"
            >
              <p className="font-body text-accent text-sm tracking-[0.4em] uppercase mb-4 flex items-center gap-3">
                <span className="block w-8 h-px bg-accent" />
                Exhibit A Through E
              </p>
              <h1 className="font-display text-white text-[clamp(3.5rem,8vw,7rem)] leading-none tracking-wide mb-4">
                The Case Files
              </h1>
              <p className="font-body text-white/40 text-lg max-w-lg leading-relaxed">
                Every project a verdict. Every verdict: won.
                Click any file to read the full brief.
              </p>
            </motion.div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {PROJECTS.map((project, i) => (
                <CaseCard
                  key={project.id}
                  project={project}
                  index={i}
                  onOpen={handleOpen}
                />
              ))}
            </div>

          </div>
        </section>
      </PageTransition>

      {/* Modal — outside PageTransition so it overlays everything */}
      <CaseModal project={selectedProject} onClose={handleClose} />
    </>
  );
}