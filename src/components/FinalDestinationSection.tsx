import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Compass, Anchor, ShieldCheck } from 'lucide-react';

interface FinalDestinationSectionProps {
  onReserveClick?: () => void;
}

export const FinalDestinationSection: React.FC<FinalDestinationSectionProps> = ({ onReserveClick }) => {
  return (
    <section className="w-full bg-black/40 backdrop-blur-xs text-white py-28 px-6 md:px-12 lg:px-20 border-t border-white/10 relative overflow-hidden font-['DM_Sans',sans-serif]">
      <div className="max-w-7xl mx-auto">
        {/* Main Banner Box */}
        <div className="border border-white/20 bg-white/5 backdrop-blur-md rounded-3xl p-8 sm:p-12 md:p-16 lg:p-20 relative overflow-hidden flex flex-col items-center text-center">
          {/* Subtle Accent Glow & Geometric Border Details */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-white/40 to-transparent" />
          
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-[0.4em] text-white/70 uppercase mb-4 block"
          >
            SECTION 5 — Final Destination
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white max-w-3xl leading-[1.08] mb-6"
          >
            Your Next Journey Begins Here
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed font-normal mb-10"
          >
            Some journeys end at the dock. The unforgettable ones leave you dreaming about the next horizon. Discover a new way to explore the world—one extraordinary voyage at a time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={onReserveClick}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-bold text-sm tracking-wider uppercase hover:bg-zinc-200 transition-all flex items-center justify-center gap-3 cursor-pointer shadow-xl hover:scale-[1.02]"
            >
              Reserve Your Voyage
              <ArrowRight className="w-4 h-4 text-black" />
            </button>
          </motion.div>

          {/* Key Value Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 pt-12 border-t border-white/10 w-full max-w-3xl text-left">
            <div className="flex items-center gap-3.5">
              <div className="p-2 rounded-lg bg-white/10 border border-white/20 text-white">
                <Compass className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">Custom Itineraries</span>
                <span className="text-xs text-white/60">Tailored to your route</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="p-2 rounded-lg bg-white/10 border border-white/20 text-white">
                <Anchor className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">Flexible Charters</span>
                <span className="text-xs text-white/60">Private or group voyages</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="p-2 rounded-lg bg-white/10 border border-white/20 text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">Uncompromising Safety</span>
                <span className="text-xs text-white/60">Certified maritime crew</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <div className="flex items-center gap-3">
            <svg
              viewBox="0 0 42 22"
              className="w-8 h-5 text-white fill-none stroke-current stroke-[2.3]"
              strokeLinecap="round"
              strokeLinejoin="round">
              <path d="M2 4 H20" />
              <path d="M11 4 V18" />
              <path d="M11 10 H26" />
              <path d="M26 4 L36 10 L26 16" />
            </svg>
            <span className="font-bold text-sm tracking-[0.2em] text-white">TRAVEL YACHT</span>
          </div>

          <p>© {new Date().getFullYear()} TRAVEL YACHT. All rights reserved. Crafted in pure DM Sans and monochrome elegance.</p>

          <div className="flex items-center gap-6 text-white/80">
            <a href="#destinations" className="hover:text-white transition-colors">Destinations</a>
            <a href="#activities" className="hover:text-white transition-colors">Activities</a>
            <a href="#about" className="hover:text-white transition-colors">About Us</a>
          </div>
        </footer>
      </div>
    </section>
  );
};
