import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';

interface ChatHeaderProps {
  title: string;
  onOpenSettings: () => void;
  onOpenContext: () => void;
  onOpenSearch: () => void;
  onExport: () => void;
  onClearChat: () => void;
}

export default function ChatHeader({
  title,
  onOpenSettings,
  onOpenContext,
  onOpenSearch,
  onExport,
  onClearChat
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
        <button onClick={toggleTheme} className={`p-1.5 rounded ${
          theme === 'dark' ? 'text-gray-400 hover:text-white hover:bg-[#2d3748]' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
        }`} title="Toggle Theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <button onClick={onOpenSearch} className={`p-1.5 rounded ${
          theme === 'dark' ? 'text-gray-400 hover:text-white hover:bg-[#2d3748]' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
        }`} title="Search">
          🔍
        </button>
        <button onClick={onOpenContext} className={`p-1.5 rounded ${
          theme === 'dark' ? 'text-gray-400 hover:text-white hover:bg-[#2d3748]' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
        }`} title="Context">
          📁
        </button>
        <button onClick={onExport} className={`p-1.5 rounded ${
          theme === 'dark' ? 'text-gray-400 hover:text-white hover:bg-[#2d3748]' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
        }`} title="Export">
          ⬇️
        </button>
        <button onClick={onClearChat} className={`p-1.5 rounded ${
          theme === 'dark' ? 'text-gray-400 hover:text-white hover:bg-[#2d3748]' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
        }`} title="Clear Chat">
          🗑️
        </button>
        <button onClick={onOpenSettings} className={`p-1.5 rounded ${
          theme === 'dark' ? 'text-gray-400 hover:text-white hover:bg-[#2d3748]' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
        }`} title="Settings">
          ⚙️
        </button>
      </div>
    </div>
  );
}
