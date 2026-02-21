import React, { useState } from 'react';
import { X } from 'lucide-react';

interface ChatSearchProps {
  isOpen: boolean;
  onClose: () => void;
  messages: any[];
}

export default function ChatSearch({ isOpen, onClose, messages }: ChatSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);

  const handleSearch = () => {
    const filtered = messages.filter(m => 
      m.content.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-lg w-[600px] max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <h2 className="text-lg font-semibold text-white">Search Chat</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><X size={20} /></button>
        </div>
        <div className="p-4">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search messages..."
            className="w-full bg-gray-800 text-white rounded-lg p-2 mb-4"
          />
          <div className="space-y-2">
            {results.map((msg, idx) => (
              <div key={idx} className="p-3 bg-gray-800 rounded-lg text-sm text-gray-300">
                {msg.content.substring(0, 200)}...
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
