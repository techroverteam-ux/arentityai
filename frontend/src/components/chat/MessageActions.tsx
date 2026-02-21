import React, { useState } from 'react';
import { Copy, RotateCw, ThumbsUp, ThumbsDown, Check } from 'lucide-react';

interface MessageActionsProps {
  messageId: string;
  content: string;
  onRegenerate?: () => void;
  onFeedback?: (messageId: string, feedback: 'up' | 'down') => void;
}

export default function MessageActions({ messageId, content, onRegenerate, onFeedback }: MessageActionsProps) {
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
    <div className="flex items-center gap-2 mt-2 pt-2 border-t border-[#2d3748]">
      <button onClick={handleCopy} className="flex items-center gap-1 text-xs text-gray-400 hover:text-white">
        {copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy</>}
      </button>
      {onRegenerate && (
        <button onClick={onRegenerate} className="flex items-center gap-1 text-xs text-gray-400 hover:text-white">
          <RotateCw size={14} /> Regenerate
        </button>
      )}
      <button
        onClick={() => handleFeedback('up')}
        className={`${feedback === 'up' ? 'text-green-400' : 'text-gray-400 hover:text-white'}`}
      >
        <ThumbsUp size={14} />
      </button>
      <button
        onClick={() => handleFeedback('down')}
        className={`${feedback === 'down' ? 'text-red-400' : 'text-gray-400 hover:text-white'}`}
      >
        <ThumbsDown size={14} />
      </button>
    </div>
  );
}
