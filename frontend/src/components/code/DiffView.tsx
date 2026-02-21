import React from 'react';
import { FileCode } from 'lucide-react';

interface DiffViewProps {
  before: string;
  after: string;
  language: string;
}

export default function DiffView({ before, after, language }: DiffViewProps) {
  const beforeLines = before.split('\n');
  const afterLines = after.split('\n');
  const maxLines = Math.max(beforeLines.length, afterLines.length);

  return (
    <div className="my-2 rounded-lg overflow-hidden bg-[#0f1419] border border-[#2d3748]">
      <div className="px-3 py-2 bg-[#1a1f29] border-b border-[#2d3748] flex items-center gap-2">
        <FileCode size={14} />
        <span className="text-xs text-gray-400">{language} - Code Comparison</span>
        <span className="ml-auto text-[10px] text-gray-500">{beforeLines.length} → {afterLines.length} lines</span>
      </div>
      <div className="grid grid-cols-2 divide-x divide-[#2d3748]">
        <div className="overflow-x-auto">
          <div className="text-[10px] text-red-400 px-3 py-1.5 bg-red-950/20 border-b border-[#2d3748] font-medium">Before</div>
          <div className="text-[11px] font-mono">
            {beforeLines.map((line, idx) => (
              <div key={idx} className="flex hover:bg-[#1a1f29]">
                <span className="text-gray-600 px-2 py-0.5 select-none w-10 text-right flex-shrink-0">{idx + 1}</span>
                <span className="text-gray-100 px-2 py-0.5 flex-1">{line || ' '}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <div className="text-[10px] text-green-400 px-3 py-1.5 bg-green-950/20 border-b border-[#2d3748] font-medium">After</div>
          <div className="text-[11px] font-mono">
            {afterLines.map((line, idx) => (
              <div key={idx} className="flex hover:bg-[#1a1f29]">
                <span className="text-gray-600 px-2 py-0.5 select-none w-10 text-right flex-shrink-0">{idx + 1}</span>
                <span className="text-gray-100 px-2 py-0.5 flex-1">{line || ' '}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
