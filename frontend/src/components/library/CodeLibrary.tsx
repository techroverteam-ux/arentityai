import React, { useState, useEffect } from 'react';
import { Code, Copy, Check, Plus } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface CodeLibraryProps {
  onTemplateSelect?: (template: any) => void;
}

export default function CodeLibrary({ onTemplateSelect }: CodeLibraryProps) {
  const { theme } = useTheme();
  const [templates, setTemplates] = useState<any[]>([]);
  const [copied, setCopied] = useState('');

  useEffect(() => {
    fetch('http://localhost:3001/api/library/templates')
      .then(res => res.json())
      .then(data => setTemplates(data.templates || []))
      .catch(err => console.error(err));
  }, []);

  const handleCopy = async (id: string, code: string) => {
    await navigator.clipboard.writeText(code);
    setCopied(id);
    setTimeout(() => setCopied(''), 2000);
  };

  const handleAddToChat = (template: any) => {
    if (onTemplateSelect) {
      onTemplateSelect(template);
    }
  };

  return (
    <div className="space-y-3">
      <h3 className={`text-sm font-semibold ${
        theme === 'dark' ? 'text-white' : 'text-gray-900'
      }`}>Code Library</h3>
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {templates.map(t => (
          <div key={t.id} className={`rounded p-2 border cursor-pointer hover:border-blue-500 transition-colors ${
            theme === 'dark' ? 'bg-[#0f1419] border-[#2d3748]' : 'bg-gray-50 border-gray-200'
          }`} onClick={() => handleAddToChat(t)}>
            <div className="flex items-center justify-between mb-1">
              <span className={`text-xs font-medium ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>{t.name}</span>
              <div className="flex gap-1">
                <button onClick={(e) => { e.stopPropagation(); handleAddToChat(t); }} className="p-1" title="Add to chat">
                  <Plus size={12} className="text-blue-400" />
                </button>
                <button onClick={(e) => { e.stopPropagation(); handleCopy(t.id, t.code); }} className="p-1" title="Copy code">
                  {copied === t.id ? <Check size={12} className="text-green-400" /> : <Copy size={12} className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} />}
                </button>
              </div>
            </div>
            <div className={`text-[10px] ${
              theme === 'dark' ? 'text-gray-500' : 'text-gray-600'
            }`}>{t.language} • {t.category}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
