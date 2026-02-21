import React from 'react';

interface BusinessOutputProps {
  data: {
    userStory?: string;
    acceptanceCriteria?: string[];
  };
}

export default function BusinessOutput({ data }: BusinessOutputProps) {
  return (
    <div className="space-y-4">
      <div className="text-sm font-semibold text-purple-400">Business Output</div>
      
      {data.userStory && (
        <div>
          <div className="text-xs text-gray-400 mb-1">Updated User Story</div>
          <div className="text-sm">{data.userStory}</div>
        </div>
      )}
      
      {data.acceptanceCriteria && (
        <div>
          <div className="text-xs text-gray-400 mb-1">Acceptance Criteria</div>
          <ul className="list-disc list-inside text-sm">
            {data.acceptanceCriteria.map((criteria, idx) => (
              <li key={idx}>{criteria}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
