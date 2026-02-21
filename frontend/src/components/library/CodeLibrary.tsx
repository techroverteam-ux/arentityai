import React, { useState, useEffect } from 'react';
import { Code, Copy, Check } from 'lucide-react';

export default function CodeLibrary() {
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

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-white">Code Library</h3>
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {templates.map(t => (
          <div key={t.id} className="bg-[#0f1419] rounded p-2 border border-[#2d3748]">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-white">{t.name}</span>
              <button onClick={() => handleCopy(t.id, t.code)} className="p-1">
                {copied === t.id ? <Check size={12} className="text-green-400" /> : <Copy size={12} className="text-gray-400" />}
              </button>
            </div>
            <div className="text-[10px] text-gray-500">{t.language} • {t.category}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
