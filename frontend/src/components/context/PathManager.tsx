import React, { useState } from 'react';
import { Check } from 'lucide-react';

interface PathManagerProps {
  username: string;
}

export default function PathManager({ username }: PathManagerProps) {
  const [path, setPath] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    try {
      await fetch('http://localhost:3001/api/upload/path', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, path })
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error('Failed to save path:', error);
    }
  };

  return (
    <div>
      <h3 className="text-sm font-semibold text-white mb-2">Project Path</h3>
      <input
        type="text"
        value={path}
        onChange={(e) => setPath(e.target.value)}
        placeholder="/path/to/project"
        className="w-full bg-gray-800 text-white rounded-lg p-2 mb-2 border border-gray-700"
      />
      <button onClick={handleSave} className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center gap-2">
        {saved && <Check size={16} />} {saved ? 'Saved' : 'Save Path'}
      </button>
    </div>
  );
}
