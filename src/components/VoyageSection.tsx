import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sun,
  Waves,
  Moon,
  ShieldCheck,
  Anchor,
  Compass,
  ArrowRight,
  Loader2,
  RefreshCw,
  ImageOff,
} from 'lucide-react';

export interface VoyageFeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: 'horizon' | 'waves' | 'moon' | 'shield' | 'compass' | 'anchor';
  imageUrl: string;
  imageAlt: string;
  badgeTitle: string;
  badgeSubtitle: string;
}

export interface VoyageShowcaseProps {
  sectionTag?: string;
  title?: string;
  description?: string;
  backgroundImageUrl?: string;
  items?: VoyageFeatureItem[];
  defaultActiveId?: string;
  ctaText?: string;
  ctaHref?: string;
  onCtaClick?: React.MouseEventHandler<HTMLAnchorElement>;
  onItemSelect?: (item: VoyageFeatureItem) => void;
  simulatedLoadDelayMs?: number;
  forceError?: boolean;
  className?: string;
}

const DEFAULT_BACKGROUND_IMAGE = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80';

export const DEFAULT_VOYAGE_ITEMS: VoyageFeatureItem[] = [
  {
    id: 'golden-horizons',
    number: '01',
    title: 'Golden Horizons',
    description: 'Witness panoramic sunrises and amber dusk views from open waters unaffected by city light.',
    iconName: 'horizon',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Golden horizon ocean sunrise',
    badgeTitle: 'Golden Horizons',
    badgeSubtitle: 'Panoramic sunrises over calm waters',
  },
  {
    id: 'endless-blue-waters',
    number: '02',
    title: 'Endless Blue Waters',
    description: 'Navigate pure deep ocean channels and untouched maritime marine routes.',
    iconName: 'waves',
    imageUrl: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Endless blue deep ocean waters',
    badgeTitle: 'Endless Blue Waters',
    badgeSubtitle: 'Pure deep ocean channels',
  },
  {
    id: 'illuminated-nights',
    number: '03',
    title: 'Illuminated Nights',
    description: 'Experience moonlit voyages over calm waters illuminated by natural bioluminescence.',
    iconName: 'moon',
    imageUrl: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Moonlit bioluminescent night ocean',
    badgeTitle: 'Illuminated Nights',
    badgeSubtitle: 'Natural sea bioluminescence',
  },
  {
    id: 'unrivaled-comfort',
    number: '04',
    title: 'Unrivaled Comfort',
    description: 'Stabilized smooth sailing designed for effortless, uninterrupted peace at sea.',
    iconName: 'shield',
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Luxury yacht deck under full moon',
    badgeTitle: 'Unrivaled Comfort',
    badgeSubtitle: 'Effortless peace at sea',
  },
];

function ImageWithLoader({
  src,
  alt,
  simulatedLoadDelayMs = 0,
  forceError = false,
  className = '',
}: {
  src: string;
  alt: string;
  simulatedLoadDelayMs?: number;
  forceError?: boolean;
  className?: string;
}) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    setIsLoading(true);
    setHasError(false);
  }, [src, forceError, retryKey]);

  useEffect(() => {
    if (forceError) {
      setHasError(true);
      setIsLoading(false);
      return;
    }

    let isCancelled = false;
    const img = new Image();
    img.src = src;

    const handleSuccess = () => {
      if (isCancelled) return;

      if (simulatedLoadDelayMs > 0) {
        window.setTimeout(() => {
          if (!isCancelled) setIsLoading(false);
        }, simulatedLoadDelayMs);
      } else {
        setIsLoading(false);
      }
    };

    const handleError = () => {
      if (isCancelled) return;
      setHasError(true);
      setIsLoading(false);
    };

    if (img.complete) {
      handleSuccess();
    } else {
      img.onload = handleSuccess;
      img.onerror = handleError;
    }

    return () => {
      isCancelled = true;
    };
  }, [src, simulatedLoadDelayMs, forceError, retryKey]);

  const handleRetry = (event: React.MouseEvent) => {
    event.stopPropagation();
    setRetryKey((previous) => previous + 1);
  };

  return (
    <div className="relative overflow-hidden">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-900/90 backdrop-blur-md"
          >
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent animate-pulse" />
            <div className="relative flex items-center gap-2 text-slate-400 text-xs font-medium tracking-wider uppercase">
              <Loader2 className="w-4 h-4 animate-spin text-amber-400/80" />
              <span>Loading Image...</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {hasError ? (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-900/95 border border-red-500/20 p-4 text-center">
          <div className="p-3 rounded-full bg-slate-800/80 text-amber-400/80 mb-2 border border-slate-700">
            <ImageOff className="w-5 h-5" />
          </div>
          <p className="text-xs text-slate-300 font-medium">Unable to load image</p>
          <p className="text-[11px] text-slate-500 max-w-50 truncate mt-0.5 mb-3">{src}</p>
          <button
            onClick={handleRetry}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-600/50 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Retry</span>
          </button>
        </div>
      ) : (
        <img
          key={`${src}-${retryKey}`}
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover transition-all duration-700 ease-out ${isLoading ? 'scale-105 blur-md opacity-0' : 'scale-100 blur-0 opacity-100'} ${className}`}
        />
      )}

      <div className="absolute inset-0 pointer-events-none bg-linear-to-t from-slate-950/80 via-transparent to-black/20" />
    </div>
  );
}

export const VoyageShowcase: React.FC<VoyageShowcaseProps> = ({
  sectionTag = 'SECTION 3 — THE VOYAGE',
  title = 'Every Mile Tells a Story',
  description = 'As the shoreline fades behind you, the ocean reveals moments impossible to plan—golden horizons, endless blue waters, playful dolphins, and nights illuminated by the sea itself. Every voyage unfolds naturally, creating memories that stay long after the journey ends.',
  backgroundImageUrl = DEFAULT_BACKGROUND_IMAGE,
  items = DEFAULT_VOYAGE_ITEMS,
  defaultActiveId = 'golden-horizons',
  ctaText = 'Discover moments that move you',
  ctaHref = '#discover',
  onCtaClick,
  onItemSelect,
  simulatedLoadDelayMs = 0,
  forceError = false,
  className = '',
}) => {
  const [activeItemId, setActiveItemId] = useState<string>(defaultActiveId);

  const activeItem = items.find((item) => item.id === activeItemId) || items[0];

  const handleItemClick = (item: VoyageFeatureItem) => {
    setActiveItemId(item.id);
    onItemSelect?.(item);
  };

  const renderIcon = (iconName: VoyageFeatureItem['iconName'], iconClassName = 'w-5 h-5') => {
    switch (iconName) {
      case 'horizon':
        return <Sun className={iconClassName} />;
      case 'waves':
        return <Waves className={iconClassName} />;
      case 'moon':
        return <Moon className={iconClassName} />;
      case 'shield':
        return <ShieldCheck className={iconClassName} />;
      case 'compass':
        return <Compass className={iconClassName} />;
      case 'anchor':
      default:
        return <Anchor className={iconClassName} />;
    }
  };

  return (
    <section
      id="voyage-showcase"
      className={`relative min-h-screen bg-black/40 backdrop-blur-xs text-slate-100 overflow-hidden py-12 sm:py-20 px-4 sm:px-8 lg:px-16 selection:bg-white/20 selection:text-white ${className} border-t border-white/10`}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-6"
              >
                <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/4 border border-white/10 backdrop-blur-md text-[11px] font-semibold tracking-[0.25em] text-slate-300 uppercase">
                  <span>{sectionTag}</span>
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.08] mb-6"
              >
                Every Mile <br />
                Tells a Story
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-slate-300/80 text-sm sm:text-base leading-relaxed max-w-lg mb-10 font-normal"
              >
                {description}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative group rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 bg-slate-900/40 backdrop-blur-md shadow-2xl shadow-black/90"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0.5, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.5, scale: 0.99 }}
                  transition={{ duration: 0.4 }}
                >
                  <ImageWithLoader
                    src={activeItem.imageUrl}
                    alt={activeItem.imageAlt}
                    simulatedLoadDelayMs={simulatedLoadDelayMs}
                    forceError={forceError}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-4 left-4 right-4 sm:right-auto z-20">
                <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-950/70 backdrop-blur-xl border border-white/15 shadow-xl flex items-center gap-3.5 max-w-xs">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-slate-100 shrink-0">
                    <Anchor className="w-5 h-5 text-slate-200" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-semibold text-white truncate">{activeItem.badgeTitle}</h4>
                    <p className="text-xs text-slate-300/80 truncate mt-0.5">{activeItem.badgeSubtitle}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-6 relative pt-2 lg:pt-14">
            <div className="absolute left-3.25 top-8 bottom-24 w-px bg-white/10 pointer-events-none hidden sm:block" />

            <div className="space-y-4 sm:space-y-4">
              {items.map((item, idx) => {
                const isActive = item.id === activeItemId;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 * idx }}
                    onClick={() => handleItemClick(item)}
                    className="relative group cursor-pointer"
                  >
                    <div
                      className={`absolute left-2.25 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full z-20 hidden sm:block transition-all duration-300 ${
                        isActive
                          ? 'bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)] scale-125'
                          : 'bg-slate-600/60 border border-slate-900 group-hover:bg-slate-400'
                      }`}
                    />

                    <div
                      className={`relative sm:ml-8 p-5 sm:p-6 rounded-2xl sm:rounded-2xl transition-all duration-300 border flex items-center gap-4 sm:gap-5 ${
                        isActive
                          ? 'bg-slate-900/60 backdrop-blur-xl border-white/25 shadow-xl shadow-black/50'
                          : 'bg-slate-900/25 backdrop-blur-md border-white/10 hover:border-white/20 hover:bg-slate-900/40'
                      }`}
                    >
                      <div className="w-12 h-12 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center text-slate-200 shrink-0 group-hover:bg-white/10 transition-colors">
                        {renderIcon(item.iconName, 'w-5 h-5 text-slate-200')}
                      </div>

                      <div className="flex-1 min-w-0 pr-6">
                        <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight">{item.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-300/80 leading-relaxed mt-1 font-normal">{item.description}</p>
                      </div>

                      <div className="font-sans text-base sm:text-lg font-bold text-slate-500/80 tracking-wide shrink-0">
                        {item.number}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-6 pt-5 sm:ml-8 border-t border-white/10 flex items-center justify-between"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-8 h-8 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-slate-200 shrink-0">
                  <Compass className="w-4 h-4 text-slate-300" />
                </div>
                <span className="text-xs sm:text-sm text-slate-300 font-medium">{ctaText}</span>
              </div>

              <a
                href={ctaHref}
                onClick={onCtaClick}
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                aria-label={ctaText}
              >
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const VoyageSection: React.FC = () => <VoyageShowcase />;

export default VoyageShowcase;
