import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Slide, SchoolConfig } from '../types';
import * as LucideIcons from 'lucide-react';
import { HrmsSalaryCalculator } from './InteractiveDemos/HrmsSalaryCalculator';
import { SmsFeeCalculator } from './InteractiveDemos/SmsFeeCalculator';
import { IntegrationFlowDiagram } from './InteractiveDemos/IntegrationFlowDiagram';
import { ExamReportCardPreview } from './InteractiveDemos/ExamReportCardPreview';
import { ParentPortalPreview } from './InteractiveDemos/ParentPortalPreview';
import { RoiCalculator } from './InteractiveDemos/RoiCalculator';

interface Props {
  slide: Slide;
  schoolConfig: SchoolConfig;
  onNext: () => void;
  onPrev: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export const SlideViewer: React.FC<Props> = ({
  slide,
  schoolConfig,
  onNext,
  onPrev,
  hasPrev,
  hasNext
}) => {
  // Dynamically resolve icon
  const IconComponent = (LucideIcons as any)[slide.iconName] || LucideIcons.Sparkles;

  // Render interactive demo if attached to current slide
  const renderInteractiveDemo = () => {
    switch (slide.interactiveDemoId) {
      case 'hrms-salary':
        return <HrmsSalaryCalculator />;
      case 'sms-fees':
        return <SmsFeeCalculator />;
      case 'integration-flow':
        return <IntegrationFlowDiagram />;
      case 'sms-exam':
        return <ExamReportCardPreview />;
      case 'sms-parent':
        return <ParentPortalPreview />;
      case 'roi-calculator':
        return <RoiCalculator />;
      default:
        return null;
    }
  };

  return (
    <div id="slide-viewer-stage" className="w-full max-w-7xl mx-auto p-3 sm:p-6 flex flex-col justify-center min-h-[calc(100vh-80px)]">
      {/* PowerPoint 16:9 Slide Canvas Frame */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 0.98, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1.02, y: -10 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative bg-[#161e31] border border-white/5 rounded-2xl shadow-2xl p-6 sm:p-10 text-[#f8fafc] overflow-hidden flex flex-col justify-between min-h-[640px]"
        >
          {/* Top Decorative Blue & Orange Accent Stripe */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#3b82f6] via-[#fb923c] to-[#ea580c]"></div>

          {/* Slide Top Category & Number Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-[#0c1222] border border-white/10 text-[#fb923c] shadow-md">
                <IconComponent className="w-6 h-6" />
              </div>
              <div>
                <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-widest border ${
                  slide.category === 'HRMS'
                    ? 'bg-[#fb923c]/15 text-[#fb923c] border-[#fb923c]/30'
                    : slide.category === 'SMS'
                    ? 'bg-blue-500/15 text-blue-400 border-blue-500/30'
                    : 'bg-white/10 text-slate-200 border-white/15'
                }`}>
                  {slide.category} Module
                </span>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight mt-1">
                  {slide.title}
                </h2>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs font-mono font-bold text-slate-400 bg-[#0c1222] px-3 py-1.5 rounded-xl border border-white/5">
                Slide #{slide.slideNumber}
              </span>
            </div>
          </div>

          {/* Subtitle Banner */}
          <div className="mb-6 bg-[#0c1222]/80 p-3.5 rounded-xl border border-white/5 text-sm text-blue-400 font-medium flex items-center gap-2 shadow-inner">
            <LucideIcons.Sparkles className="w-4 h-4 text-[#fb923c] shrink-0" />
            <span>{slide.subtitle}</span>
          </div>

          {/* Main Slide Body Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start flex-1 mb-6">
            {/* Left Column: Core Narrative & Bullets */}
            <div className={`${slide.interactiveDemoId ? 'lg:col-span-12' : 'lg:col-span-7'} space-y-4`}>
              <div className="bg-[#0c1222] p-5 rounded-2xl border border-white/5 shadow-2xl relative overflow-hidden">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1 h-5 bg-[#fb923c]"></div>
                  <h3 className="text-base font-serif font-bold text-[#fb923c] flex items-center gap-2">
                    <LucideIcons.CheckCircle2 className="w-4 h-4 text-[#fb923c]" />
                    {slide.content.heading}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                  {slide.content.description}
                </p>

                <ul className="space-y-2.5 text-xs sm:text-sm">
                  {slide.content.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-slate-200 bg-[#161e31] p-3 rounded-xl border border-white/5">
                      <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#fb923c] to-[#ea580c] text-[#0c1222] text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-snug">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Data Table if applicable */}
              {slide.content.table && (
                <div className="bg-[#0c1222] p-4 rounded-2xl border border-white/5 overflow-x-auto shadow-xl">
                  <table className="w-full text-xs text-left text-slate-300 border-collapse">
                    <thead>
                      <tr className="bg-[#1e293b] border-b border-white/10 text-[#fb923c] font-bold uppercase text-[10px] tracking-wider">
                        {slide.content.table.headers.map((h, idx) => (
                          <th key={idx} className="p-2.5">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {slide.content.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-[#161e31]/60 transition-colors">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className={`p-2.5 ${cIdx === 0 ? 'font-bold text-white' : ''}`}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Right Column: Metrics Cards OR Interactive Demo Component */}
            {!slide.interactiveDemoId && slide.content.metrics && (
              <div className="lg:col-span-5 space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#fb923c] block mb-2">Institutional Impact Benchmarks</span>
                {slide.content.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#0c1222] border border-white/5 hover:border-[#fb923c]/40 transition-all flex items-center justify-between shadow-2xl"
                  >
                    <div>
                      <p className="text-xs text-slate-400 font-medium mb-0.5">{m.label}</p>
                      <p className="text-2xl font-serif font-black text-white">{m.value}</p>
                    </div>
                    {m.badge && (
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-[#fb923c]/15 text-[#fb923c] border border-[#fb923c]/30 uppercase tracking-wide">
                        {m.badge}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Interactive Live Demo Component Placement */}
          {slide.interactiveDemoId && (
            <div className="mt-2 mb-6">
              {renderInteractiveDemo()}
            </div>
          )}

          {/* Slide Footer */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider">
              <span className="font-semibold text-white">{schoolConfig.schoolName}</span>
              <span>•</span>
              <span>Affiliation: {schoolConfig.boardType}</span>
              <span>•</span>
              <span>AY {schoolConfig.academicYear}</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest hidden sm:inline">Use ← Left / Right → Arrows</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={onPrev}
                  disabled={!hasPrev}
                  className="px-3.5 py-1.5 rounded-xl bg-[#0c1222] border border-white/10 text-slate-300 hover:text-white disabled:opacity-30 transition-all font-medium text-xs"
                >
                  Prev
                </button>
                <button
                  onClick={onNext}
                  disabled={!hasNext}
                  className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#fb923c] to-[#ea580c] text-[#0c1222] font-bold hover:brightness-110 disabled:opacity-30 transition-all shadow-lg text-xs"
                >
                  Next Slide
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
