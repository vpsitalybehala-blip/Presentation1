import React from 'react';
import { Slide } from '../types';
import { LayoutGrid, X, CheckCircle2 } from 'lucide-react';

interface Props {
  slides: Slide[];
  activeSlideIndex: number;
  onSelectSlide: (index: number) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const SlideGrid: React.FC<Props> = ({ slides, activeSlideIndex, onSelectSlide, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div id="slide-grid-backdrop" className="fixed inset-0 bg-[#0c1222]/95 backdrop-blur-md z-50 flex flex-col p-6 animate-in fade-in duration-200">
      <div id="slide-grid-header" className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#fb923c] to-[#ea580c] flex items-center justify-center text-[#0c1222] font-bold shadow-lg">
            <LayoutGrid className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-xl text-white">Presentation Slide Index ({slides.length} Slides)</h3>
            <p className="text-xs uppercase tracking-wider text-slate-400">Click any slide card to jump directly during your presentation</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-2 bg-[#161e31] border border-white/10 text-slate-300 hover:text-white rounded-xl hover:bg-[#1e293b] transition-colors flex items-center gap-2 text-xs font-semibold"
        >
          <X className="w-4 h-4" /> Close Index (Esc)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-y-auto pr-2 flex-1 scrollbar-thin scrollbar-thumb-slate-700">
        {slides.map((slide, idx) => {
          const isActive = idx === activeSlideIndex;
          return (
            <button
              key={slide.id}
              id={`grid-slide-card-${slide.slideNumber}`}
              onClick={() => {
                onSelectSlide(idx);
                onClose();
              }}
              className={`group text-left p-4 rounded-2xl border transition-all flex flex-col justify-between relative overflow-hidden h-44 ${
                isActive
                  ? 'bg-[#161e31] border-[#fb923c] shadow-xl shadow-[#fb923c]/10 ring-2 ring-[#fb923c]/50'
                  : 'bg-[#161e31] border-white/5 hover:border-white/20 hover:bg-[#1e293b]/60'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border uppercase tracking-wider ${
                  slide.category === 'HRMS'
                    ? 'bg-[#fb923c]/15 text-[#fb923c] border-[#fb923c]/30'
                    : slide.category === 'SMS'
                    ? 'bg-blue-500/15 text-blue-400 border-blue-500/30'
                    : 'bg-white/10 text-slate-200 border-white/15'
                }`}>
                  {slide.category}
                </span>
                <span className="text-xs font-mono font-bold text-slate-400 group-hover:text-[#fb923c]">
                  #{slide.slideNumber}
                </span>
              </div>

              <div>
                <h4 className="font-serif font-bold text-xs text-white line-clamp-2 mb-1 group-hover:text-[#fb923c] transition-colors">
                  {slide.title}
                </h4>
                <p className="text-[10px] text-slate-400 line-clamp-2 leading-snug">
                  {slide.subtitle}
                </p>
              </div>

              <div className="pt-2 border-t border-white/5 flex justify-between items-center text-[10px] text-slate-400">
                <span>{slide.content.bullets.length} Key Points</span>
                {slide.interactiveDemoId && (
                  <span className="text-[#fb923c] font-semibold bg-[#fb923c]/15 px-1.5 py-0.5 rounded border border-[#fb923c]/30 uppercase text-[9px]">
                    Interactive
                  </span>
                )}
              </div>

              {isActive && (
                <div className="absolute top-2 right-2 text-[#fb923c]">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
