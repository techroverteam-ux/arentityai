import React from 'react';
import DiffView from '../code/DiffView';

interface DeveloperOutputProps {
  data: {
    codeComparison?: { before: string; after: string; language: string; filePath?: string };
    impactAnalysis?: string;
    impactedAreas?: string[];
    impactCategory?: string;
    securityImpact?: string[];
    sbomAnalysis?: { package: string; version: string; vulnerability?: string }[];
    agileMetrics?: { complexity: number; risk: string; devHours: number };
  };
}

export default function DeveloperOutput({ data }: DeveloperOutputProps) {
  return (
    <div className="space-y-3">
      <div className="text-xs font-semibold text-blue-400 uppercase tracking-wide">Developer Output</div>
      
      {data.codeComparison && (
        <div>
          {data.codeComparison.filePath && (
            <div className="text-[10px] text-gray-500 mb-1 font-mono">{data.codeComparison.filePath}</div>
          )}
          <DiffView
            before={data.codeComparison.before}
            after={data.codeComparison.after}
            language={data.codeComparison.language}
          />
        </div>
      )}
      
      {data.impactCategory && (
        <div className="inline-block px-2 py-1 bg-blue-600 rounded text-[10px] font-semibold uppercase">
          {data.impactCategory}
        </div>
      )}
      
      {data.impactAnalysis && (
        <div className="bg-[#0f1419] rounded p-3 border border-[#2d3748]">
          <div className="text-xs text-gray-400 mb-1.5 font-medium">Impact Analysis</div>
          <div className="text-xs leading-relaxed">{data.impactAnalysis.substring(0, 500)}{data.impactAnalysis.length > 500 ? '...' : ''}</div>
        </div>
      )}
      
      {data.impactedAreas && (
        <div className="bg-[#0f1419] rounded p-3 border border-[#2d3748]">
          <div className="text-xs text-gray-400 mb-1.5 font-medium">Impacted Areas</div>
          <div className="flex flex-wrap gap-1.5">
            {data.impactedAreas.map((area, idx) => (
              <span key={idx} className="px-2 py-0.5 bg-[#2d3748] rounded text-xs">{area}</span>
            ))}
          </div>
        </div>
      )}
      
      {data.securityImpact && data.securityImpact.length > 0 && (
        <div className="bg-red-950/20 rounded p-3 border border-red-900">
          <div className="text-xs text-red-400 mb-1.5 font-medium">⚠️ Security Impact</div>
          <ul className="text-xs space-y-1">
            {data.securityImpact.map((item, idx) => (
              <li key={idx} className="text-red-300">• {item}</li>
            ))}
          </ul>
        </div>
      )}
      
      {data.sbomAnalysis && data.sbomAnalysis.length > 0 && (
        <div className="bg-[#0f1419] rounded p-3 border border-[#2d3748]">
          <div className="text-xs text-gray-400 mb-1.5 font-medium">📦 SBOM Analysis</div>
          <div className="space-y-1.5">
            {data.sbomAnalysis.map((pkg, idx) => (
              <div key={idx} className="text-xs flex items-center justify-between">
                <span className="font-mono">{pkg.package}@{pkg.version}</span>
                {pkg.vulnerability && (
                  <span className="text-red-400 text-[10px]">{pkg.vulnerability}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
      
      {data.agileMetrics && (
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-[#0f1419] rounded p-2 border border-[#2d3748]">
            <div className="text-[10px] text-gray-400">Complexity</div>
            <div className="text-lg font-bold text-white">{data.agileMetrics.complexity}/10</div>
          </div>
          <div className="bg-[#0f1419] rounded p-2 border border-[#2d3748]">
            <div className="text-[10px] text-gray-400">Risk</div>
            <div className="text-lg font-bold text-white uppercase">{data.agileMetrics.risk}</div>
          </div>
          <div className="bg-[#0f1419] rounded p-2 border border-[#2d3748]">
            <div className="text-[10px] text-gray-400">Dev Hours</div>
            <div className="text-lg font-bold text-white">{data.agileMetrics.devHours}h</div>
          </div>
        </div>
      )}
    </div>
  );
}
