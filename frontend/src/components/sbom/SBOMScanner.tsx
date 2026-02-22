import React, { useState } from 'react';
import { Shield, Package, AlertTriangle, Download } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export default function SBOMScanner() {
  const { theme } = useTheme();
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState<string[]>([]);
  const [report, setReport] = useState<any>(null);

  const handleScan = async () => {
    setScanning(true);
    setProgress([]);
    setReport(null);

    try {
      const res = await fetch('http://localhost:3001/api/sbom-scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (reader) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (!line.trim()) continue;
          
          const eventMatch = line.match(/event: (\w+)/);
          const dataMatch = line.match(/data: (.+)/);
          
          if (eventMatch && dataMatch) {
            const event = eventMatch[1];
            const data = JSON.parse(dataMatch[1]);

            if (event === 'progress') {
              setProgress(prev => [...prev, data.message]);
            } else if (event === 'complete') {
              setReport(data.report);
            }
          }
        }
      }
    } catch (error) {
      setProgress(prev => [...prev, '❌ Scan failed']);
    } finally {
      setScanning(false);
    }
  };

  const downloadReport = async () => {
    const res = await fetch('http://localhost:3001/api/sbom-export');
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sbom-report.json';
    a.click();
  };

  return (
    <div className={`p-4 rounded-lg border ${
      theme === 'dark' ? 'bg-[#1a1f29] border-[#2d3748]' : 'bg-white border-gray-200'
    }`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Package className="text-blue-500" size={24} />
          <h3 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            SBOM Scanner
          </h3>
        </div>
        <button
          onClick={handleScan}
          disabled={scanning}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 text-sm"
        >
          {scanning ? 'Scanning...' : 'Scan Dependencies'}
        </button>
      </div>

      {progress.length > 0 && (
        <div className={`mb-4 p-3 rounded text-xs space-y-1 ${
          theme === 'dark' ? 'bg-[#0f1419]' : 'bg-gray-50'
        }`}>
          {progress.map((msg, idx) => (
            <div key={idx} className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
              {msg}
            </div>
          ))}
        </div>
      )}

      {report && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className={`p-3 rounded ${theme === 'dark' ? 'bg-[#0f1419]' : 'bg-gray-50'}`}>
              <div className="text-2xl font-bold text-blue-500">{report.summary.total}</div>
              <div className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                Total Dependencies
              </div>
            </div>
            <div className={`p-3 rounded ${
              report.summary.vulnerable > 0 
                ? 'bg-red-900/20 border border-red-800' 
                : 'bg-green-900/20 border border-green-800'
            }`}>
              <div className={`text-2xl font-bold ${
                report.summary.vulnerable > 0 ? 'text-red-500' : 'text-green-500'
              }`}>
                {report.summary.vulnerable}
              </div>
              <div className={`text-xs ${
                report.summary.vulnerable > 0 ? 'text-red-400' : 'text-green-400'
              }`}>
                Vulnerabilities
              </div>
            </div>
          </div>

          {report.vulnerabilities.length > 0 && (
            <div className={`p-3 rounded border ${
              theme === 'dark' ? 'bg-red-900/20 border-red-800' : 'bg-red-50 border-red-200'
            }`}>
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="text-red-500" size={16} />
                <span className={`text-sm font-semibold ${
                  theme === 'dark' ? 'text-red-400' : 'text-red-700'
                }`}>
                  Critical Issues
                </span>
              </div>
              <div className="space-y-2">
                {report.vulnerabilities.slice(0, 3).map((vuln: any, idx: number) => (
                  <div key={idx} className={`text-xs ${
                    theme === 'dark' ? 'text-red-300' : 'text-red-600'
                  }`}>
                    • {vuln.package}@{vuln.version} - {vuln.cve} ({vuln.severity})
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={downloadReport}
            className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded text-sm ${
              theme === 'dark' 
                ? 'bg-[#2d3748] hover:bg-[#3d4758] text-white' 
                : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
            }`}
          >
            <Download size={16} />
            Download Full Report
          </button>
        </div>
      )}
    </div>
  );
}
