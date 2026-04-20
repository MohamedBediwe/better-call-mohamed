"use client";

import { motion } from "motion/react";
import type { StackItem } from "@/data/stack";

// ─── Props ────────────────────────────────────────────────────
interface StackCardProps {
  item: StackItem;
  index: number; // for stagger delay
}

// ─── Component ────────────────────────────────────────────────
export default function StackCard({ item, index }: StackCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      whileHover={{ y: -6 }}
      className="
        group relative
        border border-white/[0.07] bg-white/[0.02]
        p-6 flex flex-col gap-3
        hover:border-accent/40
        transition-colors duration-300
        cursor-default
      "
    >
      {/* Hover glow */}
      <div className="
        absolute inset-0 opacity-0 group-hover:opacity-100
        transition-opacity duration-300
        bg-[linear-gradient(135deg,rgba(255,230,0,0.05),transparent_60%)]
      " />

      {/* Icon */}
      <span className="text-3xl">{item.icon}</span>

      {/* Name + Role */}
      <div>
        <h3 className="font-display text-white text-2xl tracking-wide leading-none mb-1">
          {item.name}
        </h3>
        <p className="font-body text-accent text-xs tracking-[0.25em] uppercase">
          {item.role}
        </p>
      </div>

      {/* Description */}
      <p className="font-body text-white/40 text-sm leading-relaxed">
        {item.description}
      </p>

      {/* Category badge */}
      <span className="
        self-start mt-auto
        font-body text-[0.65rem] tracking-[0.2em] uppercase
        px-2.5 py-1
        border border-white/10 text-white/30
      ">
        {item.category}
      </span>
    </motion.div>
  );
}