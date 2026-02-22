import React from 'react';
import { X, BarChart3 } from 'lucide-react';
import PathManager from './PathManager';
import CodeLibrary from '../library/CodeLibrary';
import ComplianceDashboard from '../compliance/ComplianceDashboard';
import { useTheme } from '@/contexts/ThemeContext';

interface ContextPanelProps {
  isOpen: boolean;
  onClose: () => void;
  username: string;
  onTemplateSelect?: (template: any) => void;
  onOpenAnalytics?: () => void;
}

export default function ContextPanel({ isOpen, onClose, username, onTemplateSelect, onOpenAnalytics }: ContextPanelProps) {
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
        <button
          onClick={onOpenAnalytics}
          className={`w-full p-4 rounded-lg border transition-all hover:border-blue-500 ${
            theme === 'dark' ? 'bg-[#0f1419] border-[#2d3748] hover:bg-[#1a1f29]' : 'bg-gray-50 border-gray-200 hover:bg-white'
          }`}
        >
          <div className="flex items-center gap-3">
            <BarChart3 className="w-5 h-5 text-blue-500" />
            <div className="text-left">
              <div className={`font-semibold text-sm ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>AREntity Analytics</div>
              <div className={`text-xs ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>View chat insights & metrics</div>
            </div>
          </div>
        </button>
        <CodeLibrary onTemplateSelect={onTemplateSelect} />
        <ComplianceDashboard username={username} />
        <PathManager username={username} />
      </div>
    </div>
  );
}
