import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  title: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteConfirmModal({ isOpen, title, onConfirm, onCancel }: DeleteConfirmModalProps) {
  const { theme } = useTheme();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={`rounded-lg w-[400px] border ${theme === 'dark' ? 'bg-[#1a1f29] border-[#2d3748]' : 'bg-white border-gray-200'}`}>
        <div className={`p-4 border-b ${theme === 'dark' ? 'border-[#2d3748]' : 'border-gray-200'}`}>
          <div className="flex items-center gap-2">
            <AlertTriangle size={20} className="text-red-400" />
            <h2 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Delete Chat</h2>
          </div>
        </div>
        <div className="p-4">
          <p className={`text-sm mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Are you sure you want to delete this chat?</p>
          <p className={`text-xs font-mono truncate ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>{title}</p>
        </div>
        <div className={`p-4 border-t flex gap-2 justify-end ${theme === 'dark' ? 'border-[#2d3748]' : 'border-gray-200'}`}>
          <button
            onClick={onCancel}
            className={`px-4 py-2 rounded text-sm ${theme === 'dark' ? 'bg-[#2d3748] hover:bg-[#3d4758] text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'}`}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded text-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
