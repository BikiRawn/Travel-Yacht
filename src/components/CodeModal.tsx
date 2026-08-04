import React, { useState } from 'react';
import { X, Copy, Check } from 'lucide-react';
import { BannerConfig, BannerSlide } from '../types';

interface CodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: BannerConfig;
  slide: BannerSlide;
}

export const CodeModal: React.FC<CodeModalProps> = ({ isOpen, onClose, config, slide }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const generatedCode = `<!-- DM Sans Font Requirement in <head> -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap" rel="stylesheet">

<!-- Black & White Travel Yacht Banner -->
<div className="w-full h-screen bg-black text-white relative flex flex-col justify-between overflow-hidden p-6 md:p-12 font-['DM_Sans',sans-serif]">
  <!-- Header -->
  <header className="flex items-center justify-between w-full z-20 relative">
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 38 18" className="w-8 h-5 text-white fill-none stroke-current stroke-[2.5]" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 16 L10 5 L18 16 L26 3 L36 16" />
        <path d="M12 9 L15 13" />
      </svg>
      <span className="font-bold text-base md:text-lg tracking-[0.25em] text-white">${config.logoText}</span>
    </div>
    <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-white tracking-wide">
      ${config.navLinks.map((link) => `<a href="#" className="hover:opacity-70 transition-opacity">${link}</a>`).join('\n      ')}
    </nav>
    <button className="border border-white/30 rounded-lg p-2.5 bg-white/5 hover:bg-white/15 transition-all">
      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>
  </header>

  <!-- Left Sidebar -->
  <div className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 flex flex-col justify-between items-center h-[65%] z-20">
    <div className="flex flex-col gap-6 items-center text-white">
      <!-- Facebook, Twitter, Instagram Icons -->
    </div>
    <div className="flex flex-col items-center gap-5 mt-auto">
      <div className="w-px h-12 bg-white/50"></div>
      <span className="[writing-mode:vertical-rl] rotate-180 text-[11px] tracking-[0.35em] font-medium text-white uppercase">${config.seeMoreText}</span>
    </div>
  </div>

  <!-- Hero Content -->
  <main className="absolute inset-0 flex flex-col items-center justify-center z-10 px-4">
    <span className="text-xs sm:text-sm md:text-base font-semibold tracking-[0.6em] text-white/90 uppercase mb-2 md:mb-4 ml-[0.5em]">${slide.eyebrow}</span>
    <h1 className="text-6xl sm:text-8xl md:text-[130px] lg:text-[160px] font-bold tracking-tight text-white leading-none">${slide.title}</h1>
  </main>

  <!-- Bottom Cards -->
  <div className="absolute bottom-6 md:bottom-12 left-1/2 -translate-x-1/2 md:left-[32%] md:translate-x-0 z-20 flex flex-wrap sm:flex-nowrap items-center gap-3 md:gap-4">
    ${slide.destinations
      .map(
        (dest) => `<div className="border border-white/20 bg-white/5 backdrop-blur-md rounded-xl px-5 py-3.5 flex items-center gap-3.5">
      <div className="p-1.5 rounded-full bg-white/10 text-white">📍</div>
      <div className="flex flex-col">
        <span className="font-bold text-sm md:text-base text-white tracking-wide">${dest.title}</span>
        <span className="text-xs text-white/70 font-normal">${dest.subtitle}</span>
      </div>
    </div>`
      )
      .join('\n    ')}
  </div>

  <!-- Pagination Controls -->
  <div className="absolute bottom-6 md:bottom-12 right-6 md:right-12 z-20 flex items-center gap-5">
    <div className="flex items-center gap-2 text-white">
      <button className="p-1.5 rounded-full hover:bg-white/10">&lt;</button>
      <button className="p-1.5 rounded-full hover:bg-white/10">&gt;</button>
    </div>
    <div className="flex items-baseline gap-1 text-white">
      <span className="text-xl md:text-2xl font-bold tracking-tight">${slide.slideNumber}</span>
      <span className="text-xs md:text-sm text-white/70">/ ${slide.totalSlides}</span>
    </div>
  </div>
</div>`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden text-zinc-100">
        <div className="flex items-center justify-between p-4 px-6 border-b border-zinc-800">
          <h3 className="font-bold text-base text-white">Banner Code Snippet (HTML + Tailwind)</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto font-mono text-xs text-zinc-300 bg-zinc-950/80 leading-relaxed whitespace-pre select-all">
          {generatedCode}
        </div>

        <div className="p-4 px-6 border-t border-zinc-800 flex items-center justify-between bg-zinc-900">
          <span className="text-xs text-zinc-400">Uses pure white text, DM Sans font, and plain black background.</span>
          <button
            onClick={copyToClipboard}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-white text-black hover:bg-zinc-200 transition-colors flex items-center gap-2 cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied Code!' : 'Copy Code'}
          </button>
        </div>
      </div>
    </div>
  );
};
