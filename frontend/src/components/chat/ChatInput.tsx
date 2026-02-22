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
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50';
    modal.innerHTML = `
      <div class="${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'} rounded-lg p-6 max-w-md w-full mx-4 shadow-xl">
        <h3 class="text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}">Add Folder</h3>
        <input 
          id="folder-path-input" 
          type="text" 
          placeholder="Enter folder path (e.g., ../backend)" 
          class="w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'} mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div class="text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} mb-3">
          Or select from your system:
        </div>
        <input 
          id="folder-browser" 
          type="file" 
          webkitdirectory 
          directory 
          multiple 
          class="w-full mb-4 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}"
        />
        <div class="flex gap-2">
          <button id="folder-cancel" class="flex-1 px-4 py-2 rounded font-medium ${theme === 'dark' ? 'bg-gray-800 hover:bg-gray-700 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'} transition-colors">Cancel</button>
          <button id="folder-ok" class="flex-1 px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors">Add Folder</button>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    const input = document.getElementById('folder-path-input') as HTMLInputElement;
    const browser = document.getElementById('folder-browser') as HTMLInputElement;
    input?.focus();
    
    const cleanup = () => document.body.removeChild(modal);
    
    browser?.addEventListener('change', (e: any) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        const path = files[0].webkitRelativePath.split('/')[0];
        input.value = path;
      }
    });
    
    document.getElementById('folder-cancel')?.addEventListener('click', cleanup);
    document.getElementById('folder-ok')?.addEventListener('click', () => {
      const path = input.value.trim();
      if (path) {
        setAttachments([...attachments, { type: 'folder', path, name: path.split('/').pop() || path }]);
      }
      cleanup();
    });
    
    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const path = input.value.trim();
        if (path) {
          setAttachments([...attachments, { type: 'folder', path, name: path.split('/').pop() || path }]);
        }
        cleanup();
      }
    });
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      for (const file of Array.from(files)) {
        // Upload files to server first
        const formData = new FormData();
        formData.append('files', file);
        formData.append('username', 'user');
        
        try {
          const response = await fetch('http://localhost:3001/api/upload', {
            method: 'POST',
            body: formData
          });
          const data = await response.json();
          
          if (data.success && data.files && data.files.length > 0) {
            const uploadedFile = data.files[0];
            setAttachments([...attachments, {
              type: file.type.startsWith('image/') ? 'image' as const : 'file' as const,
              path: uploadedFile.path,
              name: uploadedFile.name
            }]);
          }
        } catch (error) {
          console.error('Upload failed:', error);
        }
      }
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
                theme === 'dark' ? 'bg-[#0f1419] border border-[#2d3748] text-white' : 'bg-gray-100 border border-gray-300 text-gray-900'
              }`}>
                {att.type === 'folder' && <Folder size={12} className={theme === 'dark' ? 'text-blue-400' : 'text-blue-600'} />}
                {att.type === 'image' && <Image size={12} className={theme === 'dark' ? 'text-green-400' : 'text-green-600'} />}
                {att.type === 'file' && <Paperclip size={12} className={theme === 'dark' ? 'text-purple-400' : 'text-purple-600'} />}
                <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>{att.name}</span>
                <button onClick={() => removeAttachment(idx)} className={`ml-1 ${theme === 'dark' ? 'text-gray-400 hover:text-red-400' : 'text-gray-600 hover:text-red-500'}`}>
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
