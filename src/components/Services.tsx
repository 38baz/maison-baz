"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import ImagePlate from "./ImagePlate";
import { CATEGORIES, SERVICES } from "@/lib/data";
import { Scissors } from "lucide-react";

export default function Services() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("Haircut");
  const filtered = SERVICES.filter((s) => s.category === active);

  return (
    <section id="services" className="bg-anthracite py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-plaque text-gold text-xs tracking-[0.4em]">
            THE MENU
          </span>
          <h2 className="mt-5 font-display italic text-3xl sm:text-4xl lg:text-5xl text-bone">
            Services & <span className="text-gold not-italic">Rituals</span>
          </h2>
          <p className="mt-5 text-bone-dim">
            Every service is performed one guest at a time — never rushed,
            never shared.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 text-xs tracking-[0.2em] rounded-sm border transition-colors duration-300 ${
                active === cat
                  ? "bg-gold text-noir border-gold"
                  : "border-bone/20 text-bone-dim hover:border-gold hover:text-gold"
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filtered.map((service) => (
            <div
              key={service.id}
              className="group bg-noir border border-gold-dim/20 rounded-sm overflow-hidden hover:border-gold/60 transition-colors duration-300"
            >
              <ImagePlate label={service.name} icon={Scissors} className="h-44 w-full" />
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg text-bone">
                    {service.name}
                  </h3>
                  <span className="font-display text-gold text-lg whitespace-nowrap">
                    ${service.price}
                  </span>
                </div>
                <p className="mt-2 text-sm text-bone-dim leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs tracking-widest text-bone-dim/70">
                    {service.duration} MIN
                  </span>
                  <a
                    href="#booking"
                    className="text-xs tracking-[0.2em] text-gold border-b border-gold/0 group-hover:border-gold/60 transition-colors duration-300"
                  >
                    BOOK NOW
                  </a>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
