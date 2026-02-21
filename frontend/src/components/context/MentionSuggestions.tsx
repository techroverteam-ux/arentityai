import React, { useState, useEffect } from 'react';
import { FolderTree, Folder, File, X } from 'lucide-react';

interface MentionSuggestionsProps {
  query: string;
  onSelect: (mention: string) => void;
  onClose: () => void;
}

interface FileItem {
  name: string;
  path: string;
  type: 'file' | 'folder';
}

export default function MentionSuggestions({ query, onSelect, onClose }: MentionSuggestionsProps) {
  const [items, setItems] = useState<FileItem[]>([]);
  const [currentPath, setCurrentPath] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadItems(currentPath);
  }, [currentPath]);

  const loadItems = async (path: string) => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3001/api/browse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path })
      });
      const data = await res.json();
      setItems(data.items || []);
      if (!currentPath && data.currentPath) {
        setCurrentPath(data.currentPath);
      }
    } catch (error) {
      console.error('Failed to load items:', error);
    }
    setLoading(false);
  };

  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="absolute bottom-full left-0 mb-2 w-96 bg-gray-800 border border-gray-700 rounded-lg shadow-lg overflow-hidden">
      <div className="flex items-center justify-between p-2 border-b border-gray-700">
        <div className="text-xs text-gray-400 truncate flex-1">{currentPath || 'Home'}</div>
        <button onClick={onClose} className="text-gray-400 hover:text-white">
          <X size={14} />
        </button>
      </div>
      <div className="max-h-64 overflow-y-auto">
        {currentPath && (
          <button
            onClick={() => setCurrentPath(currentPath.split('/').slice(0, -1).join('/'))}
            className="w-full text-left px-3 py-2 hover:bg-gray-700 text-white flex items-center gap-2 text-sm"
          >
            <Folder size={16} />
            <span>..</span>
          </button>
        )}
        {loading ? (
          <div className="p-4 text-center text-gray-400 text-sm">Loading...</div>
        ) : filteredItems.length === 0 ? (
          <div className="p-4 text-center text-gray-400 text-sm">No items found</div>
        ) : (
          filteredItems.map((item) => (
            <button
              key={item.path}
              onClick={() => {
                if (item.type === 'folder') {
                  setCurrentPath(item.path);
                } else {
                  onSelect(item.path);
                }
              }}
              className="w-full text-left px-3 py-2 hover:bg-gray-700 text-white flex items-center gap-2 text-sm"
            >
              {item.type === 'folder' ? <Folder size={16} /> : <File size={16} />}
              <span className="truncate">{item.name}</span>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
