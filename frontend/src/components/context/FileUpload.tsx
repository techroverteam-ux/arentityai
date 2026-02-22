import React, { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

interface FileUploadProps {
  username: string;
}

export default function FileUpload({ username }: FileUploadProps) {
  const { theme } = useTheme();
  const [uploading, setUploading] = useState(false);
  const [files, setFiles] = useState<string[]>([]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList) return;

    setUploading(true);
    const formData = new FormData();
    Array.from(fileList).forEach(file => formData.append('files', file));
    formData.append('username', username);

    try {
      const res = await fetch('http://localhost:3001/api/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      setFiles(data.files || []);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <h3 className={`text-sm font-semibold mb-2 ${
        theme === 'dark' ? 'text-white' : 'text-gray-900'
      }`}>Upload Files</h3>
      <input
        type="file"
        multiple
        onChange={handleUpload}
        disabled={uploading}
        className={`block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700 ${
          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
        }`}
      />
      {files.length > 0 && (
        <div className={`mt-2 text-xs ${
          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
        }`}>
          {files.length} file(s) uploaded
        </div>
      )}
    </div>
  );
}
