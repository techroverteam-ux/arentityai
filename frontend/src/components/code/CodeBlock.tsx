import React from 'react';
import CodeActions from './CodeActions';
import { FileCode } from 'lucide-react';

interface CodeBlockProps {
  language: string;
  code: string;
}

export default function CodeBlock({ language, code }: CodeBlockProps) {
  const lines = code.split('\n');
  
  return (
    <div className="my-2 rounded-lg overflow-hidden bg-[#0f1419] border border-[#2d3748]">
      <div className="flex items-center justify-between px-3 py-2 bg-[#1a1f29] border-b border-[#2d3748]">
        <div className="flex items-center gap-2">
          <FileCode size={14} />
          <span className="text-xs text-gray-400">{language}</span>
          <span className="text-[10px] text-gray-500">{lines.length} lines</span>
        </div>
        <CodeActions code={code} />
      </div>
      <div className="overflow-x-auto">
        <div className="text-[11px] font-mono">
          {lines.map((line, idx) => (
            <div key={idx} className="flex hover:bg-[#1a1f29]">
              <span className="text-gray-600 px-2 py-0.5 select-none w-10 text-right flex-shrink-0">{idx + 1}</span>
              <span className="text-gray-100 px-2 py-0.5 flex-1">{line || ' '}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
