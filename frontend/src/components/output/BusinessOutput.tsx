import React from 'react';

interface BusinessOutputProps {
  data: {
    userStory?: string;
    acceptanceCriteria?: string[];
  };
}

export default function BusinessOutput({ data }: BusinessOutputProps) {
  return (
    <div className="space-y-3">
      <div className="text-xs font-semibold text-purple-400 uppercase tracking-wide">Business Output</div>
      
      {data.userStory && (
        <div className="bg-[#0f1419] rounded p-3 border border-[#2d3748]">
          <div className="text-xs text-gray-400 mb-1.5 font-medium">Updated User Story</div>
          <div className="text-xs leading-relaxed">{data.userStory.substring(0, 400)}{data.userStory.length > 400 ? '...' : ''}</div>
        </div>
      )}
      
      {data.acceptanceCriteria && (
        <div className="bg-[#0f1419] rounded p-3 border border-[#2d3748]">
          <div className="text-xs text-gray-400 mb-1.5 font-medium">Acceptance Criteria</div>
          <ul className="list-disc list-inside text-xs space-y-0.5">
            {data.acceptanceCriteria.slice(0, 5).map((criteria, idx) => (
              <li key={idx}>{criteria}</li>
            ))}
            {data.acceptanceCriteria.length > 5 && <li className="text-gray-500">+{data.acceptanceCriteria.length - 5} more...</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
