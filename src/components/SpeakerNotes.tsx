import React from 'react';
import { Slide } from '../types';
import { MessageSquare, Lightbulb, AlertTriangle, HelpCircle, X } from 'lucide-react';

interface Props {
  slide: Slide;
  isOpen: boolean;
  onClose: () => void;
}

export const SpeakerNotes: React.FC<Props> = ({ slide, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div id="speaker-notes-container" className="fixed bottom-4 right-4 z-40 w-full max-w-lg bg-[#161e31] border border-[#fb923c]/40 rounded-2xl p-5 text-[#f8fafc] shadow-2xl backdrop-blur-md animate-in slide-in-from-bottom-5">
      <div id="speaker-notes-header" className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#fb923c]/20 text-[#fb923c] border border-[#fb923c]/30 flex items-center justify-center">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-serif font-bold text-sm text-white flex items-center gap-2">
              Sales Pitch Notes & Objection Handling
              <span className="text-[10px] bg-[#fb923c] text-[#0c1222] px-2 py-0.5 rounded-full font-extrabold uppercase tracking-wide">Slide {slide.slideNumber}</span>
            </h4>
            <p className="text-[10px] uppercase tracking-wider text-slate-400">Presenter view for Sales Managers</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-[#1e293b] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3 text-xs max-h-[380px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-700">
        {/* Talk Track */}
        <div className="bg-[#0c1222] p-3 rounded-xl border border-white/5">
          <span className="text-[10px] uppercase tracking-wider font-bold text-[#fb923c] flex items-center gap-1 mb-1">
            <MessageSquare className="w-3.5 h-3.5" /> Verbal Pitch Talk Track
          </span>
          <p className="text-slate-300 italic leading-relaxed text-[11px] font-serif">{slide.speakerNotes.talkTrack}</p>
        </div>

        {/* Pain Point Solved */}
        <div className="bg-[#0c1222] p-3 rounded-xl border border-white/5">
          <span className="text-[10px] uppercase tracking-wider font-bold text-rose-400 flex items-center gap-1 mb-1">
            <AlertTriangle className="w-3.5 h-3.5" /> Key Institutional Pain Point Addressed
          </span>
          <p className="text-slate-300 text-[11px]">{slide.speakerNotes.painPointSolved}</p>
        </div>

        {/* Pro Sales Tip */}
        <div className="bg-[#0c1222] p-3 rounded-xl border border-white/5">
          <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-400 flex items-center gap-1 mb-1">
            <Lightbulb className="w-3.5 h-3.5" /> Sales Demonstration Strategy
          </span>
          <p className="text-slate-300 text-[11px]">{slide.speakerNotes.salesTip}</p>
        </div>

        {/* Expected Q&A */}
        {slide.speakerNotes.expectedQuestions.length > 0 && (
          <div className="bg-[#0c1222] p-3 rounded-xl border border-white/5 space-y-2">
            <span className="text-[10px] uppercase tracking-wider font-bold text-blue-400 flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5" /> Anticipated Board Objection & Answer
            </span>
            {slide.speakerNotes.expectedQuestions.map((qa, idx) => (
              <div key={idx} className="bg-[#161e31] p-2.5 rounded-lg border border-white/5 text-[11px]">
                <p className="font-serif font-bold text-[#fb923c] mb-0.5">Q: {qa.q}</p>
                <p className="text-slate-300">A: {qa.a}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
