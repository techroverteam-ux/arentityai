import React from 'react';
import CodeActions from './CodeActions';

interface CodeBlockProps {
  language: string;
  code: string;
}

export default function CodeBlock({ language, code }: CodeBlockProps) {
  return (
    <div className="my-3 rounded-lg overflow-hidden bg-gray-950">
      <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800">
        <span className="text-xs text-gray-400">{language}</span>
        <CodeActions code={code} />
      </div>
      <pre className="p-4 overflow-x-auto">
        <code className="text-sm text-gray-100">{code}</code>
      </pre>
    </div>
  );
}
