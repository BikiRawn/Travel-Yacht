import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Menu, ChevronLeft, ChevronRight, Facebook, Twitter, Instagram } from 'lucide-react';
import { BannerConfig, BannerSlide } from '../types';

interface BannerViewProps {
  config: BannerConfig;
  slide: BannerSlide;
  onNextSlide: () => void;
  onPrevSlide: () => void;
  onSelectSlide: (index: number) => void;
  currentSlideIndex: number;
  totalSlidesCount: number;
  bannerRef?: React.RefObject<HTMLDivElement | null>;
}

export const BannerView: React.FC<BannerViewProps> = ({
  config,
  slide,
  onNextSlide,
  onPrevSlide,
  currentSlideIndex,
  totalSlidesCount,
  bannerRef,
}) => {
  return (
    <div
      ref={bannerRef}
      className="w-full h-screen min-h-162.5 bg-black text-white relative flex flex-col justify-between overflow-hidden p-6 md:p-12 select-none"
      style={{ backgroundColor: config.backgroundColor, color: config.textColor, fontFamily: `'DM Sans', sans-serif` }}
    >
      {/* Top Header Bar */}
      <header className="flex items-center justify-between w-full z-20 relative">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer group">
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
          
          <span className="font-bold text-base md:text-lg tracking-[0.25em] text-white">
            {config.logoText}
          </span>
        </div>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-white tracking-wide">
          {config.navLinks.map((link, idx) => (
            <a
              key={idx}
              href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
              className="hover:opacity-70 transition-opacity cursor-pointer"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Right Menu Button */}
        <button
          aria-label="Open menu"
          className="border border-white/30 rounded-lg p-2.5 bg-white/5 hover:bg-white/15 transition-all cursor-pointer flex items-center justify-center"
        >
          <Menu className="w-5 h-5 text-white" />
        </button>
      </header>

      {/* Left Sidebar (Socials & See More) */}
      <div className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 flex flex-col justify-between items-center h-[65%] z-20 pointer-events-auto">
        {/* Social Icons */}
        <div className="flex flex-col gap-6 items-center text-white">
          <a href="#facebook" aria-label="Facebook" className="hover:scale-110 transition-transform cursor-pointer">
            <Facebook className="w-4 h-4 text-white" />
          </a>
          <a href="#twitter" aria-label="Twitter" className="hover:scale-110 transition-transform cursor-pointer">
            <Twitter className="w-4 h-4 text-white" />
          </a>
          <a href="#instagram" aria-label="Instagram" className="hover:scale-110 transition-transform cursor-pointer">
            <Instagram className="w-4 h-4 text-white" />
          </a>
        </div>

        {/* See More Indicator */}
        <div className="flex flex-col items-center gap-5 mt-auto">
          <div className="w-px h-12 bg-white/50" />
          <span className="writing-vertical text-[11px] tracking-[0.35em] font-medium text-white uppercase whitespace-nowrap">
            {config.seeMoreText}
          </span>
        </div>
      </div>

      {/* Center Main Hero Text */}
      <main className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="flex flex-col items-center text-center"
          >
            {/* Eyebrow */}
            <span className="text-xs sm:text-sm md:text-base font-semibold tracking-[0.5em] md:tracking-[0.6em] text-white/90 uppercase mb-2 md:mb-4 ml-[0.5em]">
              {slide.eyebrow}
            </span>

            {/* Title */}
            <h1 className="text-6xl sm:text-8xl md:text-[130px] lg:text-[160px] font-bold tracking-tight text-white leading-none font-sans">
              {slide.title}
            </h1>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Floating Destination Cards */}
      <div className="absolute bottom-6 md:bottom-12 left-1/2 -translate-x-1/2 md:left-[32%] md:translate-x-0 z-20 flex flex-wrap sm:flex-nowrap items-center gap-3 md:gap-4 max-w-[90%] md:max-w-none">
        <AnimatePresence mode="wait">
          {slide.destinations.map((dest) => (
            <motion.div
              key={dest.id + slide.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="border border-white/20 bg-white/5 backdrop-blur-md rounded-xl px-5 py-3.5 flex items-center gap-3.5 hover:border-white/60 hover:bg-white/10 transition-all cursor-pointer group min-w-40"
            >
              <div className="p-1.5 rounded-full bg-white/10 text-white group-hover:bg-white group-hover:text-black transition-colors">
                <MapPin className="w-4 h-4 shrink-0" />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-bold text-sm md:text-base text-white tracking-wide leading-snug">
                  {dest.title}
                </span>
                <span className="text-xs text-white/70 font-normal">
                  {dest.subtitle}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Right Column & Pagination Controls */}
      <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 h-36 w-0.5 bg-white/20 rounded-full z-20 flex flex-col justify-start">
        <div
          className="w-full bg-white rounded-full transition-all duration-300"
          style={{
            height: `${100 / totalSlidesCount}%`,
            transform: `translateY(${currentSlideIndex * 100}%)`,
          }}
        />
      </div>

      {/* Bottom Right Controls */}
      <div className="absolute bottom-6 md:bottom-12 right-6 md:right-12 z-20 flex items-center gap-5">
        <div className="flex items-center gap-2">
          <button
            onClick={onPrevSlide}
            aria-label="Previous slide"
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors text-white cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={onNextSlide}
            aria-label="Next slide"
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors text-white cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-baseline gap-1 text-white select-none">
          <span className="text-xl md:text-2xl font-bold tracking-tight">
            {slide.slideNumber}
          </span>
          <span className="text-xs md:text-sm font-normal text-white/70">
            / {slide.totalSlides}
          </span>
        </div>
      </div>
    </div>
  );
};
