import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  title: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteConfirmModal({ isOpen, title, onConfirm, onCancel }: DeleteConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-[#1a1f29] rounded-lg w-[400px] border border-[#2d3748]">
        <div className="p-4 border-b border-[#2d3748]">
          <div className="flex items-center gap-2">
            <AlertTriangle size={20} className="text-red-400" />
            <h2 className="text-lg font-semibold text-white">Delete Chat</h2>
          </div>
        </div>
        <div className="p-4">
          <p className="text-sm text-gray-300 mb-1">Are you sure you want to delete this chat?</p>
          <p className="text-xs text-gray-500 font-mono truncate">{title}</p>
        </div>
        <div className="p-4 border-t border-[#2d3748] flex gap-2 justify-end">
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-[#2d3748] hover:bg-[#3d4758] text-white rounded text-sm"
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
