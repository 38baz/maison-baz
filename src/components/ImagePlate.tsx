"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Scissors } from "lucide-react";

/**
 * Tasteful placeholder for real photography. Renders a textured
 * gold/anthracite plate with an icon and a caption, so the layout
 * reads as finished even before real photos are dropped in.
 */
export default function ImagePlate({
  label,
  icon: Icon = Scissors,
  className = "",
}: {
  label: string;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-sm bg-anthracite ${className}`}
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 20%, rgba(201,162,39,0.18), transparent 55%), radial-gradient(circle at 80% 85%, rgba(201,162,39,0.12), transparent 50%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #C9A227 0px, #C9A227 1px, transparent 1px, transparent 14px)",
        }}
      />
      <div className="absolute inset-0 border border-gold-dim/25" />
      <div className="relative h-full w-full flex flex-col items-center justify-center gap-3 py-16">
        <Icon className="text-gold/70" size={30} strokeWidth={1.25} />
        <span className="font-plaque text-[10px] tracking-[0.3em] text-bone-dim/70 text-center px-4">
          {label.toUpperCase()}
        </span>
      </div>
    </div>
  );
}
