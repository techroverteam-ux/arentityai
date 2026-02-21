import React from 'react';
import { X } from 'lucide-react';
import FileUpload from './FileUpload';
import PathManager from './PathManager';
import UserStoryUpload from './UserStoryUpload';
import CodeLibrary from '../library/CodeLibrary';
import ComplianceDashboard from '../compliance/ComplianceDashboard';
import { useTheme } from '@/contexts/ThemeContext';

interface ContextPanelProps {
  isOpen: boolean;
  onClose: () => void;
  username: string;
}

export default function ContextPanel({ isOpen, onClose, username }: ContextPanelProps) {
  const { theme } = useTheme();
  if (!isOpen) return null;

  return (
    <div className={`fixed right-0 top-0 h-full w-[480px] border-l shadow-xl z-50 overflow-y-auto ${
      theme === 'dark' ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'
    }`}>
      <div className={`flex items-center justify-between p-4 border-b sticky top-0 z-10 ${
        theme === 'dark' ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'
      }`}>
        <h2 className={`text-lg font-semibold ${
          theme === 'dark' ? 'text-white' : 'text-gray-900'
        }`}>Context</h2>
        <button onClick={onClose} className={theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}>
          <X size={20} />
        </button>
      </div>
      <div className="p-4 space-y-6 overflow-y-auto">
        <UserStoryUpload username={username} />
        <CodeLibrary />
        <ComplianceDashboard username={username} />
        <PathManager username={username} />
        <FileUpload username={username} />
      </div>
    </div>
  );
}
