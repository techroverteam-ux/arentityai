import React from 'react';
import { AlertCircle, Terminal, FileText, Folder } from 'lucide-react';

interface ApprovalModalProps {
  isOpen: boolean;
  type: 'command' | 'file' | 'folder';
  action: string;
  details: string;
  onApprove: () => void;
  onReject: () => void;
}

export default function ApprovalModal({ isOpen, type, action, details, onApprove, onReject }: ApprovalModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-[#1a1f29] rounded-lg w-[500px] border-2 border-yellow-500 shadow-2xl">
        <div className="p-4 border-b border-[#2d3748] bg-yellow-900/20">
          <div className="flex items-center gap-2">
            <AlertCircle size={20} className="text-yellow-400" />
            <h2 className="text-lg font-semibold text-white">Approval Required</h2>
          </div>
        </div>
        
        <div className="p-4">
          <div className="flex items-start gap-3 mb-4">
            {type === 'command' ? (
              <Terminal size={24} className="text-blue-400 flex-shrink-0" />
            ) : type === 'folder' ? (
              <Folder size={24} className="text-yellow-400 flex-shrink-0" />
            ) : (
              <FileText size={24} className="text-green-400 flex-shrink-0" />
            )}
            <div className="flex-1">
              <div className="text-sm font-medium text-white mb-2">
                {type === 'command' ? 'Run Command' : type === 'folder' ? 'Access Folder' : 'Create/Modify File'}
              </div>
              <div className="text-xs text-gray-400 mb-3">{action}</div>
              <div className="bg-[#0f1419] rounded p-3 border border-[#2d3748] max-h-48 overflow-y-auto">
                <pre className="text-xs text-gray-300 font-mono whitespace-pre-wrap">{details}</pre>
              </div>
            </div>
          </div>
          
          <div className="bg-yellow-900/20 border border-yellow-700 rounded p-3 mb-4">
            <div className="text-xs text-yellow-300">
              ⚠️ This action will modify your system. Please review carefully before approving.
            </div>
          </div>
        </div>
        
        <div className="p-4 border-t border-[#2d3748] flex gap-2 justify-end">
          <button
            onClick={onReject}
            className="px-4 py-2 bg-[#2d3748] hover:bg-[#3d4758] text-white rounded text-sm font-medium"
          >
            Reject
          </button>
          <button
            onClick={onApprove}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded text-sm font-medium"
          >
            Approve & Execute
          </button>
        </div>
      </div>
    </div>
  );
}
