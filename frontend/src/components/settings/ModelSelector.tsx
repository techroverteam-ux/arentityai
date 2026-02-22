import React, { useState, useEffect } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

export default function ModelSelector() {
  const { theme } = useTheme();
  const [models, setModels] = useState<string[]>([]);
  const [selected, setSelected] = useState('');

  useEffect(() => {
    fetch('http://localhost:3001/api/models')
      .then(res => res.json())
      .then(data => {
        const modelList = data.models?.map((m: any) => m.name || m) || [];
        setModels(modelList);
        setSelected(modelList[0] || '');
      });
  }, []);

  return (
    <div>
      <label className={`block text-sm font-medium mb-2 ${
        theme === 'dark' ? 'text-white' : 'text-gray-900'
      }`}>LLM Model</label>
      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        className={`w-full rounded-lg p-2 border ${
          theme === 'dark' 
            ? 'bg-gray-800 text-white border-gray-700' 
            : 'bg-white text-gray-900 border-gray-300'
        }`}
      >
        {models.map(model => (
          <option key={model} value={model}>{model}</option>
        ))}
      </select>
    </div>
  );
}
