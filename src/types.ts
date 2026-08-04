export interface DestinationCard {
  id: string;
  title: string;
  subtitle: string;
}

export interface BannerSlide {
  id: string;
  slideNumber: string;
  totalSlides: string;
  eyebrow: string;
  title: string;
  destinations: DestinationCard[];
}

export interface BannerConfig {
  logoText: string;
  navLinks: string[];
  seeMoreText: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: string;
}
