import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import jsPDF from 'jspdf';
import { Document, Packer, Paragraph, TextRun } from 'docx';

interface ExportActionsProps {
  content: string;
  messageId: string;
}

export default function ExportActions({ content, messageId }: ExportActionsProps) {
  const { theme } = useTheme();
  const [showExport, setShowExport] = useState(false);

  const handleExportTXT = () => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analysis_${messageId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExport(false);
  };

  const handleExportPDF = () => {
    const pdf = new jsPDF();
    const lines = pdf.splitTextToSize(content, 170);
    let y = 20;
    
    lines.forEach((line: string) => {
      if (y > 280) {
        pdf.addPage();
        y = 20;
      }
      pdf.text(line, 20, y);
      y += 7;
    });
    
    pdf.save(`analysis_${messageId}.pdf`);
    setShowExport(false);
  };

  const handleExportWord = async () => {
    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: content,
                size: 22
              })
            ]
          })
        ]
      }]
    });
    
    const blob = await Packer.toBlob(doc);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analysis_${messageId}.docx`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExport(false);
  };

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setShowExport(!showExport)}
        className={`flex items-center gap-1 text-xs px-2 py-1 rounded ${
          theme === 'dark' ? 'hover:bg-[#2d3748] text-gray-400' : 'hover:bg-gray-100 text-gray-600'
        }`}
      >
        <Download size={14} /> Export
      </button>

      {showExport && (
        <div className={`absolute top-8 left-0 z-10 rounded border shadow-lg p-1 min-w-[100px] ${
          theme === 'dark' ? 'bg-[#1a1f29] border-[#2d3748]' : 'bg-white border-gray-200'
        }`}>
          <button onClick={handleExportTXT} className={`block w-full text-left px-3 py-2 text-xs rounded ${
            theme === 'dark' ? 'hover:bg-[#2d3748] text-white' : 'hover:bg-gray-100 text-gray-900'
          }`}>TXT</button>
          <button onClick={handleExportPDF} className={`block w-full text-left px-3 py-2 text-xs rounded ${
            theme === 'dark' ? 'hover:bg-[#2d3748] text-white' : 'hover:bg-gray-100 text-gray-900'
          }`}>PDF</button>
          <button onClick={handleExportWord} className={`block w-full text-left px-3 py-2 text-xs rounded ${
            theme === 'dark' ? 'hover:bg-[#2d3748] text-white' : 'hover:bg-gray-100 text-gray-900'
          }`}>Word</button>
        </div>
      )}
    </div>
  );
}
