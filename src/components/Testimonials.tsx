"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = TESTIMONIALS[index];

  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);
  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  const initials = t.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <section id="testimonials" className="bg-anthracite py-28 lg:py-36">
      <div className="mx-auto max-w-3xl px-6 lg:px-10 text-center">
        <span className="font-plaque text-gold text-xs tracking-[0.4em]">
          WORD OF MOUTH
        </span>
        <h2 className="mt-5 font-display italic text-3xl sm:text-4xl lg:text-5xl text-bone">
          Testimonials
        </h2>

        <div className="mt-14 relative min-h-[240px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full border border-gold/50 flex items-center justify-center font-plaque text-gold tracking-widest">
                {initials}
              </div>
              <div className="mt-5 flex gap-1">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} size={16} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-6 font-display italic text-xl sm:text-2xl text-bone leading-relaxed max-w-xl">
                “{t.quote}”
              </p>
              <span className="mt-6 text-bone text-sm tracking-wide">
                {t.name}
              </span>
              <span className="text-bone-dim text-xs tracking-wide">
                {t.role}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="text-bone-dim hover:text-gold transition-colors"
          >
            <ChevronLeft />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-6 bg-gold" : "w-1.5 bg-bone/20"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="text-bone-dim hover:text-gold transition-colors"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
