import React, { useState } from 'react';
import { Shield, Lock, Eye, EyeOff, AlertTriangle } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface SecuritySettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SecuritySettings({ isOpen, onClose }: SecuritySettingsProps) {
  const { theme } = useTheme();
  const [showDetails, setShowDetails] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className={`rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto ${
        theme === 'dark' ? 'bg-[#1a1f29] border border-[#2d3748]' : 'bg-white border border-gray-200'
      }`}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Shield className="text-green-500" size={24} />
            <h2 className={`text-xl font-semibold ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              Security & Privacy
            </h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">✕</button>
        </div>

        <div className="space-y-6">
          {/* Security Status */}
          <div className={`p-4 rounded-lg border ${
            theme === 'dark' ? 'bg-green-900/20 border-green-800' : 'bg-green-50 border-green-200'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <Lock className="text-green-500" size={18} />
              <span className={`font-semibold ${
                theme === 'dark' ? 'text-green-400' : 'text-green-700'
              }`}>
                Data Protection Active
              </span>
            </div>
            <p className={`text-sm ${
              theme === 'dark' ? 'text-green-300' : 'text-green-600'
            }`}>
              All sensitive data is automatically sanitized before being sent to LLMs
            </p>
          </div>

          {/* What's Protected */}
          <div>
            <h3 className={`font-semibold mb-3 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              🛡️ What's Protected
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                'API Keys & Tokens',
                'Passwords & Secrets',
                'Email Addresses',
                'IP Addresses',
                'Database URLs',
                'Private Keys',
                'Credit Cards',
                'JWT Tokens'
              ].map((item, idx) => (
                <div key={idx} className={`p-2 rounded text-sm ${
                  theme === 'dark' ? 'bg-[#0f1419] text-gray-300' : 'bg-gray-50 text-gray-700'
                }`}>
                  ✓ {item}
                </div>
              ))}
            </div>
          </div>

          {/* Example */}
          <div>
            <button
              onClick={() => setShowDetails(!showDetails)}
              className={`flex items-center gap-2 font-semibold mb-2 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}
            >
              {showDetails ? <EyeOff size={18} /> : <Eye size={18} />}
              Example: Before & After Sanitization
            </button>
            
            {showDetails && (
              <div className="space-y-3">
                <div className={`p-3 rounded border ${
                  theme === 'dark' ? 'bg-red-900/20 border-red-800' : 'bg-red-50 border-red-200'
                }`}>
                  <div className="text-xs font-semibold text-red-500 mb-2">❌ Before (Unsafe)</div>
                  <code className={`text-xs ${
                    theme === 'dark' ? 'text-red-300' : 'text-red-700'
                  }`}>
                    apiKey: "sk-1234567890abcdef"<br/>
                    email: "john@company.com"<br/>
                    dbUrl: "mongodb://admin:pass@localhost"
                  </code>
                </div>
                
                <div className={`p-3 rounded border ${
                  theme === 'dark' ? 'bg-green-900/20 border-green-800' : 'bg-green-50 border-green-200'
                }`}>
                  <div className="text-xs font-semibold text-green-500 mb-2">✅ After (Safe)</div>
                  <code className={`text-xs ${
                    theme === 'dark' ? 'text-green-300' : 'text-green-700'
                  }`}>
                    apiKey: "&lt;REDACTED_API_KEY&gt;"<br/>
                    email: "&lt;REDACTED_EMAIL&gt;"<br/>
                    dbUrl: "&lt;REDACTED_DB_URL&gt;"
                  </code>
                </div>
              </div>
            )}
          </div>

          {/* Best Practices */}
          <div className={`p-4 rounded-lg border ${
            theme === 'dark' ? 'bg-yellow-900/20 border-yellow-800' : 'bg-yellow-50 border-yellow-200'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="text-yellow-500" size={18} />
              <span className={`font-semibold ${
                theme === 'dark' ? 'text-yellow-400' : 'text-yellow-700'
              }`}>
                Best Practices
              </span>
            </div>
            <ul className={`text-sm space-y-1 ${
              theme === 'dark' ? 'text-yellow-300' : 'text-yellow-600'
            }`}>
              <li>• Use Ollama for 100% local processing (no data leaves your machine)</li>
              <li>• Clear chat history regularly using the 🗑️ button</li>
              <li>• Review context before sending sensitive queries</li>
              <li>• Never commit .env files to version control</li>
            </ul>
          </div>

          {/* Local Mode */}
          <div>
            <h3 className={`font-semibold mb-2 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              🏠 Maximum Security: Local Mode
            </h3>
            <p className={`text-sm mb-2 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              For maximum security, use Ollama to run LLMs locally:
            </p>
            <code className={`block p-3 rounded text-xs ${
              theme === 'dark' ? 'bg-[#0f1419] text-gray-300' : 'bg-gray-100 text-gray-700'
            }`}>
              LLM_PROVIDER=ollama<br/>
              OLLAMA_URL=http://localhost:11434<br/>
              OLLAMA_MODEL=deepseek-coder
            </code>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
