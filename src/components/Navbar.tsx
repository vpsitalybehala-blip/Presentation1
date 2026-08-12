import React from 'react';
import { Slide, SchoolConfig } from '../types';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  MessageSquare,
  Download,
  Settings,
  Maximize2,
  Minimize2,
  GraduationCap
} from 'lucide-react';

interface Props {
  slides: Slide[];
  currentIndex: number;
  onNavigate: (index: number) => void;
  schoolConfig: SchoolConfig;
  onOpenConfig: () => void;
  onToggleGrid: () => void;
  onToggleNotes: () => void;
  showNotes: boolean;
  onExportPptx: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const Navbar: React.FC<Props> = ({
  slides,
  currentIndex,
  onNavigate,
  schoolConfig,
  onOpenConfig,
  onToggleGrid,
  onToggleNotes,
  showNotes,
  onExportPptx,
  isFullscreen,
  onToggleFullscreen
}) => {
  const currentSlide = slides[currentIndex];

  return (
    <header id="presentation-navbar" className="bg-[#0c1222]/95 border-b border-white/10 text-[#f8fafc] px-4 py-3 backdrop-blur-md sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 shadow-2xl">
      {/* Brand & Client Name */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#fb923c] to-[#ea580c] p-0.5 shadow-lg shadow-[#fb923c]/20">
          <div className="w-full h-full bg-[#0c1222] rounded-[10px] flex items-center justify-center text-[#fb923c]">
            <GraduationCap className="w-5 h-5" />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-serif font-bold text-sm sm:text-base text-white tracking-tight leading-none">
              {schoolConfig.schoolName}
            </h1>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#fb923c]/15 text-[#fb923c] border border-[#fb923c]/30 uppercase tracking-wider">
              HRMS + SMS Portfolio
            </span>
          </div>
          <p className="text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
            Presented by <span className="font-serif italic text-slate-200">{schoolConfig.presenterName}</span> ({schoolConfig.presenterRole})
          </p>
        </div>
      </div>

      {/* Center Slide Navigation Controls */}
      <div className="flex items-center gap-2 bg-[#161e31] px-3 py-1.5 rounded-2xl border border-white/10 shadow-inner">
        <button
          id="btn-prev-slide"
          disabled={currentIndex === 0}
          onClick={() => onNavigate(currentIndex - 1)}
          className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-[#1e293b] disabled:opacity-30 disabled:hover:bg-transparent transition-all"
          title="Previous Slide (Left Arrow)"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <span className="text-xs font-mono font-bold text-slate-200 px-2 min-w-[80px] text-center">
          <span className="text-[#fb923c] font-serif">{currentIndex + 1}</span> / {slides.length}
        </span>

        <button
          id="btn-next-slide"
          disabled={currentIndex === slides.length - 1}
          onClick={() => onNavigate(currentIndex + 1)}
          className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-[#1e293b] disabled:opacity-30 disabled:hover:bg-transparent transition-all"
          title="Next Slide (Right Arrow)"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Right Tools & Exporters */}
      <div className="flex items-center gap-2">
        <button
          id="btn-toggle-grid"
          onClick={onToggleGrid}
          className="p-2 rounded-xl bg-[#161e31] border border-white/10 hover:border-white/20 text-slate-300 hover:text-white text-xs font-medium flex items-center gap-1.5 transition-all shadow-md"
          title="Slide Index View"
        >
          <LayoutGrid className="w-3.5 h-3.5 text-blue-400" />
          <span className="hidden md:inline">Slide Index</span>
        </button>

        <button
          id="btn-toggle-notes"
          onClick={onToggleNotes}
          className={`p-2 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition-all shadow-md ${
            showNotes
              ? 'bg-[#fb923c]/20 border-[#fb923c]/50 text-[#fb923c]'
              : 'bg-[#161e31] border-white/10 hover:border-white/20 text-slate-300 hover:text-white'
          }`}
          title="Speaker Notes & Talk Track"
        >
          <MessageSquare className="w-3.5 h-3.5 text-[#fb923c]" />
          <span className="hidden md:inline">Pitch Notes</span>
        </button>

        <button
          id="btn-open-config"
          onClick={onOpenConfig}
          className="p-2 rounded-xl bg-[#161e31] border border-white/10 hover:border-white/20 text-slate-300 hover:text-white text-xs font-medium flex items-center gap-1.5 transition-all shadow-md"
          title="Edit School & Presenter Info"
        >
          <Settings className="w-3.5 h-3.5 text-[#fb923c]" />
          <span className="hidden lg:inline">Edit Proposal</span>
        </button>

        <button
          id="btn-export-pptx"
          onClick={onExportPptx}
          className="px-3 py-2 rounded-xl bg-gradient-to-r from-[#fb923c] to-[#ea580c] text-[#0c1222] font-bold text-xs flex items-center gap-1.5 hover:brightness-110 shadow-lg shadow-[#fb923c]/20 transition-all"
          title="Download Native PPTX Presentation File"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export PPTX</span>
        </button>

        <button
          id="btn-toggle-fullscreen"
          onClick={onToggleFullscreen}
          className="p-2 rounded-xl bg-[#161e31] border border-white/10 text-slate-300 hover:text-white transition-all shadow-md"
          title="Toggle Fullscreen Mode"
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4 text-[#fb923c]" /> : <Maximize2 className="w-4 h-4 text-[#fb923c]" />}
        </button>
      </div>
    </header>
  );
};
