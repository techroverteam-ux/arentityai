import React from 'react';
import { Search, FolderOpen, Download, Settings, Trash2, Sun, Moon, Shield, BarChart3 } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface ChatHeaderProps {
  title: string;
  onOpenSettings: () => void;
  onOpenContext: () => void;
  onOpenSearch: () => void;
  onExport: () => void;
  onClearChat: () => void;
  onOpenSecurity?: () => void;
  onOpenDashboard?: () => void;
}

export default function ChatHeader({
  title,
  onOpenSettings,
  onOpenContext,
  onOpenSearch,
  onExport,
  onClearChat,
  onOpenSecurity,
  onOpenDashboard
}: ChatHeaderProps) {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <div className={`h-14 border-b flex items-center justify-between px-2 md:px-4 ${
      theme === 'dark' ? 'bg-[#1a1f29] border-[#2d3748]' : 'bg-white border-gray-200'
    }`}>
      <h1 className={`text-xs md:text-sm font-medium truncate ${
        theme === 'dark' ? 'text-white' : 'text-gray-900'
      }`}>{title}</h1>
      <div className="flex items-center gap-0.5 md:gap-1">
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
        <button onClick={onExport} className={`p-1.5 rounded ${
          theme === 'dark' ? 'text-gray-400 hover:text-white hover:bg-[#2d3748]' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
        }`} title="Export">
          <Download size={18} />
        </button>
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
