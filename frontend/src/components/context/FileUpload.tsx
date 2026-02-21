import React, { useState } from 'react';

interface FileUploadProps {
  username: string;
}

export default function FileUpload({ username }: FileUploadProps) {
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
      <h3 className="text-sm font-semibold text-white mb-2">Upload Files</h3>
      <input
        type="file"
        multiple
        onChange={handleUpload}
        disabled={uploading}
        className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700"
      />
      {files.length > 0 && (
        <div className="mt-2 text-xs text-gray-400">
          {files.length} file(s) uploaded
        </div>
      )}
    </div>
  );
}
