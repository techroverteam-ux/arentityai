'use client';

import { useState } from 'react';

interface LoginProps {
  onLogin: (user: { username: string; role: string; name: string }) => void;
}

export default function Login({ onLogin }: LoginProps) {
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
    <div className="min-h-screen bg-gradient-to-br from-[#0f1419] via-[#1a1f29] to-[#0f1419] flex items-center justify-center p-4">
      <div className="bg-[#1a1f29] border border-[#2d3748] rounded-lg p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-white mb-2">AREntity AI</h1>
        <p className="text-gray-400 mb-6">Impact Analysis Platform</p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-sm text-gray-400 block mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-[#0f1419] text-white border border-[#2d3748] rounded px-4 py-2 focus:outline-none focus:border-[#0969da]"
              placeholder="Enter username"
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-400 block mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#0f1419] text-white border border-[#2d3748] rounded px-4 py-2 focus:outline-none focus:border-[#0969da]"
              placeholder="Enter password"
              required
            />
          </div>

          {error && (
            <div className="bg-red-900/20 border border-red-500 text-red-400 px-4 py-2 rounded text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0969da] hover:bg-[#0860ca] text-white py-2 rounded font-semibold disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-[#2d3748]">
          <p className="text-xs text-gray-500 mb-2">Demo Credentials:</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-[#0f1419] p-2 rounded">
              <div className="text-gray-400">Developer</div>
              <div className="text-white">dev / dev123</div>
            </div>
            <div className="bg-[#0f1419] p-2 rounded">
              <div className="text-gray-400">QA</div>
              <div className="text-white">qa / qa123</div>
            </div>
            <div className="bg-[#0f1419] p-2 rounded">
              <div className="text-gray-400">Manager</div>
              <div className="text-white">manager / mgr123</div>
            </div>
            <div className="bg-[#0f1419] p-2 rounded">
              <div className="text-gray-400">Business</div>
              <div className="text-white">business / biz123</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
