import React from 'react';

interface DiffViewProps {
  before: string;
  after: string;
  language: string;
}

export default function DiffView({ before, after, language }: DiffViewProps) {
  return (
    <div className="my-3 rounded-lg overflow-hidden bg-gray-950">
      <div className="px-4 py-2 bg-gray-900 border-b border-gray-800">
        <span className="text-xs text-gray-400">{language} - Code Comparison</span>
      </div>
      <div className="grid grid-cols-2 divide-x divide-gray-800">
        <div className="p-4">
          <div className="text-xs text-red-400 mb-2">Before</div>
          <pre className="text-sm text-gray-100 overflow-x-auto">
            <code>{before}</code>
          </pre>
        </div>
        <div className="p-4">
          <div className="text-xs text-green-400 mb-2">After</div>
          <pre className="text-sm text-gray-100 overflow-x-auto">
            <code>{after}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
