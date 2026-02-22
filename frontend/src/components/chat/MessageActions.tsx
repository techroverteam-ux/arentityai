import React, { useState } from 'react';
import { Copy, RotateCw, ThumbsUp, ThumbsDown, Check } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import ExportActions from './ExportActions';

interface MessageActionsProps {
  messageId: string;
  content: string;
  onRegenerate?: () => void;
  onFeedback?: (messageId: string, feedback: 'up' | 'down') => void;
}

export default function MessageActions({ messageId, content, onRegenerate, onFeedback }: MessageActionsProps) {
  const { theme } = useTheme();
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFeedback = (type: 'up' | 'down') => {
    setFeedback(type);
    onFeedback?.(messageId, type);
  };

  return (
    <div className={`flex items-center justify-between mt-2 pt-2 border-t ${theme === 'dark' ? 'border-[#2d3748]' : 'border-gray-200'}`}>
      <div className="flex items-center gap-2">
        <button onClick={handleCopy} className={`flex items-center gap-1 text-xs ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>
          {copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy</>}
        </button>
        {onRegenerate && (
          <button onClick={onRegenerate} className={`flex items-center gap-1 text-xs ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>
            <RotateCw size={14} /> Regenerate
          </button>
        )}
        <ExportActions content={content} messageId={messageId} />
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => handleFeedback('up')}
          className={`${feedback === 'up' ? 'text-green-400' : theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
        >
          <ThumbsUp size={14} />
        </button>
        <button
          onClick={() => handleFeedback('down')}
          className={`${feedback === 'down' ? 'text-red-400' : theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
        >
          <ThumbsDown size={14} />
        </button>
      </div>
    </div>
  );
}
