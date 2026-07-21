"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-noir"
    >
      {/* Background — atmospheric placeholder until real photography is dropped in */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 60% at 50% 30%, rgba(201,162,39,0.16), transparent 60%), radial-gradient(ellipse 50% 50% at 85% 80%, rgba(201,162,39,0.10), transparent 55%), linear-gradient(180deg, #101010 0%, #0b0b0b 60%, #0b0b0b 100%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, #C9A227 0px, #C9A227 1px, transparent 1px, transparent 22px)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-noir/10 via-transparent to-noir" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-plaque text-gold tracking-[0.45em] text-xs sm:text-sm mb-6"
        >
          MAISON NOIRE · EST. GROOMING HOUSE
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          className="font-display italic font-medium text-bone text-4xl sm:text-6xl lg:text-7xl leading-[1.1] max-w-4xl"
        >
          Luxury Grooming <span className="text-gold not-italic">Experience</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: "easeOut" }}
          className="mt-6 text-bone-dim text-base sm:text-lg tracking-wide max-w-xl"
        >
          More than a haircut. A lifestyle.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: "easeOut" }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#booking"
            className="px-8 py-3.5 bg-gold text-noir text-sm tracking-[0.2em] rounded-sm hover:bg-gold-light transition-colors duration-300"
          >
            BOOK APPOINTMENT
          </a>
          <a
            href="#services"
            className="px-8 py-3.5 border border-bone/40 text-bone text-sm tracking-[0.2em] rounded-sm hover:border-gold hover:text-gold transition-colors duration-300"
          >
            VIEW SERVICES
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="absolute bottom-8 inset-x-0 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-bone-dim text-[10px] tracking-[0.35em]">SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-gold" size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
