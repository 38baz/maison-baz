export type Service = {
  id: string;
  name: string;
  price: number;
  duration: number;
  category: "Haircut" | "Beard" | "Hair" | "Coloring" | "Premium" | "Nails" | "Facial" | "Wax";
  description: string;
};

export const SERVICES: Service[] = [
  { id: "adult-haircut", name: "Adult Haircut", price: 35, duration: 30, category: "Haircut", description: "Precision cut tailored to your face shape, finished with a hot-towel neck cleanup." },
  { id: "kids-haircut", name: "Kids Haircut", price: 25, duration: 25, category: "Haircut", description: "Patient, gentle cut for the youngest gentlemen of the house." },
  { id: "buzz-cut", name: "Buzz Cut", price: 20, duration: 15, category: "Haircut", description: "Clean, even clipper work for a sharp, low-maintenance look." },
  { id: "skin-fade", name: "Skin Fade", price: 40, duration: 35, category: "Haircut", description: "Seamless blend from skin to length, blade-finished for definition." },
  { id: "scissor-cut", name: "Scissor Cut", price: 45, duration: 40, category: "Haircut", description: "Fully hand-scissored technique for texture and natural movement." },
  { id: "beard-trim", name: "Beard Trim", price: 20, duration: 20, category: "Beard", description: "Shape and tighten your beard line with precision detailing." },
  { id: "beard-shaping", name: "Beard Shaping", price: 28, duration: 25, category: "Beard", description: "Full architecture of the beard, sculpted to complement your features." },
  { id: "hot-towel-shave", name: "Hot Towel Shave", price: 30, duration: 30, category: "Beard", description: "Traditional straight-razor shave with hot towels and warm oils." },
  { id: "razor-shave", name: "Razor Shave", price: 32, duration: 30, category: "Beard", description: "Ultra-close razor finish for a silk-smooth result." },
  { id: "hair-wash", name: "Hair Wash", price: 12, duration: 15, category: "Hair", description: "Deep-cleansing ritual with premium botanical shampoo." },
  { id: "blow-dry", name: "Blow Dry", price: 15, duration: 15, category: "Hair", description: "Volume and finish, styled to hold." },
  { id: "hair-styling", name: "Hair Styling", price: 18, duration: 20, category: "Hair", description: "Finished look with premium pomade or clay, tailored to occasion." },
  { id: "hair-coloring", name: "Hair Coloring", price: 65, duration: 60, category: "Coloring", description: "Full-coverage colour, matched precisely to your natural tone." },
  { id: "beard-coloring", name: "Beard Coloring", price: 35, duration: 30, category: "Coloring", description: "Natural-looking beard colour to erase grey with subtlety." },
  { id: "highlights", name: "Highlights", price: 55, duration: 50, category: "Coloring", description: "Hand-painted dimension for a lived-in, sun-kissed effect." },
  { id: "vip-grooming", name: "VIP Grooming Package", price: 95, duration: 75, category: "Premium", description: "Haircut, hot towel shave, facial and hand treatment in one ritual." },
  { id: "hair-beard-combo", name: "Hair + Beard Combo", price: 55, duration: 55, category: "Premium", description: "Our signature cut paired with full beard sculpting." },
  { id: "royal-treatment", name: "Royal Grooming Package", price: 120, duration: 90, category: "Premium", description: "The complete Maison Noire experience — hair, beard, facial, hands and feet." },
  { id: "manicure", name: "Manicure", price: 30, duration: 35, category: "Nails", description: "Shape, cuticle care and buff for immaculate hands." },
  { id: "pedicure", name: "Pedicure", price: 45, duration: 45, category: "Nails", description: "Full foot treatment with soak, exfoliation and finish." },
  { id: "facial-treatment", name: "Facial Treatment", price: 50, duration: 45, category: "Facial", description: "Deep-cleansing facial suited to a gentleman's skin." },
  { id: "black-mask", name: "Black Mask", price: 25, duration: 20, category: "Facial", description: "Purifying charcoal mask to draw out impurities." },
  { id: "skin-care", name: "Skin Care", price: 40, duration: 30, category: "Facial", description: "Tailored regimen addressing your specific skin concerns." },
  { id: "nose-wax", name: "Nose Wax", price: 12, duration: 10, category: "Wax", description: "Quick, discreet grooming detail." },
  { id: "ear-wax", name: "Ear Wax", price: 12, duration: 10, category: "Wax", description: "Quick, discreet grooming detail." },
  { id: "eyebrow-trim", name: "Eyebrow Trim", price: 15, duration: 15, category: "Wax", description: "Clean, natural shaping — never over-groomed." },
];

export const CATEGORIES = [
  "Haircut",
  "Beard",
  "Hair",
  "Coloring",
  "Premium",
  "Nails",
  "Facial",
  "Wax",
] as const;

export const BARBERS = [
  "Alexandre Moreau",
  "Idris Kane",
  "Marco Belline",
  "Samuel Reyes",
];

export const TESTIMONIALS = [
  { name: "James Whitfield", role: "Regular client · 3 years", quote: "The hot towel shave alone is worth the visit — the whole ritual feels like stepping into another decade of craftsmanship.", stars: 5 },
  { name: "Daniel Okafor", role: "VIP member", quote: "Every detail is considered, from the scent of the products to the pour of the espresso while you wait.", stars: 5 },
  { name: "Louis Béranger", role: "First-time guest", quote: "I booked one haircut and left having rebooked the Royal Treatment for next month.", stars: 5 },
  { name: "Antoine Faucher", role: "Regular client · 5 years", quote: "Consistency is rare in this trade. Every barber here holds the same exacting standard.", stars: 5 },
];

export const GALLERY_ITEMS = [
  { label: "The Chair", tall: true },
  { label: "Precision Fade", tall: false },
  { label: "Hot Towel Ritual", tall: false },
  { label: "The Tool Wall", tall: true },
  { label: "Beard Sculpting", tall: false },
  { label: "Reception", tall: false },
  { label: "Straight Razor", tall: true },
  { label: "Product Bar", tall: false },
  { label: "Royal Treatment", tall: false },
];
