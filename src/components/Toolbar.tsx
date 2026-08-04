import React from 'react';
import { Download, Code, Edit3, Fullscreen, Sparkles, RefreshCw } from 'lucide-react';

interface ToolbarProps {
  onExportImage: () => void;
  onOpenCode: () => void;
  onOpenEditor: () => void;
  onToggleFullscreen: () => void;
  onResetToOriginal: () => void;
  isFullscreen: boolean;
  isExporting: boolean;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  onExportImage,
  onOpenCode,
  onOpenEditor,
  onToggleFullscreen,
  onResetToOriginal,
  isFullscreen,
  isExporting,
}) => {
  if (isFullscreen) {
    return (
      <button
        onClick={onToggleFullscreen}
        className="fixed top-4 right-4 z-50 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-3.5 py-2 rounded-full text-xs font-medium border border-white/20 transition-all flex items-center gap-2 cursor-pointer shadow-lg"
      >
        <Fullscreen className="w-3.5 h-3.5" /> Exit Fullscreen
      </button>
    );
  }

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-40 bg-zinc-900/90 text-white border border-zinc-800 backdrop-blur-xl px-4 py-2 rounded-full shadow-2xl flex items-center gap-2 max-w-[95vw] sm:max-w-none overflow-x-auto">
      <div className="flex items-center gap-2 pr-3 border-r border-zinc-800">
        <Sparkles className="w-4 h-4 text-white" />
        <span className="text-xs font-bold tracking-wider uppercase text-white">
          Travel Yacht Banner Studio
        </span>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          onClick={onExportImage}
          disabled={isExporting}
          className="px-3 py-1.5 rounded-full text-xs font-medium bg-white text-black hover:bg-zinc-200 transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
        >
          <Download className="w-3.5 h-3.5" />
          {isExporting ? 'Exporting...' : 'Export PNG'}
        </button>

        <button
          onClick={onOpenCode}
          className="px-3 py-1.5 rounded-full text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <Code className="w-3.5 h-3.5" />
          Get Code
        </button>

        <button
          onClick={onOpenEditor}
          className="px-3 py-1.5 rounded-full text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <Edit3 className="w-3.5 h-3.5" />
          Edit Text
        </button>

        <button
          onClick={onResetToOriginal}
          className="p-1.5 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          title="Reset to Reference Design"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={onToggleFullscreen}
          className="p-1.5 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          title="Full Screen View"
        >
          <Fullscreen className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
