import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface PathManagerProps {
  username: string;
}

export default function PathManager({ username }: PathManagerProps) {
  const { theme } = useTheme();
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
      <h3 className={`text-sm font-semibold mb-2 ${
        theme === 'dark' ? 'text-white' : 'text-gray-900'
      }`}>Project Path</h3>
      <input
        type="text"
        value={path}
        onChange={(e) => setPath(e.target.value)}
        placeholder="/path/to/project"
        className={`w-full rounded-lg p-2 mb-2 border ${
          theme === 'dark'
            ? 'bg-gray-800 text-white border-gray-700 placeholder-gray-400'
            : 'bg-white text-gray-900 border-gray-300 placeholder-gray-500'
        }`}
      />
      <button onClick={handleSave} className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center gap-2">
        {saved && <Check size={16} />} {saved ? 'Saved' : 'Save Path'}
      </button>
    </div>
  );
}
