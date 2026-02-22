import React, { useState, useEffect } from 'react';
import { X, Search } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface ChatSearchProps {
  isOpen: boolean;
  onClose: () => void;
  messages: any[];
}

export default function ChatSearch({ isOpen, onClose, messages }: ChatSearchProps) {
  const { theme } = useTheme();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    if (query.trim()) {
      const filtered = messages.filter(m => 
        m.content.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query, messages]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={`rounded-lg w-[600px] max-h-[80vh] overflow-y-auto ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
        <div className={`flex items-center justify-between p-4 border-b ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
          <h2 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Search Chat</h2>
          <button onClick={onClose} className={theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}><X size={20} /></button>
        </div>
        <div className="p-4">
          <div className="relative">
            <Search className={`absolute left-3 top-2.5 w-5 h-5 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search messages..."
              className={`w-full rounded-lg p-2 pl-10 mb-4 ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-900'}`}
              autoFocus
            />
          </div>
          <div className="space-y-2">
            {query && results.length === 0 && (
              <div className={`text-center py-8 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                No results found
              </div>
            )}
            {results.map((msg, idx) => (
              <div key={idx} className={`p-3 rounded-lg text-sm ${theme === 'dark' ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>
                <div className={`text-xs mb-1 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>
                  {msg.role === 'user' ? 'You' : 'AREntity AI'} • {new Date(msg.timestamp).toLocaleString()}
                </div>
                {msg.content.substring(0, 200)}{msg.content.length > 200 ? '...' : ''}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
