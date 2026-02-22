import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface ClearChatModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ClearChatModal({ isOpen, onConfirm, onCancel }: ClearChatModalProps) {
  const { theme } = useTheme();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className={`rounded-lg p-6 max-w-md w-full mx-4 ${
        theme === 'dark' ? 'bg-[#1a1f29] border border-[#2d3748]' : 'bg-white border border-gray-200'
      }`}>
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="text-yellow-500" size={24} />
          <h2 className={`text-lg font-semibold ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            Clear Chat History?
          </h2>
        </div>
        
        <p className={`text-sm mb-6 ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
        }`}>
          This will permanently delete all messages in this chat. This action cannot be undone.
        </p>

        <div className="flex gap-3 justify-end">
          <button
            onClick={onCancel}
            className={`px-4 py-2 rounded text-sm ${
              theme === 'dark' 
                ? 'bg-[#2d3748] text-white hover:bg-[#3d4758]' 
                : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
            }`}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded text-sm bg-red-600 text-white hover:bg-red-700"
          >
            Clear Chat
          </button>
        </div>
      </div>
    </div>
  );
}
