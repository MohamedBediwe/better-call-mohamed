"use client";

import { useState } from "react";
import { motion } from "motion/react";
import PageTransition from "@/components/PageTransition";
import StackCard from "@/components/StackCard";
import { STACK, CATEGORIES } from "@/data/stack";
import type { StackCategory } from "@/data/stack";

// ─── Filter Button ────────────────────────────────────────────
interface FilterBtnProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

function FilterBtn({ label, active, onClick }: FilterBtnProps) {
  return (
    <button
      onClick={onClick}
      className={`
        font-body font-semibold text-xs tracking-[0.25em] uppercase
        px-5 py-2.5 border transition-all duration-200
        ${active
          ? "bg-accent text-dark border-accent"
          : "bg-transparent text-white/50 border-white/15 hover:border-accent/50 hover:text-accent"
        }
      `}
    >
      {label}
    </button>
  );
}

// ─── Page ─────────────────────────────────────────────────────
export default function Arsenal() {
  const [activeCategory, setActiveCategory] = useState<StackCategory | "All">("All");

  const filtered = activeCategory === "All"
    ? STACK
    : STACK.filter((item) => item.category === activeCategory);

  return (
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
              My Weapons of Choice
            </p>
            <h1 className="font-display text-white text-[clamp(3.5rem,8vw,7rem)] leading-none tracking-wide mb-4">
              The Arsenal
            </h1>
            <p className="font-body text-white/40 text-lg max-w-lg leading-relaxed">
              Every tool handpicked. Every skill battle-tested.
              No filler, no fluff — just what ships.
            </p>
          </motion.div>

          {/* Filter Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-3 mb-12"
          >
            <FilterBtn
              label="All"
              active={activeCategory === "All"}
              onClick={() => setActiveCategory("All")}
            />
            {CATEGORIES.map((cat) => (
              <FilterBtn
                key={cat}
                label={cat}
                active={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
              />
            ))}
          </motion.div>

          {/* Count */}
          <motion.p
            key={activeCategory} // re-animates when filter changes
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-body text-white/25 text-sm tracking-widest uppercase mb-8"
          >
            {filtered.length} tool{filtered.length !== 1 ? "s" : ""} in arsenal
          </motion.p>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((item, i) => (
              <StackCard key={item.name} item={item} index={i} />
            ))}
          </div>

        </div>
      </section>
    </PageTransition>
  );
}