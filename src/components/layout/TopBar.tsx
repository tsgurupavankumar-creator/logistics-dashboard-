'use client';

import { Download, User } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export function TopBar() {
  const exportPDF = async () => {
    const dashboardElement = document.getElementById('dashboard-content');
    if (!dashboardElement) return;

    try {
      const canvas = await html2canvas(dashboardElement, {
        scale: 2,
        backgroundColor: '#0A0F0D', // dark-bg
        logging: false,
      });

      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });

      pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width, canvas.height);
      pdf.save('GreenRoute_Operations_Report.pdf');
    } catch (error) {
      console.error('Error exporting PDF:', error);
    }
  };

  return (
    <header className="h-16 bg-dark-bg border-b border-border-color flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center">
        <h2 className="text-lg font-display font-medium text-primary-text tracking-wide opacity-80">System Monitoring</h2>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={exportPDF}
          className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-card-bg border border-border-color text-sm font-medium text-primary-text hover:border-primary/50 transition-colors"
        >
          <Download className="w-4 h-4" />
          Export PDF
        </button>
        
        <div className="w-px h-6 bg-border-color" />
        
        <div className="flex items-center gap-3 ml-2">
          <div className="flex flex-col items-end">
            <span className="text-sm font-medium leading-tight">Sarah Jenkins</span>
            <span className="text-xs text-secondary-text">Operations Director</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
            <User className="w-4 h-4 text-primary" />
          </div>
        </div>
      </div>
    </header>
  );
}
