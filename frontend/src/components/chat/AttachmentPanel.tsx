import React from 'react';
import { X, Folder, Image, File } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface Attachment {
  type: 'folder' | 'file' | 'image';
  path: string;
  name: string;
}

interface AttachmentPanelProps {
  attachments: Attachment[];
  onRemove: (index: number) => void;
}

export default function AttachmentPanel({ attachments, onRemove }: AttachmentPanelProps) {
  const { theme } = useTheme();

  if (attachments.length === 0) return null;

  return (
    <div className={`w-64 border-l p-3 overflow-y-auto ${
      theme === 'dark' ? 'bg-[#1a1f29] border-[#2d3748]' : 'bg-gray-50 border-gray-200'
    }`}>
      <div className={`text-xs font-semibold mb-3 ${
        theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
      }`}>
        Attachments ({attachments.length})
      </div>
      
      <div className="space-y-2">
        {attachments.map((att, idx) => (
          <div key={idx} className={`relative rounded-lg border p-2 ${
            theme === 'dark' ? 'bg-[#0f1419] border-[#2d3748]' : 'bg-white border-gray-200'
          }`}>
            <button
              onClick={() => onRemove(idx)}
              className="absolute top-1 right-1 p-1 rounded hover:bg-red-500 hover:text-white"
            >
              <X size={12} />
            </button>
            
            {att.type === 'image' ? (
              <div className="mb-2">
                <div className={`w-full h-32 rounded flex items-center justify-center ${
                  theme === 'dark' ? 'bg-[#2d3748]' : 'bg-gray-100'
                }`}>
                  <Image size={32} className="text-gray-400" />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 mb-2">
                {att.type === 'folder' ? (
                  <Folder size={24} className="text-blue-500" />
                ) : (
                  <File size={24} className="text-gray-400" />
                )}
              </div>
            )}
            
            <div className={`text-xs truncate ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              {att.name}
            </div>
            <div className={`text-[10px] mt-1 ${
              theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
            }`}>
              {att.type}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
