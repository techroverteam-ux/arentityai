import React, { useState, useRef, KeyboardEvent } from 'react';
import MentionSuggestions from '../context/MentionSuggestions';
import { useTheme } from '@/contexts/ThemeContext';
import { Folder, Image, Paperclip, X } from 'lucide-react';

interface ChatInputProps {
  onSend: (message: string, mentions: string[], attachments: Attachment[]) => void;
  disabled?: boolean;
}

interface Attachment {
  type: 'folder' | 'file' | 'image';
  path: string;
  name: string;
}

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const { theme } = useTheme();
  const [input, setInput] = useState('');
  const [mentions, setMentions] = useState<string[]>([]);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [showMentions, setShowMentions] = useState(false);
  const [mentionQuery, setMentionQuery] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const folderInputRef = useRef<HTMLInputElement>(null);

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
    setInput(input + mention + ' ');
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
      onSend(input, mentions, attachments);
      setInput('');
      setMentions([]);
      setAttachments([]);
    }
  };

  const handleFolderSelect = () => {
    const path = prompt('Enter folder path:');
    if (path) {
      setAttachments([...attachments, { type: 'folder', path, name: path.split('/').pop() || path }]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newAttachments = Array.from(files).map(f => ({
        type: f.type.startsWith('image/') ? 'image' as const : 'file' as const,
        path: f.name,
        name: f.name
      }));
      setAttachments([...attachments, ...newAttachments]);
    }
  };

  const removeAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  return (
    <div className={`relative border-t ${
      theme === 'dark' ? 'border-[#2d3748] bg-[#1a1f29]' : 'border-gray-200 bg-white'
    }`}>
      {showMentions && (
        <MentionSuggestions
          query={mentionQuery}
          onSelect={handleMentionSelect}
          onClose={() => setShowMentions(false)}
        />
      )}
      <div className="px-2 md:px-3 pt-2 pb-1">
        <div className={`text-[10px] mb-1.5 hidden md:block ${
          theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
        }`}>
          Enter to send • @ for mentions • Shift+Enter for new line • 📁 for folders • 📎 for files
        </div>
        
        {attachments.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-2">
            {attachments.map((att, idx) => (
              <div key={idx} className={`flex items-center gap-1 px-2 py-1 rounded text-xs ${
                theme === 'dark' ? 'bg-[#0f1419] border border-[#2d3748]' : 'bg-gray-100 border border-gray-300'
              }`}>
                {att.type === 'folder' && <Folder size={12} />}
                {att.type === 'image' && <Image size={12} />}
                {att.type === 'file' && <Paperclip size={12} />}
                <span>{att.name}</span>
                <button onClick={() => removeAttachment(idx)} className="hover:text-red-500">
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        )}
        
        <div className="flex gap-2">
          <div className="flex gap-1">
            <button
              onClick={handleFolderSelect}
              disabled={disabled}
              className={`p-2 rounded ${
                theme === 'dark' ? 'hover:bg-[#2d3748] text-gray-400' : 'hover:bg-gray-100 text-gray-600'
              }`}
              title="Add folder"
            >
              <Folder size={18} />
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={disabled}
              className={`p-2 rounded ${
                theme === 'dark' ? 'hover:bg-[#2d3748] text-gray-400' : 'hover:bg-gray-100 text-gray-600'
              }`}
              title="Add files/images"
            >
              <Paperclip size={18} />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="*/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="Ask ArEntity AI..."
            disabled={disabled}
            className={`flex-1 rounded-lg p-2.5 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#0969da] border ${
              theme === 'dark' ? 'bg-[#0f1419] text-white border-[#2d3748]' : 'bg-gray-50 text-gray-900 border-gray-300'
            }`}
            rows={2}
          />
          <button
            onClick={handleSend}
            disabled={disabled || !input.trim()}
            className={`px-4 rounded-lg text-sm font-medium ${
              disabled || !input.trim() 
                ? theme === 'dark' ? 'bg-[#2d3748] text-gray-500' : 'bg-gray-200 text-gray-400'
                : 'bg-[#0969da] hover:bg-[#0860ca] text-white'
            }`}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
