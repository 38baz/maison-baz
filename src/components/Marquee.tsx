"use client";

const ITEMS = [
  "HAIRCUT",
  "BEARD SCULPTING",
  "HOT TOWEL SHAVE",
  "COLORING",
  "FACIAL",
  "MANICURE",
  "ROYAL TREATMENT",
];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="relative bg-noir border-y border-gold-dim/30 py-4 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center">
            {row.map((item, i) => (
              <span
                key={`${copy}-${i}`}
                className="flex items-center font-plaque text-xs tracking-[0.35em] text-bone-dim/80"
              >
                {item}
                <span className="mx-6 text-gold">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
