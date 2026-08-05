import { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import { initialBannerConfig, bannerSlides as defaultSlides } from './data';
import { BannerConfig, BannerSlide } from './types';
import { BannerView } from './components/BannerView';
import { ExperienceSection } from './components/ExperienceSection';
import { DestinationsSection } from './components/DestinationsSection';
import { VoyageSection } from './components/VoyageSection';
import { LifeOnboardSection } from './components/LifeOnboardSection';
import { FinalDestinationSection } from './components/FinalDestinationSection';
import { CodeModal } from './components/CodeModal';
import { EditModal } from './components/EditModal';
import { SmoothScrollCanvas } from './components/SmoothScrollCanvas';

export default function App() {
  const [config, setConfig] = useState<BannerConfig>(initialBannerConfig);
  const [slides, setSlides] = useState<BannerSlide[]>(defaultSlides);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isScrollCanvasLoaded, setIsScrollCanvasLoaded] = useState(false);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const bannerRef = useRef<HTMLDivElement>(null);

  const currentSlide = slides[currentSlideIndex] || slides[0];

  const handleNextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleSelectSlide = (index: number) => {
    if (index >= 0 && index < slides.length) {
      setCurrentSlideIndex(index);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleExportImage = async () => {
    if (!bannerRef.current) return;
    setIsExporting(true);
    try {
      const dataUrl = await toPng(bannerRef.current, {
        cacheBust: true,
        quality: 1.0,
        pixelRatio: 2,
      });
      const link = document.createElement('a');
      link.download = `travel-yacht-${currentSlide.title.toLowerCase()}-banner.png`;
      link.href = dataUrl;
      link.click();
      showToast('Banner exported successfully as PNG!');
    } catch (err) {
      console.error('Failed to export banner image', err);
      showToast('Error exporting banner image');
    } finally {
      setIsExporting(false);
    }
  };

  const handleUpdateSlide = (updatedSlide: BannerSlide) => {
    const newSlides = [...slides];
    newSlides[currentSlideIndex] = updatedSlide;
    setSlides(newSlides);
  };

  const handleResetToOriginal = () => {
    setConfig(initialBannerConfig);
    setSlides(defaultSlides);
    setCurrentSlideIndex(0);
    showToast('Reset to reference banner design');
  };

  return (
    <div className="min-h-screen bg-black text-white relative font-['DM_Sans',sans-serif] selection:bg-white selection:text-black">
      {/* Background Smooth Scroll Animation */}
      <SmoothScrollCanvas onLoaded={() => setIsScrollCanvasLoaded(true)} />

      {!isScrollCanvasLoaded && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black text-white pointer-events-auto">
          <div className="flex flex-col items-center gap-4 px-6 text-center">
            <div className="h-16 w-16 rounded-full border-4 border-white/15 border-t-white animate-spin" />
            <p className="text-[11px] uppercase tracking-[0.35em] text-zinc-400 font-medium">
              Loading
            </p>
          </div>
        </div>
      )}

      {/* Foreground Content Layout */}
      <div className="relative z-10 w-full">
        {/* Main Hero Section / Banner */}
        <div className="w-full max-w-[1920px] mx-auto overflow-hidden shadow-2xl relative bg-black/40">
          <BannerView
            config={{ ...config, backgroundColor: 'transparent' }}
            slide={currentSlide}
            onNextSlide={handleNextSlide}
            onPrevSlide={handlePrevSlide}
            onSelectSlide={handleSelectSlide}
            currentSlideIndex={currentSlideIndex}
            totalSlidesCount={slides.length}
            bannerRef={bannerRef}
          />
        </div>

        {/* SECTION 1 — The Experience */}
        <div className="w-full max-w-[1920px] mx-auto">
          <ExperienceSection />
        </div>

        {/* SECTION 2 — Destinations */}
        <div className="w-full max-w-[1920px] mx-auto">
          <DestinationsSection />
        </div>

        {/* SECTION 3 — The Voyage */}
        <div className="w-full max-w-[1920px] mx-auto">
          <VoyageSection />
        </div>

        {/* SECTION 4 — Life Onboard */}
        <div className="w-full max-w-[1920px] mx-auto">
          <LifeOnboardSection />
        </div>

        {/* SECTION 5 — Final Destination */}
        <div className="w-full max-w-[1920px] mx-auto">
          <FinalDestinationSection onReserveClick={() => showToast('Reservation inquiry initiated!')} />
        </div>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-zinc-900 border border-zinc-700 text-white text-xs px-4 py-2.5 rounded-full shadow-2xl animate-fade-in font-medium">
          {toastMessage}
        </div>
      )}

      {/* Modals */}
      <CodeModal
        isOpen={isCodeModalOpen}
        onClose={() => setIsCodeModalOpen(false)}
        config={config}
        slide={currentSlide}
      />

      <EditModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        config={config}
        slide={currentSlide}
        onUpdateConfig={setConfig}
        onUpdateSlide={handleUpdateSlide}
        onReset={handleResetToOriginal}
      />
    </div>
  );
}
