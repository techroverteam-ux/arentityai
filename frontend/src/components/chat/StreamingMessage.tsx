import React from 'react';
import { Square } from 'lucide-react';

interface StreamingMessageProps {
  content: string;
  onStop: () => void;
}

export default function StreamingMessage({ content, onStop }: StreamingMessageProps) {
  return (
    <div className="flex justify-start mb-3">
      <div className="max-w-[75%] rounded-lg p-3 bg-[#1a1f29] text-gray-100 border border-[#2d3748] text-sm">
        <div className="flex items-center gap-2">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          </div>
          <span className="whitespace-pre-wrap">{content}</span>
        </div>
        <div className="mt-2 pt-2 border-t border-[#2d3748]">
          <button onClick={onStop} className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 font-medium">
            <Square size={14} /> Stop Generation
          </button>
        </div>
      </div>
    </div>
  );
}
