"use client";

import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ImagePlate from "./ImagePlate";
import { Award, Users, Scissors, CalendarDays } from "lucide-react";

const STATS = [
  { icon: CalendarDays, value: 14, suffix: "+", label: "Years of Craft" },
  { icon: Users, value: 8600, suffix: "+", label: "Satisfied Clients" },
  { icon: Scissors, value: 12, suffix: "", label: "Master Barbers" },
  { icon: Award, value: 6, suffix: "", label: "Industry Awards" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.floor(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-4xl sm:text-5xl text-gold">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="bg-noir py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <ImagePlate label="The Salon Floor" className="h-[420px] lg:h-[520px] w-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
        >
          <span className="font-plaque text-gold text-xs tracking-[0.4em]">
            OUR STORY
          </span>
          <h2 className="mt-5 font-display italic text-3xl sm:text-4xl lg:text-5xl text-bone leading-tight">
            A house built on the <span className="text-gold not-italic">craft</span> of grooming
          </h2>
          <p className="mt-6 text-bone-dim leading-relaxed">
            Maison Noire opened its doors over a decade ago with a single idea: that
            a haircut should feel like an occasion. What began as a two-chair studio
            has grown into a private house of grooming, where every detail — the
            weight of the towel, the temperature of the water, the patience behind
            every blade — is considered.
          </p>
          <p className="mt-4 text-bone-dim leading-relaxed">
            We train our barbers as craftsmen, not technicians. Each one brings
            years of apprenticeship and a personal signature to the chair, so
            every visit is tailored, unhurried, and exact.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-8">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col gap-2">
                <s.icon className="text-gold/70" size={20} strokeWidth={1.5} />
                <Counter value={s.value} suffix={s.suffix} />
                <span className="text-bone-dim text-sm tracking-wide">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
