import React from 'react';
import { X, Plus, Trash2, RotateCcw } from 'lucide-react';
import { BannerConfig, BannerSlide } from '../types';

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: BannerConfig;
  slide: BannerSlide;
  onUpdateConfig: (newConfig: BannerConfig) => void;
  onUpdateSlide: (newSlide: BannerSlide) => void;
  onReset: () => void;
}

export const EditModal: React.FC<EditModalProps> = ({
  isOpen,
  onClose,
  config,
  slide,
  onUpdateConfig,
  onUpdateSlide,
  onReset,
}) => {
  if (!isOpen) return null;

  const handleDestinationChange = (index: number, field: 'title' | 'subtitle', value: string) => {
    const updatedDestinations = [...slide.destinations];
    updatedDestinations[index] = { ...updatedDestinations[index], [field]: value };
    onUpdateSlide({ ...slide, destinations: updatedDestinations });
  };

  const handleAddDestination = () => {
    if (slide.destinations.length >= 4) return;
    const newDest = {
      id: Date.now().toString(),
      title: 'New Place',
      subtitle: 'Plan a trip',
    };
    onUpdateSlide({ ...slide, destinations: [...slide.destinations, newDest] });
  };

  const handleRemoveDestination = (index: number) => {
    if (slide.destinations.length <= 1) return;
    const updated = slide.destinations.filter((_, i) => i !== index);
    onUpdateSlide({ ...slide, destinations: updated });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden text-zinc-100">
        <div className="flex items-center justify-between p-4 px-6 border-b border-zinc-800">
          <h3 className="font-bold text-base text-white">Edit Banner Text & Layout</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {/* Logo & Header Settings */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Brand & Navigation</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-zinc-300 block mb-1">Logo Name</label>
                <input
                  type="text"
                  value={config.logoText}
                  onChange={(e) => onUpdateConfig({ ...config, logoText: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-white/50"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-300 block mb-1">Sidebar Text</label>
                <input
                  type="text"
                  value={config.seeMoreText}
                  onChange={(e) => onUpdateConfig({ ...config, seeMoreText: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-white/50"
                />
              </div>
            </div>
          </div>

          {/* Hero Section Settings */}
          <div className="space-y-3 pt-2 border-t border-zinc-800/80">
            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Main Hero Content</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-zinc-300 block mb-1">Eyebrow Text (Spaced)</label>
                <input
                  type="text"
                  value={slide.eyebrow}
                  onChange={(e) => onUpdateSlide({ ...slide, eyebrow: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-white/50"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-300 block mb-1">Hero Title</label>
                <input
                  type="text"
                  value={slide.title}
                  onChange={(e) => onUpdateSlide({ ...slide, title: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-white/50"
                />
              </div>
            </div>
          </div>

          {/* Bottom Destination Cards */}
          <div className="space-y-3 pt-2 border-t border-zinc-800/80">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Bottom Destination Cards</h4>
              {slide.destinations.length < 4 && (
                <button
                  onClick={handleAddDestination}
                  className="text-xs text-white bg-zinc-800 hover:bg-zinc-700 px-2.5 py-1 rounded-md flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Card
                </button>
              )}
            </div>

            <div className="space-y-3">
              {slide.destinations.map((dest, idx) => (
                <div key={dest.id} className="flex items-center gap-2 bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                  <span className="text-xs text-zinc-500 font-mono pl-1">{idx + 1}</span>
                  <input
                    type="text"
                    value={dest.title}
                    onChange={(e) => handleDestinationChange(idx, 'title', e.target.value)}
                    placeholder="Location"
                    className="flex-1 bg-zinc-900 border border-zinc-800 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-white/40"
                  />
                  <input
                    type="text"
                    value={dest.subtitle}
                    onChange={(e) => handleDestinationChange(idx, 'subtitle', e.target.value)}
                    placeholder="Action"
                    className="flex-1 bg-zinc-900 border border-zinc-800 rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-white/40"
                  />
                  {slide.destinations.length > 1 && (
                    <button
                      onClick={() => handleRemoveDestination(idx)}
                      className="p-1.5 text-zinc-500 hover:text-red-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 px-6 border-t border-zinc-800 flex items-center justify-between bg-zinc-900">
          <button
            onClick={onReset}
            className="text-xs text-zinc-400 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset to Original
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-white text-black hover:bg-zinc-200 transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
