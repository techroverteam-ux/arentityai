import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';

interface ChatNameModalProps {
  isOpen: boolean;
  onSubmit: (name: string) => void;
  onCancel: () => void;
}

export default function ChatNameModal({ isOpen, onSubmit, onCancel }: ChatNameModalProps) {
  const [name, setName] = useState('');

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (name.trim()) {
      onSubmit(name.trim());
      setName('');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-[#1a1f29] rounded-lg w-[400px] border border-[#2d3748]">
        <div className="p-4 border-b border-[#2d3748]">
          <div className="flex items-center gap-2">
            <MessageSquare size={20} className="text-blue-400" />
            <h2 className="text-lg font-semibold text-white">Name Your Chat</h2>
          </div>
        </div>
        <div className="p-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="e.g., Security Analysis, SBOM Review..."
            autoFocus
            className="w-full bg-[#0f1419] text-white rounded-lg p-3 text-sm border border-[#2d3748] focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <div className="p-4 border-t border-[#2d3748] flex gap-2 justify-end">
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-[#2d3748] hover:bg-[#3d4758] text-white rounded text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm font-medium"
          >
            Save & Continue
          </button>
        </div>
      </div>
    </div>
  );
}
