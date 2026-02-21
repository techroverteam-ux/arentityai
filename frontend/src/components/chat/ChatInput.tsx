import React, { useState, useRef, KeyboardEvent } from 'react';
import MentionSuggestions from '../context/MentionSuggestions';

interface ChatInputProps {
  onSend: (message: string, mentions: string[]) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [input, setInput] = useState('');
  const [mentions, setMentions] = useState<string[]>([]);
  const [showMentions, setShowMentions] = useState(false);
  const [mentionQuery, setMentionQuery] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setInput(value);

    const cursorPos = e.target.selectionStart;
    const textBeforeCursor = value.slice(0, cursorPos);
    const match = textBeforeCursor.match(/@(\w*)$/);
    
    if (match) {
      setShowMentions(true);
      setMentionQuery(match[1]);
    } else {
      setShowMentions(false);
    }
  };

  const handleMentionSelect = (mention: string) => {
    const cursorPos = textareaRef.current?.selectionStart || 0;
    const textBeforeCursor = input.slice(0, cursorPos);
    const textAfterCursor = input.slice(cursorPos);
    const newText = textBeforeCursor.replace(/@\w*$/, `@${mention} `) + textAfterCursor;
    
    setInput(newText);
    setMentions([...mentions, mention]);
    setShowMentions(false);
    textareaRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = () => {
    if (input.trim() && !disabled) {
      onSend(input, mentions);
      setInput('');
      setMentions([]);
    }
  };

  return (
    <div className="relative border-t border-[#2d3748] bg-[#1a1f29]">
      {showMentions && (
        <MentionSuggestions
          query={mentionQuery}
          onSelect={handleMentionSelect}
          onClose={() => setShowMentions(false)}
        />
      )}
      <div className="px-3 pt-2 pb-1">
        <div className="text-[10px] text-gray-500 mb-1.5">
          Enter to send • @ for mentions • Shift+Enter for new line
        </div>
        <div className="flex gap-2">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="Ask ArEntity AI..."
            disabled={disabled}
            className="flex-1 bg-[#0f1419] text-white rounded-lg p-2.5 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#0969da] border border-[#2d3748]"
            rows={2}
          />
          <button
            onClick={handleSend}
            disabled={disabled || !input.trim()}
            className="px-4 bg-[#0969da] hover:bg-[#0860ca] disabled:bg-[#2d3748] disabled:text-gray-500 text-white rounded-lg text-sm font-medium"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
