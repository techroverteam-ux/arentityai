import React, { useState } from 'react';
import { Upload, CheckCircle, XCircle, FileText } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface UserStoryUploadProps {
  username: string;
}

export default function UserStoryUpload({ username }: UserStoryUploadProps) {
  const { theme } = useTheme();
  const [uploading, setUploading] = useState(false);
  const [userStory, setUserStory] = useState<any>(null);
  const [error, setError] = useState('');
  const [organization, setOrganization] = useState('');

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.docx')) {
      setError('Only .docx files are supported');
      return;
    }

    setUploading(true);
    setError('');
    const formData = new FormData();
    formData.append('file', file);
    formData.append('username', username);
    formData.append('organization', organization);

    try {
      const res = await fetch('http://localhost:3001/api/upload/userstory', {
        method: 'POST',
        body: formData
      });
      
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error);
      }

      const data = await res.json();
      setUserStory(data);
      setError('');
    } catch (err: any) {
      setError(err.message);
      setUserStory(null);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-3">
      <h3 className={`text-sm font-semibold ${
        theme === 'dark' ? 'text-white' : 'text-gray-900'
      }`}>User Story Upload</h3>
      
      <input
        type="text"
        value={organization}
        onChange={(e) => setOrganization(e.target.value)}
        placeholder="Organization (e.g., Anand Rathi)"
        className={`w-full rounded-lg p-2 text-sm border ${
          theme === 'dark'
            ? 'bg-gray-800 text-white border-gray-700 placeholder-gray-400'
            : 'bg-white text-gray-900 border-gray-300 placeholder-gray-500'
        }`}
      />

      <div className="relative">
        <input
          type="file"
          accept=".docx"
          onChange={handleUpload}
          disabled={uploading}
          className="hidden"
          id="userstory-upload"
        />
        <label
          htmlFor="userstory-upload"
          className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 text-white rounded-lg cursor-pointer text-sm"
        >
          <Upload size={16} />
          {uploading ? 'Validating...' : 'Upload User Story (.docx)'}
        </label>
      </div>

      {error && (
        <div className="flex items-start gap-2 p-2 bg-red-950/20 border border-red-900 rounded text-xs text-red-300">
          <XCircle size={14} className="flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {userStory && (
        <div className="flex items-start gap-2 p-2 bg-green-950/20 border border-green-900 rounded text-xs text-green-300">
          <CheckCircle size={14} className="flex-shrink-0 mt-0.5" />
          <div>
            <div className="font-medium">{userStory.title}</div>
            <div className="text-[10px] text-gray-400 mt-0.5">
              {userStory.organization} • Template validated
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
