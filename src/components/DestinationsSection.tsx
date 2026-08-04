import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Anchor, ArrowUpRight, Image as ImageIcon, RefreshCw, AlertCircle } from 'lucide-react';

export interface DestinationCardData {
  id: string | number;
  number: string;
  tag?: string;
  region: string;
  title: string;
  description: string;
  imageUrl: string;
  linkUrl?: string;
  ctaText?: string;
}

export interface DestinationShowcaseProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  cards?: DestinationCardData[];
  bgImageUrl?: string;
  onCardClick?: (card: DestinationCardData) => void;
  className?: string;
}

const DEFAULT_CARDS: DestinationCardData[] = [
  {
    id: 'maldives',
    number: '01',
    region: 'INDIAN OCEAN',
    title: 'Maldives',
    description: 'Crystal lagoons, secluded private atolls, and overwater sanctuaries built for ultimate tranquility.',
    imageUrl: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
    ctaText: 'View Route',
    linkUrl: '#',
  },
  {
    id: 'amalfi',
    number: '02',
    region: 'MEDITERRANEAN',
    title: 'Amalfi Coast',
    description: 'Clifftop pastel villages, Mediterranean coves, and iconic Italian coastal elegance.',
    imageUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
    ctaText: 'View Route',
    linkUrl: '#',
  },
  {
    id: 'bora-bora',
    number: '03',
    region: 'SOUTH PACIFIC',
    title: 'Bora Bora',
    description: 'Volcanic peaks rising above turquoise lagoons and private barrier reefs.',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    ctaText: 'View Route',
    linkUrl: '#',
  },
  {
    id: 'greek-islands',
    number: '04',
    region: 'AEGEAN SEA',
    title: 'Greek Islands',
    description: 'Sun-drenched Cycladic architecture, hidden sea caves, and ancient maritime heritage.',
    imageUrl: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
    ctaText: 'View Route',
    linkUrl: '#',
  },
];

const DEFAULT_BG_IMAGE = 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=2000&q=80';

export const DestinationCard: React.FC<{
  card: DestinationCardData;
  index: number;
  featured?: boolean;
  onClick?: (card: DestinationCardData) => void;
}> = ({ card, index, featured = false, onClick }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const handleImageLoad = () => {
    setImageLoaded(true);
    setImageError(false);
  };

  const handleImageError = () => {
    setImageLoaded(false);
    setImageError(true);
  };

  const handleRetry = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImageError(false);
    setImageLoaded(false);
    setRetryKey((prev) => prev + 1);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 * index, ease: [0.215, 0.61, 0.355, 1] }}
      whileHover={{ y: -6 }}
      onClick={() => onClick?.(card)}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/40 p-6 md:p-7 backdrop-blur-md transition-all duration-500 hover:border-white/25 hover:bg-neutral-900/60 hover:shadow-2xl hover:shadow-black/70 focus-within:ring-2 focus-within:ring-white/40 cursor-pointer ${featured ? 'min-h-95 lg:min-h-110' : 'min-h-95'}`}
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <AnimatePresence>
          {!imageLoaded && !imageError && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 bg-neutral-800/80 animate-pulse flex items-center justify-center"
            >
              <div className="flex flex-col items-center gap-2 text-neutral-500">
                <ImageIcon className="w-7 h-7 animate-bounce opacity-40" />
                <span className="text-[10px] uppercase tracking-wider font-mono opacity-60">Loading...</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {imageError && (
          <div className="absolute inset-0 bg-neutral-900/90 flex flex-col items-center justify-center p-4 text-center">
            <AlertCircle className="w-7 h-7 text-amber-500/80 mb-2" />
            <p className="text-[11px] text-neutral-400 mb-3 font-mono">Failed to load image</p>
            <button
              onClick={handleRetry}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[11px] text-white transition-colors border border-white/10"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {!imageError && (
          <motion.img
            key={`${card.imageUrl}-${retryKey}`}
            src={card.imageUrl}
            alt={card.title}
            onLoad={handleImageLoad}
            onError={handleImageError}
            loading="lazy"
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: imageLoaded ? 0.65 : 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-80"
          />
        )}

        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/10 to-transparent group-hover:via-black/20 transition-colors duration-500" />
      </div>

      <div className="z-10 flex items-center justify-start">
        <div className="flex h-9 w-10 items-center justify-center rounded-lg border border-white/20 bg-neutral-900/40 text-xs font-mono font-medium text-white/90 backdrop-blur-md group-hover:border-white/40 group-hover:bg-white/10 transition-colors duration-300">
          {card.number}
        </div>
      </div>

      <div className="z-10 mt-auto pt-6 flex flex-col gap-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-300/90 group-hover:text-amber-200 transition-colors duration-300">
          {card.region}
        </span>
        <h3 className={`font-bold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-0.5 ${featured ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}>
          {card.title}
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-neutral-300/90 leading-relaxed font-normal line-clamp-3">
          {card.description}
        </p>

        <div className="mt-5 pt-4 border-t border-white/10 group-hover:border-white/20 transition-colors duration-300 flex items-center justify-between text-xs font-medium text-neutral-200 group-hover:text-white">
          <div className="flex items-center gap-2">
            <Anchor className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition-colors duration-300" />
            <span className="tracking-wide">{card.ctaText || 'View Route'}</span>
          </div>
          <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
        </div>
      </div>
    </motion.article>
  );
};

export const DestinationShowcase: React.FC<DestinationShowcaseProps> = ({
  eyebrow = 'SECTION 2 — DESTINATIONS',
  title = 'Where Will the Horizon Take You?',
  description = 'From secluded tropical islands to iconic coastal cities, every destination is selected for its beauty, exclusivity, and unforgettable atmosphere.',
  cards = DEFAULT_CARDS,
  bgImageUrl = DEFAULT_BG_IMAGE,
  onCardClick,
  className = '',
}) => {
  const [bgLoaded, setBgLoaded] = useState(false);
  const featuredCard = cards[0];
  const gridCards = cards.slice(1);

  return (
    <section className={`relative min-h-screen w-full overflow-hidden bg-black/40 backdrop-blur-xs text-white font-sans selection:bg-amber-500/30 selection:text-amber-200 ${className} border-t border-white/10`}>
      <div className="absolute inset-0 -z-20 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20 flex flex-col gap-8 md:gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-5 flex flex-col justify-center py-4 lg:pr-4"
          >
            <span className="text-xs font-medium uppercase tracking-widest text-neutral-400 mb-3">
              {eyebrow}
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-6">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-normal max-w-lg">
              {description}
            </p>
          </motion.div>

          {featuredCard && (
            <div className="lg:col-span-7">
              <DestinationCard card={featuredCard} index={0} featured={true} onClick={onCardClick} />
            </div>
          )}
        </div>

        {gridCards.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gridCards.map((card, idx) => (
              <DestinationCard key={card.id || idx} card={card} index={idx + 1} onClick={onCardClick} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export const DestinationsSection: React.FC = () => <DestinationShowcase />;

export default DestinationsSection;
