/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { slidesData } from './data/slidesData';
import { SchoolConfig } from './types';
import { Navbar } from './components/Navbar';
import { SlideViewer } from './components/SlideViewer';
import { SlideGrid } from './components/SlideGrid';
import { SpeakerNotes } from './components/SpeakerNotes';
import { SchoolConfigModal } from './components/SchoolConfigModal';
import { generatePptxPresentation } from './utils/pptxExporter';

export default function App() {
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [showNotes, setShowNotes] = useState<boolean>(true);
  const [showConfigModal, setShowConfigModal] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const [schoolConfig, setSchoolConfig] = useState<SchoolConfig>({
    schoolName: "St. Xavier's Higher Secondary School",
    presenterName: "Alex Vance",
    presenterRole: "Enterprise Sales Manager",
    studentCount: 1200,
    staffCount: 85,
    currency: "INR",
    academicYear: "2026-27",
    boardType: "CBSE"
  });

  const handleNextSlide = useCallback(() => {
    if (activeSlideIndex < slidesData.length - 1) {
      setActiveSlideIndex((prev) => prev + 1);
    }
  }, [activeSlideIndex]);

  const handlePrevSlide = useCallback(() => {
    if (activeSlideIndex > 0) {
      setActiveSlideIndex((prev) => prev - 1);
    }
  }, [activeSlideIndex]);

  // Keyboard navigation shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user typing inside an input/select
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'Space') {
        e.preventDefault();
        handleNextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevSlide();
      } else if (e.key === 'Escape') {
        setShowGrid(false);
        setShowConfigModal(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNextSlide, handlePrevSlide]);

  // Fullscreen Handler
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
      }
    }
  };

  const handleExportPptx = () => {
    generatePptxPresentation(slidesData, schoolConfig);
  };

  const currentSlide = slidesData[activeSlideIndex];

  return (
    <div id="hrms-sms-portfolio-root" className="min-h-screen bg-[#0c1222] text-[#f8fafc] font-sans selection:bg-[#fb923c] selection:text-[#0c1222] flex flex-col justify-between">
      {/* Executive Header */}
      <Navbar
        slides={slidesData}
        currentIndex={activeSlideIndex}
        onNavigate={setActiveSlideIndex}
        schoolConfig={schoolConfig}
        onOpenConfig={() => setShowConfigModal(true)}
        onToggleGrid={() => setShowGrid((prev) => !prev)}
        onToggleNotes={() => setShowNotes((prev) => !prev)}
        showNotes={showNotes}
        onExportPptx={handleExportPptx}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />

      {/* Main Slide Deck Canvas Stage */}
      <main className="flex-1 flex items-center justify-center relative">
        <SlideViewer
          slide={currentSlide}
          schoolConfig={schoolConfig}
          onNext={handleNextSlide}
          onPrev={handlePrevSlide}
          hasPrev={activeSlideIndex > 0}
          hasNext={activeSlideIndex < slidesData.length - 1}
        />
      </main>

      {/* Speaker Notes Drawer */}
      <SpeakerNotes
        slide={currentSlide}
        isOpen={showNotes}
        onClose={() => setShowNotes(false)}
      />

      {/* Thumbnail Slide Grid Overview Modal */}
      <SlideGrid
        slides={slidesData}
        activeSlideIndex={activeSlideIndex}
        onSelectSlide={setActiveSlideIndex}
        isOpen={showGrid}
        onClose={() => setShowGrid(false)}
      />

      {/* School Customization Proposal Dialog */}
      <SchoolConfigModal
        isOpen={showConfigModal}
        onClose={() => setShowConfigModal(false)}
        config={schoolConfig}
        onSave={setSchoolConfig}
      />
    </div>
  );
}
