import React from "react";

export default function Footer() {
  return (
    <footer className="bg-navy border-t border-white/10 mt-24">
      <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col sm:flex-row justify-between gap-4 text-parchment/60 text-sm">
        <p className="font-display text-lg text-parchment">Havenly</p>
        <p>&copy; {new Date().getFullYear()} Havenly Real Estate. Built for finding a place to call home.</p>
      </div>
    </footer>
  );
}
