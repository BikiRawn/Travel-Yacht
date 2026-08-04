import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  UtensilsCrossed,
  Sun,
  Heart,
  Waves,
  Headphones,
  BedDouble,
  ArrowUpRight,
  RefreshCw,
  ImageOff,
  Sparkles,
} from 'lucide-react';

type ImageStatus = 'loading' | 'success' | 'error';

type AmenityItem = {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  fallbackImageUrl?: string;
  iconName: 'suite' | 'dining' | 'sun' | 'spa' | 'waves' | 'concierge';
  ctaText?: string;
  ctaUrl?: string;
};

interface ResponsiveImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  aspectRatioClassName?: string;
  overlayGradient?: boolean;
  onStatusChange?: (status: ImageStatus) => void;
  showBadgeOnSuccess?: boolean;
}

const DEFAULT_AMENITIES: AmenityItem[] = [
  {
    id: '01',
    number: '01',
    title: 'Private Suites',
    shortDescription: 'Panoramic ocean-view master staterooms with bespoke linens and private balconies.',
    fullDescription:
      'Panoramic ocean-view master staterooms with bespoke linens, automated climate controls, marble en-suite bath, and secluded private bow balconies.',
    imageUrl: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=80',
    fallbackImageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=80',
    iconName: 'suite',
    ctaText: 'Explore Amenity',
    ctaUrl: '#suites',
  },
  {
    id: '02',
    number: '02',
    title: 'Concierge Service',
    shortDescription: '24/7 dedicated butler service catering seamlessly to every personalized request.',
    fullDescription:
      'Round-the-clock multilingual executive butler service, bespoke excursion planning, and white-glove hospitality.',
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80',
    fallbackImageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80',
    iconName: 'concierge',
    ctaText: 'View Amenity',
    ctaUrl: '#concierge',
  },
  {
    id: '03',
    number: '03',
    title: 'Infinity Deck',
    shortDescription: 'Spacious outdoor sun lounges, heated saltwater plunges, and stargazing bow terraces.',
    fullDescription:
      'Spacious outdoor teak sun lounges, temperature-controlled saltwater infinity plunge pools, and stargazing bow observation decks.',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80',
    fallbackImageUrl: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=80',
    iconName: 'sun',
    ctaText: 'View Amenity',
    ctaUrl: '#infinity-deck',
  },
  {
    id: '04',
    number: '04',
    title: 'Wellness & Spa',
    shortDescription: 'On-demand massage therapists, ocean-view saunas, and sunrise yoga sessions.',
    fullDescription:
      'On-demand licensed massage therapists, cedarwood ocean-view saunas, and guided sunrise mindfulness sessions on the upper deck.',
    imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1600&q=80',
    fallbackImageUrl: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1600&q=80',
    iconName: 'spa',
    ctaText: 'View Amenity',
    ctaUrl: '#wellness',
  },
  {
    id: '05',
    number: '05',
    title: 'Water Activities',
    shortDescription: 'Private tenders, sea bobs, paddleboards, and guided deep-sea snorkeling gear.',
    fullDescription:
      'Electric seabobs, hydrofoil boards, private scuba tenders, and guided marine biologist deep-sea excursions.',
    imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600&q=80',
    fallbackImageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80',
    iconName: 'waves',
    ctaText: 'View Amenity',
    ctaUrl: '#water-activities',
  }
];

const ResponsiveImage: React.FC<ResponsiveImageProps> = ({
  src,
  fallbackSrc,
  alt,
  className = '',
  containerClassName = '',
  aspectRatioClassName = 'aspect-video md:aspect-[16/9]',
  overlayGradient = true,
  onStatusChange,
  showBadgeOnSuccess = false,
}) => {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [status, setStatus] = useState<ImageStatus>('loading');
  const [hasTriedFallback, setHasTriedFallback] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    setCurrentSrc(src);
    setStatus('loading');
    setHasTriedFallback(false);
  }, [src]);

  const handleLoad = () => {
    setStatus('success');
    onStatusChange?.('success');
  };

  const handleError = () => {
    if (fallbackSrc && !hasTriedFallback && fallbackSrc !== currentSrc) {
      setHasTriedFallback(true);
      setCurrentSrc(fallbackSrc);
      setStatus('loading');
    } else {
      setStatus('error');
      onStatusChange?.('error');
    }
  };

  const handleManualRetry = (event: React.MouseEvent) => {
    event.stopPropagation();
    setStatus('loading');
    setRetryCount((previous) => previous + 1);
    const cacheBuster = src.includes('?') ? `&retry=${Date.now()}` : `?retry=${Date.now()}`;
    setCurrentSrc(`${src}${cacheBuster}`);
  };

  return (
    <div className={`relative overflow-hidden group/img bg-slate-900/80 rounded-2xl ${containerClassName} ${aspectRatioClassName}`}>
      <AnimatePresence>
        {status === 'loading' && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-900/90 backdrop-blur-md overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 bg-linear-to-r from-transparent via-amber-500/10 to-transparent"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
            />
            <div className="relative z-10 flex flex-col items-center gap-2">
              <div className="w-9 h-9 rounded-full border-2 border-amber-500/30 border-t-amber-400 animate-spin flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-amber-400/80 animate-pulse" />
              </div>
              <span className="text-xs font-mono tracking-wider text-amber-200/60 uppercase">
                Loading High-Res Image...
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {status === 'error' && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/95 border border-red-500/20 p-6 text-center">
          <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mb-3">
            <ImageOff className="w-5 h-5 text-red-400" />
          </div>
          <p className="text-xs font-medium text-slate-300 mb-1">Failed to load image</p>
          <p className="text-[11px] text-slate-500 max-w-50 truncate mb-3" title={currentSrc}>
            {currentSrc}
          </p>
          <button
            onClick={handleManualRetry}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-medium transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Retry Link
          </button>
        </div>
      )}

      <motion.img
        key={`${currentSrc}-${retryCount}`}
        src={currentSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={handleLoad}
        onError={handleError}
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: status === 'success' ? 1 : 1.05, opacity: status === 'success' ? 1 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover/img:scale-105 ${className}`}
      />

      {overlayGradient && status === 'success' && (
        <div className="absolute inset-0 z-10 bg-linear-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-60 group-hover/img:opacity-40 transition-opacity duration-500 pointer-events-none" />
      )}

      {showBadgeOnSuccess && status === 'success' && (
        <div className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-slate-950/70 backdrop-blur-md border border-amber-500/30 text-[10px] font-mono tracking-wider text-amber-300 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 pointer-events-none">
          External Link Loaded
        </div>
      )}
    </div>
  );
};

interface LuxuryShowcaseProps {
  sectionBadge?: string;
  title?: string;
  description?: string;
  items?: AmenityItem[];
  activeId?: string;
  defaultActiveId?: string;
  onSelectAmenity?: (item: AmenityItem) => void;
  autoRotate?: boolean;
  autoRotateInterval?: number;
  className?: string;
}

export const LuxuryShowcase: React.FC<LuxuryShowcaseProps> = ({
  sectionBadge = 'SECTION 4 — LIFE ONBOARD',
  title = 'Luxury Lives in Every Detail',
  description = "Every space aboard is designed for comfort, privacy, and elegance. Whether you're enjoying a sunset dinner on the deck, relaxing in a private suite, or watching the stars from the bow, every moment feels exceptional.",
  items = DEFAULT_AMENITIES,
  activeId,
  defaultActiveId = '01',
  onSelectAmenity,
  autoRotate = false,
  autoRotateInterval = 6000,
  className = '',
}) => {
  const [selectedId, setSelectedId] = useState(activeId || defaultActiveId || items[0]?.id || '01');

  useEffect(() => {
    if (activeId !== undefined) {
      setSelectedId(activeId);
    }
  }, [activeId]);

  useEffect(() => {
    if (!autoRotate || items.length === 0) return;

    const interval = window.setInterval(() => {
      setSelectedId((current) => {
        const currentIndex = items.findIndex((item) => item.id === current);
        const nextIndex = (currentIndex + 1) % items.length;
        const nextItem = items[nextIndex];

        if (nextItem) {
          onSelectAmenity?.(nextItem);
          return nextItem.id;
        }

        return current;
      });
    }, autoRotateInterval);

    return () => window.clearInterval(interval);
  }, [autoRotate, autoRotateInterval, items, onSelectAmenity]);

  const activeItem = items.find((item) => item.id === selectedId) || items[0] || DEFAULT_AMENITIES[0];

  const handleCardClick = (item: AmenityItem) => {
    setSelectedId(item.id);
    onSelectAmenity?.(item);
  };

  const renderIcon = (iconName: AmenityItem['iconName']) => {
    const iconClasses = 'w-4 h-4 text-amber-400';

    switch (iconName) {
      case 'dining':
        return <UtensilsCrossed className={iconClasses} />;
      case 'sun':
        return <Sun className={iconClasses} />;
      case 'spa':
        return <Heart className={iconClasses} />;
      case 'waves':
        return <Waves className={iconClasses} />;
      case 'concierge':
        return <Headphones className={iconClasses} />;
      case 'suite':
      default:
        return <BedDouble className={iconClasses} />;
    }
  };

  return (
    <section className={`w-full bg-black/40 backdrop-blur-xs text-slate-100 border-t border-white/10 py-10 md:py-16 px-4 md:px-8 lg:px-12 relative overflow-hidden ${className}`}>
      <div className="relative w-full max-w-335 mx-auto">
        <div className="absolute inset-0 z-0 overflow-hidden rounded-3xl opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-cover bg-center blur-3xl scale-110" style={{ backgroundImage: `url(${activeItem.imageUrl})` }} />
          <div className="absolute inset-0 bg-[#07090e]/85" />
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-8">
          <div className="lg:col-span-5 flex flex-col justify-center pr-0 lg:pr-6 py-2">
            <div className="mb-4">
              <span className="text-[11px] font-mono font-medium tracking-[0.2em] text-slate-400 uppercase">
                {sectionBadge}
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1] mb-4">
              {title}
            </h2>

            <div className="w-10 h-0.5 bg-amber-400 mb-6" />

            <p className="text-slate-300 text-sm leading-relaxed font-normal max-w-md">
              {description}
            </p>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              layout
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-full min-h-90 rounded-2xl border border-slate-800/90 backdrop-blur-xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-stretch justify-between shadow-2xl overflow-hidden group/featured"
            >
              <div className="flex-1 flex flex-col justify-between z-10 pr-0 md:pr-4">
                <div>
                  <div className="text-xs font-mono text-slate-400 font-medium tracking-widest">
                    {activeItem.number}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white mt-8 mb-3 tracking-tight">
                    {activeItem.title}
                  </h3>

                  <div className="w-9 h-0.5 bg-amber-400 mb-4" />

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal max-w-sm">
                    {activeItem.fullDescription}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <a
                    href={activeItem.ctaUrl || '#'}
                    onClick={(event) => {
                      if (!activeItem.ctaUrl || activeItem.ctaUrl.startsWith('#')) {
                        event.preventDefault();
                      }
                    }}
                    className="w-full flex items-center justify-between text-xs font-semibold text-white hover:text-amber-300 transition-colors group/link"
                  >
                    <span>{activeItem.ctaText || 'Explore Amenity'}</span>
                    <ArrowUpRight className="w-4 h-4 text-amber-400 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                </div>
              </div>

              <div className="w-full md:w-[54%] min-h-55 md:min-h-75 relative rounded-xl overflow-hidden z-10 shrink-0">
                <ResponsiveImage
                  src={activeItem.imageUrl}
                  fallbackSrc={activeItem.fallbackImageUrl}
                  alt={activeItem.title}
                  containerClassName="w-full h-full rounded-xl"
                  aspectRatioClassName="h-full min-h-[220px]"
                  overlayGradient={true}
                  showBadgeOnSuccess={true}
                />
              </div>
            </motion.div>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {items.map((item) => {
            const isSelected = item.id === activeItem.id;

            return (
              <motion.div
                key={item.id}
                onClick={() => handleCardClick(item)}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className={`relative cursor-pointer rounded-2xl p-5 sm:p-6 flex flex-col justify-between min-h-70 transition-all duration-300 group ${
                  isSelected
                    ? 'bg-[#0e131d] border-2 border-amber-500/80 shadow-xl shadow-amber-500/10'
                    : 'bg-[#0c1017]/80 border border-slate-800/80 hover:bg-[#0f141f] hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-9 h-9 rounded-full bg-[#131924] border border-slate-800 flex items-center justify-center group-hover:border-amber-500/40 transition-colors">
                    {renderIcon(item.iconName)}
                  </div>

                  <span className="text-xs font-mono text-slate-400 font-medium">
                    {item.number}
                  </span>
                </div>

                <div className="flex-1 mb-6">
                  <h4 className="text-base sm:text-lg font-bold text-white mb-2.5 tracking-tight group-hover:text-amber-200 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-slate-400 text-xs leading-relaxed font-normal line-clamp-4">
                    {item.shortDescription}
                  </p>
                </div>

                <div>
                  <div className="w-8 h-px bg-slate-800 mb-4 group-hover:bg-amber-500/30 transition-colors" />
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-300 group-hover:text-amber-300 transition-colors">
                    <span>{item.ctaText || 'View Amenity'}</span>
                    <ArrowUpRight className="w-4 h-4 text-amber-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const LifeOnboardSection: React.FC = () => <LuxuryShowcase />;

export default LuxuryShowcase;
