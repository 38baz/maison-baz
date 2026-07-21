"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import ImagePlate from "./ImagePlate";

const INFO = [
  { icon: MapPin, label: "Address", value: "14 Rue des Artisans, 75003 Paris" },
  { icon: Phone, label: "Phone", value: "+33 1 42 00 18 27" },
  { icon: Mail, label: "Email", value: "hello@maisonnoire.paris" },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-anthracite py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <span className="font-plaque text-gold text-xs tracking-[0.4em]">
            VISIT US
          </span>
          <h2 className="mt-5 font-display italic text-3xl sm:text-4xl lg:text-5xl text-bone">
            Contact
          </h2>

          <div className="mt-10 space-y-6">
            {INFO.map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <item.icon className="text-gold mt-1" size={20} strokeWidth={1.5} />
                <div>
                  <p className="text-xs tracking-[0.2em] text-bone-dim/70">
                    {item.label.toUpperCase()}
                  </p>
                  <p className="text-bone mt-1">{item.value}</p>
                </div>
              </div>
            ))}
            <div className="flex items-start gap-4">
              <Clock className="text-gold mt-1" size={20} strokeWidth={1.5} />
              <div>
                <p className="text-xs tracking-[0.2em] text-bone-dim/70">
                  HOURS
                </p>
                <p className="text-bone mt-1">Monday – Saturday: 09:00 – 20:00</p>
                <p className="text-bone">Sunday: 10:00 – 17:00</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <ImagePlate label="Google Map — Maison Noire, Paris" className="h-96 w-full" />
        </motion.div>
      </div>
    </section>
  );
}
