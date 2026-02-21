import React from 'react';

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
  return (
    <div className="h-14 bg-[#1a1f29] border-b border-[#2d3748] flex items-center justify-between px-4">
      <h1 className="text-sm font-medium text-white truncate">{title}</h1>
      <div className="flex items-center gap-1">
        <button onClick={onOpenSearch} className="p-1.5 text-gray-400 hover:text-white rounded hover:bg-[#2d3748]" title="Search">
          🔍
        </button>
        <button onClick={onOpenContext} className="p-1.5 text-gray-400 hover:text-white rounded hover:bg-[#2d3748]" title="Context">
          📁
        </button>
        <button onClick={onExport} className="p-1.5 text-gray-400 hover:text-white rounded hover:bg-[#2d3748]" title="Export">
          ⬇️
        </button>
        <button onClick={onClearChat} className="p-1.5 text-gray-400 hover:text-white rounded hover:bg-[#2d3748]" title="Clear Chat">
          🗑️
        </button>
        <button onClick={onOpenSettings} className="p-1.5 text-gray-400 hover:text-white rounded hover:bg-[#2d3748]" title="Settings">
          ⚙️
        </button>
      </div>
    </div>
  );
}
