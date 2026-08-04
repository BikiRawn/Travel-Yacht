import { BannerConfig, BannerSlide } from './types';

export const initialBannerConfig: BannerConfig = {
  logoText: 'TRAVEL YACHT',
  navLinks: ['Destinations', 'Activities', 'About Us'],
  seeMoreText: 'SEE MORE',
  backgroundColor: '#000000',
  textColor: '#ffffff',
  fontFamily: 'DM Sans',
};

export const bannerSlides: BannerSlide[] = [
  {
    id: 'The Maldives',
    slideNumber: '01',
    totalSlides: '04',
    eyebrow: 'BEGIN YOUR VOYAGE',
    title: 'The Maldives',
    destinations: [
      { id: '1', title: 'North Male Atoll', subtitle: 'Private Escape' },
      { id: '2', title: 'Vaadhoo Island', subtitle: 'Bioluminescent Beach' },
      { id: '3', title: 'Baa Atoll', subtitle: 'Luxury Retreat' },
    ],
  },
  {
    id: 'Amalfi Coast',
    slideNumber: '02',
    totalSlides: '04',
    eyebrow: 'LUXURY ESCAPES',
    title: 'Amalfi Coast',
    destinations: [
      { id: '1', title: 'Positano', subtitle: 'Cliffside Escape' },
      { id: '2', title: 'Capri', subtitle: 'Luxury Marina' },
      { id: '3', title: 'Sorrento', subtitle: 'Mediterranean Cruise' },
    ],
  },
  {
    id: 'Greek Isles',
    slideNumber: '03',
    totalSlides: '04',
    eyebrow: 'PRIVATE YACHT EXPERIENCE',
    title: 'Greek Isles',
    destinations: [
      { id: '1', title: 'Santorini', subtitle: 'Sunset Voyage' },
      { id: '2', title: 'Mykonos', subtitle: 'Luxury Harbor' },
      { id: '3', title: 'Paros', subtitle: 'Hidden Beaches' },
    ],
  },
  {
    id: 'Bora Bora',
    slideNumber: '04',
    totalSlides: '04',
    eyebrow: 'LUXURY YACHT VOYAGES',
    title: 'Bora Bora',
    destinations: [
      { id: '1', title: 'Matira Beach', subtitle: 'Crystal Lagoon' },
      { id: '2', title: 'Mount Otemanu', subtitle: 'Island Adventure' },
      { id: '3', title: 'Private Motu', subtitle: 'Exclusive Escape' },
    ],
  },
];
