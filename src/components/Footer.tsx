"use client";

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M15 8.5h2V5h-2.5C12.6 5 11 6.6 11 8.9V11H9v3h2v6h3v-6h2.4l.6-3H14V9.2c0-.5.3-.7.6-.7Z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M14 4v10.5a3 3 0 1 1-2.4-2.94" />
      <path d="M14 4c.3 2.2 2 3.9 4.2 4.1" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M6 18l-1.4 3.4L8 20a8 8 0 1 0-3-3Z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.6 0 1-.4.9-1l-.3-1.2c-.1-.4-.5-.6-.9-.5l-.9.3a4 4 0 0 1-2.5-2.5l.3-.9c.1-.4-.1-.8-.5-.9L9.9 8c-.6-.1-1 .3-1 .9Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-noir border-t border-gold-dim/25 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <span className="font-plaque tracking-[0.2em] text-lg text-bone">
              MAISON <span className="text-gold">NOIRE</span>
            </span>
            <p className="mt-4 text-sm text-bone-dim leading-relaxed max-w-xs">
              A private house of grooming for the discerning gentleman.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" aria-label="Instagram" className="text-bone-dim hover:text-gold transition-colors">
                <InstagramIcon />
              </a>
              <a href="#" aria-label="Facebook" className="text-bone-dim hover:text-gold transition-colors">
                <FacebookIcon />
              </a>
              <a href="#" aria-label="TikTok" className="text-bone-dim hover:text-gold transition-colors">
                <TikTokIcon />
              </a>
              <a href="#" aria-label="WhatsApp" className="text-bone-dim hover:text-gold transition-colors">
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] text-gold mb-4">EXPLORE</h4>
            <ul className="space-y-2 text-sm text-bone-dim">
              <li><a href="#about" className="hover:text-gold transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-gold transition-colors">Gallery</a></li>
              <li><a href="#testimonials" className="hover:text-gold transition-colors">Testimonials</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] text-gold mb-4">VISIT</h4>
            <ul className="space-y-2 text-sm text-bone-dim">
              <li>14 Rue des Artisans, 75003 Paris</li>
              <li>+33 1 42 00 18 27</li>
              <li>hello@maisonnoire.paris</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] text-gold mb-4">NEWSLETTER</h4>
            <p className="text-sm text-bone-dim mb-4">
              Grooming notes, once a month.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-anthracite border border-bone/15 focus:border-gold rounded-sm px-3 py-2 text-sm text-bone outline-none transition-colors"
              />
              <button className="px-4 py-2 bg-gold text-noir text-xs tracking-widest rounded-sm hover:bg-gold-light transition-colors">
                JOIN
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-gold-dim/15 text-center text-xs text-bone-dim/60 tracking-wide">
          © {new Date().getFullYear()} Maison Noire. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
