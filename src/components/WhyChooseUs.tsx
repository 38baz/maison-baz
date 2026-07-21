"use client";

import { motion } from "framer-motion";
import { Crown, Users, Sparkles, Sofa, ShieldCheck, Heart } from "lucide-react";

const ITEMS = [
  { icon: Crown, title: "Luxury Experience", desc: "Every visit unfolds like a private appointment, never a queue." },
  { icon: Users, title: "Expert Barbers", desc: "Years of apprenticeship behind every chair in the house." },
  { icon: Sparkles, title: "Premium Products", desc: "Small-batch oils, balms and tonics chosen for performance." },
  { icon: Sofa, title: "Relaxing Atmosphere", desc: "Low light, warm wood, and a soundtrack tuned to slow you down." },
  { icon: ShieldCheck, title: "Hygiene First", desc: "Every tool sterilised, every station reset between guests." },
  { icon: Heart, title: "Personalized Service", desc: "Your preferences are remembered, visit after visit." },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-noir py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-plaque text-gold text-xs tracking-[0.4em]">
            WHY MAISON NOIRE
          </span>
          <h2 className="mt-5 font-display italic text-3xl sm:text-4xl lg:text-5xl text-bone">
            The Difference
          </h2>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 rounded-full border border-gold-dim/40 flex items-center justify-center">
                <item.icon className="text-gold" size={22} strokeWidth={1.5} />
              </div>
              <h3 className="mt-5 font-display text-lg text-bone">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-bone-dim leading-relaxed max-w-[220px]">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
