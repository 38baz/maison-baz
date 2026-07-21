"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import ImagePlate from "./ImagePlate";
import { GALLERY_ITEMS } from "@/lib/data";

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="gallery" className="bg-noir py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-plaque text-gold text-xs tracking-[0.4em]">
            INSIDE THE HOUSE
          </span>
          <h2 className="mt-5 font-display italic text-3xl sm:text-4xl lg:text-5xl text-bone">
            Gallery
          </h2>
        </div>

        <div className="mt-14 columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          {GALLERY_ITEMS.map((item, i) => (
            <motion.button
              key={item.label}
              onClick={() => setOpen(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="mb-5 w-full block break-inside-avoid"
            >
              <ImagePlate
                label={item.label}
                className={`w-full ${item.tall ? "h-96" : "h-64"} transition-transform duration-500 hover:scale-[1.02]`}
              />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-noir/95 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setOpen(null)}
          >
            <button
              className="absolute top-6 right-6 text-bone hover:text-gold"
              onClick={() => setOpen(null)}
              aria-label="Close"
            >
              <X size={28} />
            </button>
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full"
            >
              <ImagePlate label={GALLERY_ITEMS[open].label} className="h-[420px] w-full" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
