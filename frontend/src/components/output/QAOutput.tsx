import React from 'react';

interface QAOutputProps {
  data: {
    testCasesXML?: string;
  };
}

export default function QAOutput({ data }: QAOutputProps) {
  return (
    <div className="space-y-3">
      <div className="text-xs font-semibold text-green-400 uppercase tracking-wide">QA Output</div>
      
      {data.testCasesXML && (
        <div className="bg-[#0f1419] rounded p-3 border border-[#2d3748] max-h-60 overflow-y-auto">
          <div className="text-xs text-gray-400 mb-1.5 font-medium">Test Cases (XML)</div>
          <pre className="text-[10px] text-gray-100 overflow-x-auto">
            <code>{data.testCasesXML.substring(0, 1000)}{data.testCasesXML.length > 1000 ? '\n...' : ''}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
