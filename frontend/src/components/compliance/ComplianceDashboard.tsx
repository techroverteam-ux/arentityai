import React, { useState, useEffect } from 'react';
import { Shield, AlertTriangle, CheckCircle, TrendingUp, Download, Activity, Award, Target } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export default function ComplianceDashboard({ username }: { username: string }) {
  const { theme } = useTheme();
  const [metrics, setMetrics] = useState<any>(null);

  useEffect(() => {
    fetch(`http://localhost:3001/api/compliance/metrics/${username}`)
      .then(res => res.json())
      .then(data => setMetrics(data))
      .catch(err => console.error(err));
  }, [username]);

  const downloadReport = () => {
    if (!metrics) return;
    
    const report = `
╔═══════════════════════════════════════════════════════════╗
║          AREntity AI - Enterprise Compliance Report        ║
╚═══════════════════════════════════════════════════════════╝

Organization: Anand Rathi
Generated: ${new Date().toLocaleString()}
User: ${username}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📊 COMPLIANCE METRICS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✓ Overall Compliance Score:     ${metrics.score}%
✓ Code Quality Score:           ${metrics.codeQuality}%
⚠ Security Issues Detected:     ${metrics.securityIssues}
⚠ SBOM Vulnerabilities:         ${metrics.sbomVulnerabilities}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎯 QUALITY ASSESSMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Status: ${metrics.score >= 90 ? '🟢 EXCELLENT' : metrics.score >= 75 ? '🟡 GOOD' : '🔴 NEEDS IMPROVEMENT'}
Risk Level: ${metrics.securityIssues === 0 ? 'LOW' : metrics.securityIssues <= 3 ? 'MEDIUM' : 'HIGH'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 AUDIT TRAIL (Last 10 Activities)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${metrics.auditTrail?.slice(0, 10).map((e: any, i: number) => `${i + 1}. [${new Date(e.timestamp).toLocaleString()}]
   ${e.action}
`).join('\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🏆 RECOMMENDATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${metrics.securityIssues > 0 ? '• Address security vulnerabilities immediately\n' : ''}${metrics.sbomVulnerabilities > 0 ? '• Update vulnerable dependencies\n' : ''}${metrics.codeQuality < 90 ? '• Improve code quality standards\n' : ''}${metrics.score >= 90 ? '• Excellent compliance! Maintain current standards\n' : ''}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Powered by AREntity AI | Hackathon 4.0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;
    
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AREntity-Compliance-Report-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!metrics) return <div className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Loading...</div>;

  const chartData = [
    { name: 'Compliance', value: metrics.score, color: '#10b981' },
    { name: 'Remaining', value: 100 - metrics.score, color: '#374151' }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="absolute inset-0 bg-yellow-400 blur-md opacity-50 animate-pulse"></div>
            <Award size={20} className="text-yellow-400 relative z-10" />
          </div>
          <h3 className={`text-base font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>AREntity Analytics</h3>
        </div>
        <button 
          onClick={downloadReport} 
          className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-lg text-xs font-medium text-white transition-all shadow-lg hover:shadow-xl"
        >
          <Download size={14} />
          Export
        </button>
      </div>

      {/* AR Entity Logo Score */}
      <div className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 rounded-2xl p-6 border-2 border-purple-500 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
        
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="text-purple-300 text-xs font-bold tracking-wider">AR</div>
              <div className="h-4 w-px bg-purple-400"></div>
              <div className="text-purple-300 text-xs font-bold">ENTITY SCORE</div>
            </div>
            <div className="text-6xl font-black text-white mb-2 tracking-tight">{metrics.score}<span className="text-3xl text-purple-300">%</span></div>
            <div className="flex items-center gap-2">
              <div className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm ${
                metrics.score >= 90 ? 'bg-green-500/80 text-white' : 
                metrics.score >= 75 ? 'bg-yellow-500/80 text-black' : 'bg-red-500/80 text-white'
              }`}>
                {metrics.score >= 90 ? '🏆 ENTERPRISE READY' : metrics.score >= 75 ? '⭐ PRODUCTION GRADE' : '⚠️ NEEDS ATTENTION'}
              </div>
            </div>
          </div>
          
          {/* 3D Hexagon Progress */}
          <div className="relative w-32 h-32">
            <svg viewBox="0 0 100 100" className="transform rotate-0">
              {/* Hexagon Background */}
              <polygon 
                points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" 
                fill="none" 
                stroke="rgba(255,255,255,0.1)" 
                strokeWidth="2"
              />
              {/* Hexagon Progress */}
              <polygon 
                points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" 
                fill="none" 
                stroke="url(#hexGradient)" 
                strokeWidth="4"
                strokeDasharray="300"
                strokeDashoffset={300 - (metrics.score * 3)}
                strokeLinecap="round"
                className="drop-shadow-2xl"
              />
              <defs>
                <linearGradient id="hexGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#60a5fa" />
                  <stop offset="50%" stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Shield size={28} className="text-white mx-auto drop-shadow-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metric Cards with AR Theme */}
      <div className="grid grid-cols-3 gap-2">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg blur opacity-50 group-hover:opacity-75 transition-opacity"></div>
          <div className="relative bg-gradient-to-br from-green-600 to-emerald-700 rounded-lg p-3 border border-green-400 shadow-lg">
            <div className="flex items-center gap-1.5 mb-1.5">
              <CheckCircle size={14} className="text-white" />
              <span className="text-[10px] text-green-100 font-bold">QUALITY</span>
            </div>
            <div className="text-2xl font-black text-white">{metrics.codeQuality}%</div>
            <div className="h-1 bg-white/30 rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-white rounded-full" style={{ width: `${metrics.codeQuality}%` }}></div>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-rose-600 rounded-lg blur opacity-50 group-hover:opacity-75 transition-opacity"></div>
          <div className="relative bg-gradient-to-br from-red-600 to-rose-700 rounded-lg p-3 border border-red-400 shadow-lg">
            <div className="flex items-center gap-1.5 mb-1.5">
              <AlertTriangle size={14} className="text-white" />
              <span className="text-[10px] text-red-100 font-bold">SECURITY</span>
            </div>
            <div className="text-2xl font-black text-white">{metrics.securityIssues}</div>
            <div className="text-[9px] text-red-100 mt-1">Issues Found</div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg blur opacity-50 group-hover:opacity-75 transition-opacity"></div>
          <div className="relative bg-gradient-to-br from-amber-600 to-orange-700 rounded-lg p-3 border border-amber-400 shadow-lg">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Target size={14} className="text-white" />
              <span className="text-[10px] text-amber-100 font-bold">SBOM</span>
            </div>
            <div className="text-2xl font-black text-white">{metrics.sbomVulnerabilities}</div>
            <div className="text-[9px] text-amber-100 mt-1">Vulnerabilities</div>
          </div>
        </div>
      </div>

      {/* AR Entity Impact Radar */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-slate-700 shadow-xl">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
          <span className={`text-sm font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Impact Analysis</span>
        </div>
        
        {/* Radar Chart Simulation */}
        <div className="relative h-40 flex items-center justify-center">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            {/* Radar Grid */}
            <circle cx="100" cy="100" r="80" fill="none" stroke="#334155" strokeWidth="1" />
            <circle cx="100" cy="100" r="60" fill="none" stroke="#334155" strokeWidth="1" />
            <circle cx="100" cy="100" r="40" fill="none" stroke="#334155" strokeWidth="1" />
            <circle cx="100" cy="100" r="20" fill="none" stroke="#334155" strokeWidth="1" />
            
            {/* Radar Lines */}
            <line x1="100" y1="100" x2="100" y2="20" stroke="#334155" strokeWidth="1" />
            <line x1="100" y1="100" x2="169" y2="50" stroke="#334155" strokeWidth="1" />
            <line x1="100" y1="100" x2="169" y2="150" stroke="#334155" strokeWidth="1" />
            <line x1="100" y1="100" x2="100" y2="180" stroke="#334155" strokeWidth="1" />
            <line x1="100" y1="100" x2="31" y2="150" stroke="#334155" strokeWidth="1" />
            <line x1="100" y1="100" x2="31" y2="50" stroke="#334155" strokeWidth="1" />
            
            {/* Data Polygon */}
            <polygon 
              points="100,30 155,60 155,140 100,165 45,140 45,60" 
              fill="rgba(34, 211, 238, 0.2)" 
              stroke="#22d3ee" 
              strokeWidth="2"
            />
            
            {/* Data Points */}
            <circle cx="100" cy="30" r="4" fill="#22d3ee" className="drop-shadow-lg" />
            <circle cx="155" cy="60" r="4" fill="#22d3ee" className="drop-shadow-lg" />
            <circle cx="155" cy="140" r="4" fill="#22d3ee" className="drop-shadow-lg" />
            <circle cx="100" cy="165" r="4" fill="#22d3ee" className="drop-shadow-lg" />
            <circle cx="45" cy="140" r="4" fill="#22d3ee" className="drop-shadow-lg" />
            <circle cx="45" cy="60" r="4" fill="#22d3ee" className="drop-shadow-lg" />
          </svg>
          
          {/* Labels */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 text-[9px] text-cyan-400 font-bold">API</div>
          <div className="absolute top-1/4 right-0 text-[9px] text-cyan-400 font-bold">UI</div>
          <div className="absolute bottom-1/4 right-0 text-[9px] text-cyan-400 font-bold">DATA</div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[9px] text-cyan-400 font-bold">SECURITY</div>
          <div className="absolute bottom-1/4 left-0 text-[9px] text-cyan-400 font-bold">SBOM</div>
          <div className="absolute top-1/4 left-0 text-[9px] text-cyan-400 font-bold">CODE</div>
        </div>
      </div>

      {/* Activity Stream */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-slate-700 shadow-xl">
        <div className="flex items-center gap-2 mb-3">
          <Activity size={16} className="text-purple-400" />
          <span className={`text-sm font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Live Activity Stream</span>
        </div>
        <div className="space-y-2 max-h-36 overflow-y-auto">
          {metrics.auditTrail?.slice(0, 5).map((entry: any, idx: number) => (
            <div key={idx} className="group flex items-start gap-2 p-2 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-purple-500 transition-all hover:shadow-lg">
              <div className="relative mt-1">
                <div className="w-2 h-2 bg-purple-500 rounded-full group-hover:animate-ping absolute"></div>
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-gray-200 font-medium">{entry.action}</div>
                <div className="text-[9px] text-gray-500 mt-0.5">{new Date(entry.timestamp).toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
