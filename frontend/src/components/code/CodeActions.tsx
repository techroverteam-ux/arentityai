import React, { useState } from 'react';
import { Copy, Check, Play, FileEdit } from 'lucide-react';

interface CodeActionsProps {
  code: string;
  language?: string;
  filePath?: string;
  onApprovalRequest?: (type: 'command' | 'file', action: string, details: string, callback: () => void) => void;
}

export default function CodeActions({ code, language, filePath, onApprovalRequest }: CodeActionsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRun = () => {
    if (onApprovalRequest) {
      onApprovalRequest(
        'command',
        'Execute command',
        code,
        () => {
          console.log('Executing:', code);
          // TODO: Execute command via backend API
        }
      );
    }
  };

  const handleApply = () => {
    if (onApprovalRequest && filePath) {
      onApprovalRequest(
        'file',
        `Create/modify file: ${filePath}`,
        code,
        () => {
          console.log('Applying to:', filePath);
          // TODO: Write file via backend API
        }
      );
    }
  };

  const isCommand = language === 'bash' || language === 'sh' || language === 'shell';
  const isCodeFile = filePath && (language === 'typescript' || language === 'javascript' || language === 'python' || language === 'java');

  return (
    <div className="flex items-center gap-2">
      <button onClick={handleCopy} className="flex items-center gap-1 text-xs text-gray-400 hover:text-white px-2 py-1">
        {copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy</>}
      </button>
      {isCommand && (
        <button onClick={handleRun} className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 px-2 py-1">
          <Play size={14} /> Run
        </button>
      )}
      {isCodeFile && (
        <button onClick={handleApply} className="flex items-center gap-1 text-xs text-green-400 hover:text-green-300 px-2 py-1">
          <FileEdit size={14} /> Apply
        </button>
      )}
    </div>
  );
}
