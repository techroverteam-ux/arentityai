import React, { useState } from 'react';
import { Download, FileCode } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface ExportActionsProps {
  content: string;
  messageId: string;
}

export default function ExportActions({ content, messageId }: ExportActionsProps) {
  const { theme } = useTheme();
  const [showExport, setShowExport] = useState(false);
  const [showCodeWrite, setShowCodeWrite] = useState(false);
  const [filePath, setFilePath] = useState('');
  const [loading, setLoading] = useState(false);

  const handleExport = async (format: string) => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3001/api/export-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, format, filename: `analysis_${messageId}` })
      });
      
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `analysis_${messageId}.${format}`;
      a.click();
      setShowExport(false);
    } catch (error) {
      alert('Export failed');
    } finally {
      setLoading(false);
    }
  };

  const handleWriteCode = async () => {
    if (!filePath) return;
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3001/api/write-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filePath, code: content, action: 'create' })
      });
      
      const data = await res.json();
      if (data.success) {
        alert(`Code written to ${data.path}`);
        setShowCodeWrite(false);
        setFilePath('');
      }
    } catch (error) {
      alert('Write failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative inline-block">
      <div className="flex gap-2">
        <button
          onClick={() => setShowExport(!showExport)}
          className={`flex items-center gap-1 text-xs px-2 py-1 rounded ${
            theme === 'dark' ? 'hover:bg-[#2d3748] text-gray-400' : 'hover:bg-gray-100 text-gray-600'
          }`}
        >
          <Download size={14} /> Export
        </button>
        <button
          onClick={() => setShowCodeWrite(!showCodeWrite)}
          className={`flex items-center gap-1 text-xs px-2 py-1 rounded ${
            theme === 'dark' ? 'hover:bg-[#2d3748] text-gray-400' : 'hover:bg-gray-100 text-gray-600'
          }`}
        >
          <FileCode size={14} /> Write
        </button>
      </div>

      {showExport && (
        <div className={`absolute top-8 left-0 z-10 rounded border shadow-lg p-2 ${
          theme === 'dark' ? 'bg-[#1a1f29] border-[#2d3748]' : 'bg-white border-gray-200'
        }`}>
          <button onClick={() => handleExport('txt')} className="block w-full text-left px-3 py-1 text-xs hover:bg-blue-500 hover:text-white rounded">TXT</button>
          <button onClick={() => handleExport('md')} className="block w-full text-left px-3 py-1 text-xs hover:bg-blue-500 hover:text-white rounded">Markdown</button>
          <button onClick={() => handleExport('json')} className="block w-full text-left px-3 py-1 text-xs hover:bg-blue-500 hover:text-white rounded">JSON</button>
        </div>
      )}

      {showCodeWrite && (
        <div className={`absolute top-8 left-0 z-10 rounded border shadow-lg p-3 w-64 ${
          theme === 'dark' ? 'bg-[#1a1f29] border-[#2d3748]' : 'bg-white border-gray-200'
        }`}>
          <input
            type="text"
            placeholder="path/to/file.ts"
            value={filePath}
            onChange={(e) => setFilePath(e.target.value)}
            className={`w-full px-2 py-1 text-xs rounded border mb-2 ${
              theme === 'dark' ? 'bg-[#0f1419] border-[#2d3748] text-white' : 'bg-white border-gray-300'
            }`}
          />
          <button
            onClick={handleWriteCode}
            disabled={!filePath || loading}
            className="w-full px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? 'Writing...' : 'Write Code'}
          </button>
        </div>
      )}
    </div>
  );
}
