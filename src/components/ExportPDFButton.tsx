import React, { useState } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { useTheme } from '../context/ThemeContext';

interface ExportPDFButtonProps {
  username: string;
}

export default function ExportPDFButton({ username }: ExportPDFButtonProps) {
  const [exporting, setExporting] = useState(false);
  const { theme } = useTheme();

  const handleExport = async () => {
    setExporting(true);
    try {
      const element = document.getElementById('devboard-results');
      if (!element) {
        throw new Error('Results element not found');
      }

      // Scroll to top of element to ensure full capture
      element.scrollIntoView();

      // Capture results element
      const canvas = await html2canvas(element, {
        useCORS: true,
        scale: 2, // High resolution capture
        backgroundColor: theme === 'dark' ? '#0D1117' : '#FFFFFF',
        logging: false,
        windowWidth: element.scrollWidth,
        windowHeight: element.scrollHeight,
      });

      const imgData = canvas.toDataURL('image/png');

      // Create PDF with exact content dimensions (width, height in px) to fit in one page cleanly
      const pdf = new jsPDF({
        orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height],
        hotfixes: ['px_scaling'],
      });

      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`${username}-devboard-report.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Could not export PDF report. Please try again.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={exporting}
      id="export-pdf-btn"
      className="flex items-center gap-2 px-4 py-2 rounded-[8px] bg-emerald-600 hover:bg-emerald-500 disabled:bg-gray-700 text-white font-semibold text-xs transition-all duration-300 shadow-md hover:shadow-emerald-500/20 active:scale-95"
    >
      {exporting ? (
        <>
          <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span>Exporting...</span>
        </>
      ) : (
        <>
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span>Download Report</span>
        </>
      )}
    </button>
  );
}
