import React from 'react';
import DiffView from '../code/DiffView';

interface DeveloperOutputProps {
  data: {
    codeComparison?: { before: string; after: string; language: string };
    impactAnalysis?: string;
    impactedAreas?: string[];
    impactCategory?: string;
  };
}

export default function DeveloperOutput({ data }: DeveloperOutputProps) {
  return (
    <div className="space-y-4">
      <div className="text-sm font-semibold text-blue-400">Developer Output</div>
      
      {data.codeComparison && (
        <DiffView
          before={data.codeComparison.before}
          after={data.codeComparison.after}
          language={data.codeComparison.language}
        />
      )}
      
      {data.impactAnalysis && (
        <div>
          <div className="text-xs text-gray-400 mb-1">Impact Analysis</div>
          <div className="text-sm">{data.impactAnalysis}</div>
        </div>
      )}
      
      {data.impactedAreas && (
        <div>
          <div className="text-xs text-gray-400 mb-1">Impacted Areas</div>
          <ul className="list-disc list-inside text-sm">
            {data.impactedAreas.map((area, idx) => (
              <li key={idx}>{area}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
