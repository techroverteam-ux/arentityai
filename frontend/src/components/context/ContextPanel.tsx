import React from 'react';
import { X } from 'lucide-react';
import FileUpload from './FileUpload';
import PathManager from './PathManager';

interface ContextPanelProps {
  isOpen: boolean;
  onClose: () => void;
  username: string;
}

export default function ContextPanel({ isOpen, onClose, username }: ContextPanelProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed right-0 top-0 h-full w-96 bg-gray-900 border-l border-gray-800 shadow-xl z-50">
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        <h2 className="text-lg font-semibold text-white">Context</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-white">
          <X size={20} />
        </button>
      </div>
      <div className="p-4 space-y-6">
        <PathManager username={username} />
        <FileUpload username={username} />
      </div>
    </div>
  );
}
