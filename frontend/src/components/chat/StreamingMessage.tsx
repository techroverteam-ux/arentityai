import React from 'react';
import { Square } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface StreamingMessageProps {
  content: string;
  onStop: () => void;
}

export default function StreamingMessage({ content, onStop }: StreamingMessageProps) {
  const { theme } = useTheme();
  const renderContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (line.includes('**')) {
        const parts = line.split('**');
        return (
          <div key={i} className="mb-2 flex items-start gap-2">
            {parts.map((part, j) => 
              j % 2 === 1 ? <strong key={j} className={theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}>{part}</strong> : <span key={j}>{part}</span>
            )}
          </div>
        );
      }
      if (line.trim().startsWith('•')) {
        return <div key={i} className={`ml-4 mb-1 text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{line}</div>;
      }
      return line.trim() ? <div key={i} className="mb-1">{line}</div> : null;
    });
  };

  return (
    <div className="flex justify-start mb-3">
      <div className={`max-w-[75%] rounded-lg p-3 border text-sm ${
        theme === 'dark' 
          ? 'bg-[#1a1f29] text-gray-100 border-[#2d3748]'
          : 'bg-white text-gray-900 border-gray-200'
      }`}>
        <div className="flex items-start gap-2">
          <div className="flex space-x-1 mt-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          </div>
          <div className="flex-1 font-mono text-xs">{renderContent(content)}</div>
        </div>
        <div className={`mt-2 pt-2 border-t ${theme === 'dark' ? 'border-[#2d3748]' : 'border-gray-200'}`}>
          <button onClick={onStop} className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 font-medium">
            <Square size={14} /> Stop Generation
          </button>
        </div>
      </div>
    </div>
  );
}
