"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { BARBERS, SERVICES } from "@/lib/data";

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="booking" className="bg-noir py-28 lg:py-36">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-plaque text-gold text-xs tracking-[0.4em]">
            RESERVE YOUR CHAIR
          </span>
          <h2 className="mt-5 font-display italic text-3xl sm:text-4xl lg:text-5xl text-bone">
            Book Your Appointment
          </h2>
          <p className="mt-5 text-bone-dim">
            Tell us what you need — we'll confirm your slot within the hour.
          </p>
        </div>

        <div className="mt-14 relative">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="confirmed"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center text-center py-20 border border-gold-dim/30 rounded-sm"
              >
                <CheckCircle2 className="text-gold" size={44} strokeWidth={1.2} />
                <h3 className="mt-5 font-display italic text-2xl text-bone">
                  Appointment Requested
                </h3>
                <p className="mt-3 text-bone-dim max-w-sm">
                  Thank you — a member of the house will confirm your booking
                  by phone or email shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-xs tracking-[0.2em] text-gold border-b border-gold/60"
                >
                  BOOK ANOTHER SLOT
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="grid sm:grid-cols-2 gap-6"
              >
                <Field label="Full Name" name="name" required />
                <Field label="Phone" name="phone" type="tel" required />
                <Field label="Email" name="email" type="email" required />
                <SelectField label="Service" name="service" options={SERVICES.map((s) => s.name)} />
                <SelectField label="Barber" name="barber" options={BARBERS} />
                <Field label="Date" name="date" type="date" required />
                <Field label="Time" name="time" type="time" required />
                <div className="sm:col-span-2">
                  <label className="block text-xs tracking-[0.2em] text-bone-dim mb-2">
                    MESSAGE
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    className="w-full bg-anthracite border border-bone/15 focus:border-gold rounded-sm px-4 py-3 text-bone outline-none transition-colors duration-300"
                    placeholder="Any preferences we should know about?"
                  />
                </div>
                <div className="sm:col-span-2 flex justify-center mt-4">
                  <button
                    type="submit"
                    className="px-10 py-3.5 bg-gold text-noir text-sm tracking-[0.2em] rounded-sm hover:bg-gold-light transition-colors duration-300"
                  >
                    CONFIRM APPOINTMENT
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs tracking-[0.2em] text-bone-dim mb-2">
        {label.toUpperCase()}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full bg-anthracite border border-bone/15 focus:border-gold rounded-sm px-4 py-3 text-bone outline-none transition-colors duration-300"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <div>
      <label className="block text-xs tracking-[0.2em] text-bone-dim mb-2">
        {label.toUpperCase()}
      </label>
      <select
        name={name}
        className="w-full bg-anthracite border border-bone/15 focus:border-gold rounded-sm px-4 py-3 text-bone outline-none transition-colors duration-300"
        defaultValue=""
      >
        <option value="" disabled>
          Select {label.toLowerCase()}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
