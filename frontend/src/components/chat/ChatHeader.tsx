import React, { useState } from 'react';
import { Search, FolderOpen, Download, Settings, Trash2, Sun, Moon, Shield, BarChart3, Database } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface ChatHeaderProps {
  title: string;
  onOpenSettings: () => void;
  onOpenContext: () => void;
  onOpenSearch: () => void;
  onExport: (format: 'txt' | 'pdf' | 'docx') => void;
  onClearChat: () => void;
  onOpenSecurity?: () => void;
  onOpenDashboard?: () => void;
  onExportTraining?: () => void;
}

export default function ChatHeader({
  title,
  onOpenSettings,
  onOpenContext,
  onOpenSearch,
  onExport,
  onClearChat,
  onOpenSecurity,
  onOpenDashboard,
  onExportTraining
}: ChatHeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [showExportMenu, setShowExportMenu] = useState(false);
  
  return (
    <div className={`h-14 border-b flex items-center justify-between px-2 md:px-4 ${
      theme === 'dark' ? 'bg-[#1a1f29] border-[#2d3748]' : 'bg-white border-gray-200'
    }`}>
      <div className="flex items-center gap-3">
        <img 
          src={theme === 'dark' ? '/logo-light.png' : '/logo.jpeg'} 
          alt="AREntity AI" 
          className="h-8 w-auto object-contain"
        />
        <h1 className={`text-xs md:text-sm font-medium truncate ${
          theme === 'dark' ? 'text-white' : 'text-gray-900'
        }`}>{title}</h1>
      </div>
      <div className="flex items-center gap-0.5 md:gap-1">
        <button onClick={onExportTraining} className={`p-1.5 rounded ${
          theme === 'dark' ? 'text-purple-400 hover:text-purple-300 hover:bg-[#2d3748]' : 'text-purple-600 hover:text-purple-700 hover:bg-gray-100'
        }`} title="Export for Training (Coming Soon)">
          <Database size={18} />
        </button>
        <button onClick={onOpenDashboard} className={`p-1.5 rounded ${
          theme === 'dark' ? 'text-blue-400 hover:text-blue-300 hover:bg-[#2d3748]' : 'text-blue-600 hover:text-blue-700 hover:bg-gray-100'
        }`} title="Dashboard">
          <BarChart3 size={18} />
        </button>
        <button onClick={onOpenSecurity} className={`p-1.5 rounded ${
          theme === 'dark' ? 'text-green-400 hover:text-green-300 hover:bg-[#2d3748]' : 'text-green-600 hover:text-green-700 hover:bg-gray-100'
        }`} title="Security">
          <Shield size={18} />
        </button>
        <button onClick={toggleTheme} className={`p-1.5 rounded ${
          theme === 'dark' ? 'text-gray-400 hover:text-white hover:bg-[#2d3748]' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
        }`} title="Toggle Theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button onClick={onOpenSearch} className={`p-1.5 rounded ${
          theme === 'dark' ? 'text-gray-400 hover:text-white hover:bg-[#2d3748]' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
        }`} title="Search">
          <Search size={18} />
        </button>
        <button onClick={onOpenContext} className={`p-1.5 rounded ${
          theme === 'dark' ? 'text-gray-400 hover:text-white hover:bg-[#2d3748]' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
        }`} title="Context">
          <FolderOpen size={18} />
        </button>
        <div className="relative">
          <button onClick={() => setShowExportMenu(!showExportMenu)} className={`p-1.5 rounded ${
            theme === 'dark' ? 'text-gray-400 hover:text-white hover:bg-[#2d3748]' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
          }`} title="Export">
            <Download size={18} />
          </button>
          {showExportMenu && (
            <div className={`absolute right-0 top-10 z-50 rounded border shadow-lg p-1 min-w-[120px] ${
              theme === 'dark' ? 'bg-[#1a1f29] border-[#2d3748]' : 'bg-white border-gray-200'
            }`}>
              <button onClick={() => { onExport('txt'); setShowExportMenu(false); }} className={`block w-full text-left px-3 py-2 text-sm rounded ${
                theme === 'dark' ? 'hover:bg-[#2d3748] text-white' : 'hover:bg-gray-100 text-gray-900'
              }`}>Export as TXT</button>
              <button onClick={() => { onExport('pdf'); setShowExportMenu(false); }} className={`block w-full text-left px-3 py-2 text-sm rounded ${
                theme === 'dark' ? 'hover:bg-[#2d3748] text-white' : 'hover:bg-gray-100 text-gray-900'
              }`}>Export as PDF</button>
              <button onClick={() => { onExport('docx'); setShowExportMenu(false); }} className={`block w-full text-left px-3 py-2 text-sm rounded ${
                theme === 'dark' ? 'hover:bg-[#2d3748] text-white' : 'hover:bg-gray-100 text-gray-900'
              }`}>Export as Word</button>
            </div>
          )}
        </div>
        <button onClick={onClearChat} className={`p-1.5 rounded ${
          theme === 'dark' ? 'text-gray-400 hover:text-white hover:bg-[#2d3748]' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
        }`} title="Clear Chat">
          <Trash2 size={18} />
        </button>
        <button onClick={onOpenSettings} className={`p-1.5 rounded ${
          theme === 'dark' ? 'text-gray-400 hover:text-white hover:bg-[#2d3748]' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
        }`} title="Settings">
          <Settings size={18} />
        </button>
      </div>
    </div>
  );
}
