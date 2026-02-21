import React from 'react';

interface ManagerOutputProps {
  data: {
    summary?: string;
    manHours?: number;
    storyPoints?: number;
    riskScore?: string;
    graphData?: any;
  };
}

export default function ManagerOutput({ data }: ManagerOutputProps) {
  return (
    <div className="space-y-4">
      <div className="text-sm font-semibold text-yellow-400">Manager Output</div>
      
      {data.summary && (
        <div>
          <div className="text-xs text-gray-400 mb-1">Impact Summary</div>
          <div className="text-sm">{data.summary}</div>
        </div>
      )}
      
      <div className="grid grid-cols-3 gap-4">
        {data.manHours && (
          <div className="bg-gray-950 rounded p-3">
            <div className="text-xs text-gray-400">Man-Hours</div>
            <div className="text-2xl font-bold text-white">{data.manHours}</div>
          </div>
        )}
        {data.storyPoints && (
          <div className="bg-gray-950 rounded p-3">
            <div className="text-xs text-gray-400">Story Points</div>
            <div className="text-2xl font-bold text-white">{data.storyPoints}</div>
          </div>
        )}
        {data.riskScore && (
          <div className="bg-gray-950 rounded p-3">
            <div className="text-xs text-gray-400">Risk Score</div>
            <div className="text-2xl font-bold text-white">{data.riskScore}</div>
          </div>
        )}
      </div>
    </div>
  );
}
