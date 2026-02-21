import React, { useState, useEffect } from 'react';

export default function ModelSelector() {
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
      <label className="block text-sm font-medium text-white mb-2">LLM Model</label>
      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        className="w-full bg-gray-800 text-white rounded-lg p-2 border border-gray-700"
      >
        {models.map(model => (
          <option key={model} value={model}>{model}</option>
        ))}
      </select>
    </div>
  );
}
