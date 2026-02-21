import React from 'react';

interface QAOutputProps {
  data: {
    testCasesXML?: string;
  };
}

export default function QAOutput({ data }: QAOutputProps) {
  return (
    <div className="space-y-4">
      <div className="text-sm font-semibold text-green-400">QA Output</div>
      
      {data.testCasesXML && (
        <div className="bg-gray-950 rounded-lg p-4">
          <div className="text-xs text-gray-400 mb-2">Test Cases (XML)</div>
          <pre className="text-xs text-gray-100 overflow-x-auto">
            <code>{data.testCasesXML}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
