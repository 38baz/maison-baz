"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CATEGORIES, SERVICES } from "@/lib/data";

const FILTERS = ["All", ...CATEGORIES] as const;

export default function Pricing() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const rows =
    filter === "All" ? SERVICES : SERVICES.filter((s) => s.category === filter);

  return (
    <section className="bg-anthracite py-28 lg:py-36">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-plaque text-gold text-xs tracking-[0.4em]">
            THE PRICE LIST
          </span>
          <h2 className="mt-5 font-display italic text-3xl sm:text-4xl lg:text-5xl text-bone">
            Pricing
          </h2>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 text-xs tracking-[0.2em] rounded-sm border transition-colors duration-300 ${
                filter === f
                  ? "bg-gold text-noir border-gold"
                  : "border-bone/20 text-bone-dim hover:border-gold hover:text-gold"
              }`}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>

        <motion.div
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="mt-12 divide-y divide-gold-dim/20 border-y border-gold-dim/20"
        >
          {rows.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between py-4 group"
            >
              <div>
                <p className="text-bone group-hover:text-gold transition-colors duration-300">
                  {s.name}
                </p>
                <p className="text-xs text-bone-dim/70 tracking-wide">
                  {s.duration} min · {s.category}
                </p>
              </div>
              <div className="flex-1 mx-6 border-b border-dotted border-bone/15 hidden sm:block" />
              <span className="font-display text-gold text-lg whitespace-nowrap">
                ${s.price}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
