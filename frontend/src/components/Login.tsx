'use client';

import { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { Lock, User, ArrowLeft } from 'lucide-react';

interface LoginProps {
  onLogin: (user: { username: string; role: string; name: string }) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const { theme } = useTheme();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem('arentity_user', JSON.stringify(data.user));
        onLogin(data.user);
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('Connection error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 ${theme === 'dark' ? 'bg-gradient-to-br from-[#0f1419] via-[#1a1f29] to-[#0f1419]' : 'bg-gradient-to-br from-gray-50 via-white to-gray-50'}`}>
      <div className={`rounded-2xl p-8 w-full max-w-md shadow-2xl border ${theme === 'dark' ? 'bg-[#1a1f29] border-[#2d3748]' : 'bg-white border-gray-200'}`}>
        <button
          onClick={() => window.location.href = '/'}
          className={`flex items-center gap-2 mb-4 text-sm font-medium ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors`}
        >
          <ArrowLeft size={16} />
          Back to Home
        </button>
        
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-black text-xl">AR</span>
          </div>
          <div>
            <h1 className="text-2xl font-black bg-gradient-to-r from-blue-500 via-purple-600 to-indigo-600 bg-clip-text text-transparent">AREntity AI</h1>
            <p className={`text-xs font-semibold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>SDLC Governance Platform</p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className={`text-sm block mb-2 font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-700'}`}>Username</label>
            <div className="relative">
              <User className={`absolute left-3 top-1/2 -translate-y-1/2 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`} size={18} />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={`w-full rounded-lg px-10 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 border ${theme === 'dark' ? 'bg-[#0f1419] text-white border-[#2d3748]' : 'bg-gray-50 text-gray-900 border-gray-300'}`}
                placeholder="Enter username"
                required
              />
            </div>
          </div>

          <div>
            <label className={`text-sm block mb-2 font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-700'}`}>Password</label>
            <div className="relative">
              <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`} size={18} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full rounded-lg px-10 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 border ${theme === 'dark' ? 'bg-[#0f1419] text-white border-[#2d3748]' : 'bg-gray-50 text-gray-900 border-gray-300'}`}
                placeholder="Enter password"
                required
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-lg text-sm font-medium">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-lg font-bold disabled:opacity-50 transform hover:scale-105 transition-all shadow-lg"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className={`mt-6 pt-6 border-t ${theme === 'dark' ? 'border-[#2d3748]' : 'border-gray-200'}`}>
          <p className={`text-xs mb-3 font-semibold ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>Demo Credentials:</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              {role: 'Developer', user: 'dev', pass: 'dev123'},
              {role: 'QA', user: 'qa', pass: 'qa123'},
              {role: 'Manager', user: 'manager', pass: 'mgr123'},
              {role: 'Business', user: 'business', pass: 'biz123'}
            ].map((cred, i) => (
              <div key={i} className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-[#0f1419]' : 'bg-gray-50'}`}>
                <div className={`font-semibold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{cred.role}</div>
                <div className={`font-mono ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{cred.user} / {cred.pass}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
