import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const playfair = localFont({
  src: [
    { path: "../fonts/PlayfairDisplay.ttf", style: "normal" },
    { path: "../fonts/PlayfairDisplay-Italic.ttf", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});

const cinzel = localFont({
  src: "../fonts/Cinzel.ttf",
  variable: "--font-plaque",
  display: "swap",
});

const inter = localFont({
  src: "../fonts/Inter.ttf",
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maison Noire — Luxury Grooming Experience",
  description:
    "Maison Noire is a private barbershop for the discerning gentleman — expert barbers, premium products, and a five-star grooming ritual.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${cinzel.variable} ${inter.variable} antialiased bg-noir text-bone min-h-full`}
      >
        {children}
      </body>
    </html>
  );
}
