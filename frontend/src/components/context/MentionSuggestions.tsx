import React from 'react';
import { FolderTree, Folder, File, Code } from 'lucide-react';

interface MentionSuggestionsProps {
  query: string;
  onSelect: (mention: string) => void;
  onClose: () => void;
}

export default function MentionSuggestions({ query, onSelect, onClose }: MentionSuggestionsProps) {
  const suggestions = [
    { type: 'workspace', label: 'workspace', Icon: FolderTree },
    { type: 'folder', label: 'folder', Icon: Folder },
    { type: 'file', label: 'file', Icon: File },
    { type: 'code', label: 'code', Icon: Code }
  ].filter(s => s.label.toLowerCase().includes(query.toLowerCase()));

  if (!suggestions.length) return null;

  return (
    <div className="absolute bottom-full left-0 mb-2 bg-gray-800 border border-gray-700 rounded-lg shadow-lg overflow-hidden">
      {suggestions.map((suggestion) => {
        const Icon = suggestion.Icon;
        return (
          <button
            key={suggestion.type}
            onClick={() => onSelect(suggestion.label)}
            className="w-full text-left px-4 py-2 hover:bg-gray-700 text-white flex items-center gap-2"
          >
            <Icon size={16} />
            <span>@{suggestion.label}</span>
          </button>
        );
      })}
    </div>
  );
}
