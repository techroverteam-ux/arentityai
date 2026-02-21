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
    <div className="space-y-3">
      <div className="text-xs font-semibold text-yellow-400 uppercase tracking-wide">Manager Output</div>
      
      {data.summary && (
        <div className="text-xs leading-relaxed">{data.summary.substring(0, 300)}{data.summary.length > 300 ? '...' : ''}</div>
      )}
      
      <div className="grid grid-cols-3 gap-2">
        {data.manHours && (
          <div className="bg-[#0f1419] rounded p-2 border border-[#2d3748]">
            <div className="text-[10px] text-gray-400">Man-Hours</div>
            <div className="text-xl font-bold text-white">{data.manHours}</div>
          </div>
        )}
        {data.storyPoints && (
          <div className="bg-[#0f1419] rounded p-2 border border-[#2d3748]">
            <div className="text-[10px] text-gray-400">Story Points</div>
            <div className="text-xl font-bold text-white">{data.storyPoints}</div>
          </div>
        )}
        {data.riskScore && (
          <div className="bg-[#0f1419] rounded p-2 border border-[#2d3748]">
            <div className="text-[10px] text-gray-400">Risk Score</div>
            <div className="text-xl font-bold text-white uppercase">{data.riskScore}</div>
          </div>
        )}
      </div>
    </div>
  );
}
