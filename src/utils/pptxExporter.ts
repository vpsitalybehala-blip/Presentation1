import pptxgen from 'pptxgenjs';
import { Slide, SchoolConfig } from '../types';

export const generatePptxPresentation = (slides: Slide[], schoolConfig: SchoolConfig) => {
  const pptx = new pptxgen();

  pptx.layout = 'LAYOUT_16x9';
  pptx.title = `${schoolConfig.schoolName} - HRMS & SMS Portfolio`;
  pptx.author = schoolConfig.presenterName;
  pptx.company = 'Enterprise Education Solutions';

  // Color Palette Definitions
  const NAVY_BG = '0F172A';
  const CARD_BG = '1E293B';
  const ORANGE_ACCENT = 'F97316';
  const BLUE_ACCENT = '38BDF8';
  const WHITE = 'FFFFFF';
  const TEXT_MUTED = '94A3B8';

  slides.forEach((slideData) => {
    const slide = pptx.addSlide();

    // Slide Background
    slide.background = { color: NAVY_BG };

    // Top Header Bar
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 13.33,
      h: 0.15,
      fill: { color: ORANGE_ACCENT }
    });

    // Category Badge
    slide.addText(slideData.category.toUpperCase(), {
      x: 0.8,
      y: 0.5,
      w: 3.0,
      h: 0.3,
      fontSize: 10,
      bold: true,
      color: ORANGE_ACCENT,
      fontFace: 'Arial'
    });

    // Slide Title
    slide.addText(slideData.title, {
      x: 0.8,
      y: 0.8,
      w: 11.5,
      h: 0.6,
      fontSize: 22,
      bold: true,
      color: WHITE,
      fontFace: 'Arial'
    });

    // Subtitle
    slide.addText(slideData.subtitle, {
      x: 0.8,
      y: 1.35,
      w: 11.5,
      h: 0.4,
      fontSize: 13,
      color: BLUE_ACCENT,
      fontFace: 'Arial'
    });

    // Main Card Box
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.8,
      y: 1.9,
      w: 8.2,
      h: 4.8,
      fill: { color: CARD_BG },
      line: { color: '334155', width: 1 },
      rectRadius: 0.1
    });

    // Card Heading & Description
    slide.addText(slideData.content.heading, {
      x: 1.0,
      y: 2.1,
      w: 7.8,
      h: 0.4,
      fontSize: 14,
      bold: true,
      color: ORANGE_ACCENT,
      fontFace: 'Arial'
    });

    slide.addText(slideData.content.description, {
      x: 1.0,
      y: 2.5,
      w: 7.8,
      h: 0.5,
      fontSize: 11,
      color: TEXT_MUTED,
      fontFace: 'Arial'
    });

    // Bullets
    const bulletItems = slideData.content.bullets.map((b) => ({
      text: b,
      options: { fontSize: 11, color: WHITE, bullet: { type: 'number' as const, color: ORANGE_ACCENT }, breakLine: true }
    }));

    slide.addText(bulletItems, {
      x: 1.0,
      y: 3.1,
      w: 7.8,
      h: 3.2,
      fontFace: 'Arial'
    });

    // Metrics Sidebar / Table Box
    if (slideData.content.metrics && slideData.content.metrics.length > 0) {
      let metricY = 1.9;
      slideData.content.metrics.forEach((m) => {
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 9.3,
          y: metricY,
          w: 3.2,
          h: 1.1,
          fill: { color: CARD_BG },
          line: { color: ORANGE_ACCENT, width: 1 },
          rectRadius: 0.1
        });

        slide.addText(m.label, {
          x: 9.5,
          y: metricY + 0.15,
          w: 2.8,
          h: 0.25,
          fontSize: 9,
          color: TEXT_MUTED,
          fontFace: 'Arial'
        });

        slide.addText(m.value, {
          x: 9.5,
          y: metricY + 0.4,
          w: 2.8,
          h: 0.4,
          fontSize: 18,
          bold: true,
          color: WHITE,
          fontFace: 'Arial'
        });

        metricY += 1.25;
      });
    }

    // Table view if present
    if (slideData.content.table) {
      const tableRows: any[][] = [];
      // Header row
      tableRows.push(
        slideData.content.table.headers.map((h) => ({
          text: h,
          options: { fill: ORANGE_ACCENT, color: WHITE, bold: true, fontSize: 9 }
        }))
      );
      // Data rows
      slideData.content.table.rows.forEach((r) => {
        tableRows.push(
          r.map((c) => ({
            text: c,
            options: { fill: CARD_BG, color: WHITE, fontSize: 8 }
          }))
        );
      });

      slide.addTable(tableRows, {
        x: 0.8,
        y: 4.8,
        w: 11.7,
        colW: [2.5, 2.8, 3.2, 3.2]
      });
    }

    // Footer
    slide.addText(`${schoolConfig.schoolName} | Sales Presentation | Slide ${slideData.slideNumber}`, {
      x: 0.8,
      y: 7.0,
      w: 11.7,
      h: 0.3,
      fontSize: 9,
      color: TEXT_MUTED,
      fontFace: 'Arial'
    });

    // Speaker Notes attached to PowerPoint Slide
    const notesText = `TALK TRACK:\n${slideData.speakerNotes.talkTrack}\n\nPAIN POINT SOLVED:\n${slideData.speakerNotes.painPointSolved}\n\nSALES TIP:\n${slideData.speakerNotes.salesTip}`;
    slide.addNotes(notesText);
  });

  // Save File
  const filename = `${schoolConfig.schoolName.replace(/[^a-zA-Z0-0]/g, '_')}_HRMS_SMS_Presentation.pptx`;
  pptx.writeFile({ fileName: filename });
};
