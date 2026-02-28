'use client';

import React, { useState, useEffect } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { BarChart3, MessageSquare, Clock, TrendingUp, FileText, Shield, Bug, Users, ArrowLeft, Trash2, Search } from 'lucide-react';

interface ChatSession {
  id: string;
  title: string;
  timestamp: number;
  messages: Message[];
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

interface DashboardProps {
  username: string;
  role: string;
  onBack: () => void;
}

export default function ChatDashboard({ username, role, onBack }: DashboardProps) {
  const { theme } = useTheme();
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [filteredSessions, setFilteredSessions] = useState<ChatSession[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showChatList, setShowChatList] = useState(false);
  const [projectMetrics, setProjectMetrics] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalChats: 0,
    totalMessages: 0,
    avgMessagesPerChat: 0,
    topTopics: [] as { topic: string; count: number }[],
    recentActivity: [] as { date: string; count: number }[]
  });

  useEffect(() => {
    loadSessions();
  }, [username]);

  useEffect(() => {
    const filtered = sessions.filter(s => 
      s.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredSessions(filtered);
  }, [searchQuery, sessions]);

  const loadSessions = () => {
    const stored = localStorage.getItem(`arentity_sessions_${username}`);
    if (stored) {
      const parsed: ChatSession[] = JSON.parse(stored);
      setSessions(parsed);
      setFilteredSessions(parsed);
      calculateStats(parsed);
    }
  };

  const deleteChat = (sessionId: string) => {
    if (confirm('Are you sure you want to delete this chat?')) {
      const updated = sessions.filter(s => s.id !== sessionId);
      setSessions(updated);
      localStorage.setItem(`arentity_sessions_${username}`, JSON.stringify(updated));
      calculateStats(updated);
    }
  };

  const deleteAllChats = () => {
    if (confirm('Are you sure you want to delete ALL chats? This cannot be undone.')) {
      setSessions([]);
      setFilteredSessions([]);
      localStorage.removeItem(`arentity_sessions_${username}`);
      calculateStats([]);
    }
  };

  const calculateStats = (sessions: ChatSession[]) => {
    const totalChats = sessions.length;
    const totalMessages = sessions.reduce((sum, s) => sum + s.messages.length, 0);
    const avgMessagesPerChat = totalChats > 0 ? Math.round(totalMessages / totalChats) : 0;

    const topicMap = new Map<string, number>();
    
    // Role-specific keywords
    const roleKeywords: Record<string, string[]> = {
      Developer: ['security', 'sbom', 'vulnerability', 'code', 'bug', 'api', 'database', 'dependency', 'cve', 'injection'],
      QA: ['test', 'testing', 'quality', 'regression', 'coverage', 'scenario', 'validation', 'defect', 'automation', 'assertion'],
      Manager: ['estimation', 'risk', 'hours', 'story points', 'complexity', 'resource', 'sprint', 'timeline', 'effort', 'planning'],
      Business: ['user story', 'requirement', 'acceptance', 'criteria', 'feature', 'business value', 'stakeholder', 'scope', 'priority', 'deliverable']
    };
    
    const keywords = roleKeywords[role] || roleKeywords.Developer;
    
    sessions.forEach(s => {
      s.messages.forEach(m => {
        if (m.role === 'assistant') {
          const content = m.content.toLowerCase();
          keywords.forEach(keyword => {
            if (content.includes(keyword)) {
              topicMap.set(keyword, (topicMap.get(keyword) || 0) + 1);
            }
          });
        }
      });
    });
    
    const topTopics = Array.from(topicMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([topic, count]) => ({ topic, count }));

    const now = Date.now();
    const dayMs = 24 * 60 * 60 * 1000;
    const recentActivity = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(now - i * dayMs);
      const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const count = sessions.filter(s => {
        const sessionDate = new Date(s.timestamp);
        return sessionDate.toDateString() === date.toDateString();
      }).length;
      return { date: dateStr, count };
    }).reverse();

    setStats({
      totalChats,
      totalMessages,
      avgMessagesPerChat,
      topTopics,
      recentActivity
    });
  };

  const analyzeProject = async (projectPath: string) => {
    try {
      const loadingMetrics = {
        path: projectPath,
        name: projectPath.split('/').pop(),
        score: 0,
        quality: 0,
        security: 0,
        sbom: 0,
        files: 0,
        analyzedAt: new Date().toLocaleTimeString(),
        reasons: {
          score: 'Analyzing project structure...',
          quality: 'Scanning code quality...',
          security: 'Checking security...',
          sbom: 'Analyzing dependencies...'
        }
      };
      setProjectMetrics(prev => [...prev, loadingMetrics]);

      // Call REAL analysis endpoint
      const res = await fetch('http://localhost:3001/api/projects/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectPath })
      });

      const data = await res.json();
      
      if (data.success && data.metrics) {
        const m = data.metrics;
        const finalMetrics = {
          path: projectPath,
          name: m.projectName,
          score: m.score,
          quality: m.quality,
          security: m.security,
          sbom: m.sbom,
          files: m.files,
          analyzedAt: new Date().toLocaleTimeString(),
          reasons: {
            score: m.score >= 80 ? `Excellent (${m.files} files, ${m.lines} lines)` : m.score >= 70 ? `Good quality with ${m.issues.length} minor issues` : m.score >= 60 ? `Moderate - ${m.security} security issues found` : `Poor - ${m.security} security + ${m.sbom} SBOM issues`,
            quality: m.quality >= 90 ? `Outstanding - avg ${Math.round(m.lines/m.files)} lines/file` : m.quality >= 80 ? `Well-structured - ${m.files} files analyzed` : m.quality >= 70 ? `Acceptable - ${m.issues.length} quality issues` : `Poor - ${m.issues.length} issues detected`,
            security: m.security === 0 ? `No vulnerabilities in ${m.files} files` : m.security <= 2 ? `${m.security} minor issue(s) detected` : `${m.security} vulnerabilities - immediate action needed`,
            sbom: m.sbom === 0 ? `All ${Object.keys(m.languages || {}).length} dependencies secure` : m.sbom <= 5 ? `${m.sbom} minor dependency issues` : `${m.sbom} vulnerable dependencies - update required`
          }
        };

        setProjectMetrics(prev => prev.map(p => 
          p.path === projectPath && p.score === 0 ? finalMetrics : p
        ));

        alert(`✅ "${finalMetrics.name}" analyzed!\n\nScore: ${m.score}% (${m.files} files)\nQuality: ${m.quality}%\nSecurity: ${m.security} issues\nSBOM: ${m.sbom} vulnerabilities`);
      }
    } catch (error) {
      console.error('Analysis error:', error);
      setProjectMetrics(prev => prev.filter(p => p.path !== projectPath || p.score !== 0));
      alert('❌ Failed to analyze. Check path and try again.');
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-[#0f1419] text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className={`border-b ${theme === 'dark' ? 'border-gray-800 bg-[#1a1f2e]' : 'border-gray-200 bg-white'} shadow-sm`}>
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={onBack} className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}>
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Chat Analytics Dashboard</h1>
                <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {username} • <span className="text-blue-500 font-semibold">{role}</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowChatList(!showChatList)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${theme === 'dark' ? 'bg-blue-500/10 text-blue-400 hover:bg-blue-500/20' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}
              >
                {showChatList ? 'Show Analytics' : 'Manage Chats'}
              </button>
              <button
                onClick={() => {
                  const path = prompt('Enter full project path (e.g., /Users/yourname/Documents/project):');
                  if (path && path.trim()) {
                    // Validate path format
                    if (path.startsWith('/') || path.startsWith('../') || path.startsWith('~/') || path.startsWith('./')) {
                      analyzeProject(path.trim());
                    } else {
                      alert('❌ Invalid path format!\n\nPlease enter a valid path:\n• Absolute: /Users/yourname/project\n• Relative: ../backend\n• Home: ~/Documents/project');
                    }
                  }
                }}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2 ${theme === 'dark' ? 'bg-purple-500/10 text-purple-400 hover:bg-purple-500/20' : 'bg-purple-50 text-purple-600 hover:bg-purple-100'}`}
              >
                <FileText className="w-4 h-4" />
                Analyze Project
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {showChatList ? (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} />
                  <input
                    type="text"
                    placeholder="Search chats..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`w-full pl-10 pr-4 py-2 rounded-lg border ${theme === 'dark' ? 'bg-[#1a1f2e] border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                  />
                </div>
              </div>
              <button
                onClick={deleteAllChats}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-semibold flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Delete All
              </button>
            </div>

            <div className={`rounded-xl border ${theme === 'dark' ? 'bg-[#1a1f2e] border-gray-800' : 'bg-white border-gray-200'}`}>
              <div className={`p-4 border-b ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
                <h3 className="font-semibold">All Chats ({filteredSessions.length})</h3>
              </div>
              <div className={`divide-y ${theme === 'dark' ? 'divide-gray-800' : 'divide-gray-200'}`}>
                {filteredSessions.length === 0 ? (
                  <div className="p-8 text-center">
                    <MessageSquare className={`w-12 h-12 mx-auto mb-3 ${theme === 'dark' ? 'text-gray-600' : 'text-gray-400'}`} />
                    <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                      {searchQuery ? 'No chats found' : 'No chats yet'}
                    </p>
                  </div>
                ) : (
                  filteredSessions.map(session => (
                    <div key={session.id} className={`p-4 hover:bg-opacity-50 transition-colors ${theme === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-50'}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium mb-1">{session.title}</h4>
                          <div className="flex items-center gap-4 text-sm">
                            <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                              {new Date(session.timestamp).toLocaleDateString('en-US', { 
                                month: 'short', 
                                day: 'numeric', 
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </span>
                            <span className={`px-2 py-0.5 rounded text-xs ${theme === 'dark' ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
                              {session.messages.length} messages
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => deleteChat(session.id)}
                          className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                          title="Delete chat"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className={`p-5 rounded-xl ${theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'} border ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Total Chats</p>
                    <p className="text-2xl font-bold mt-1">{stats.totalChats}</p>
                  </div>
                  <MessageSquare className="w-8 h-8 text-blue-500 opacity-50" />
                </div>
              </div>

              <div className={`p-5 rounded-xl ${theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'} border ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Total Messages</p>
                    <p className="text-2xl font-bold mt-1">{stats.totalMessages}</p>
                  </div>
                  <BarChart3 className="w-8 h-8 text-green-500 opacity-50" />
                </div>
              </div>

              <div className={`p-5 rounded-xl ${theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'} border ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Avg Messages/Chat</p>
                    <p className="text-2xl font-bold mt-1">{stats.avgMessagesPerChat}</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-purple-500 opacity-50" />
                </div>
              </div>
            </div>

            {/* Project Metrics Cards */}
            {projectMetrics.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold">Project Comparisons ({projectMetrics.length})</h3>
                  <button 
                    onClick={() => setProjectMetrics([])} 
                    className="text-xs text-red-500 hover:text-red-400"
                  >
                    Clear All
                  </button>
                </div>
                {projectMetrics.map((project, idx) => (
                  <div key={idx} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gradient-to-br from-purple-900/20 to-blue-900/20 border-purple-800' : 'bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200'} border`}>
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="text-sm font-semibold flex items-center gap-2">
                          <FileText className="w-4 h-4 text-purple-500" />
                          {project.name}
                        </h4>
                        <p className="text-[9px] text-gray-500">Last: {project.analyzedAt}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => analyzeProject(project.path)} 
                          className="text-xs px-2 py-1 rounded bg-blue-500 hover:bg-blue-600 text-white"
                          title="Refresh analysis"
                        >
                          ↻
                        </button>
                        <button 
                          onClick={() => setProjectMetrics(prev => prev.filter((_, i) => i !== idx))} 
                          className="text-gray-400 hover:text-white"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-2 mb-3">
                      <div className={`p-2 rounded ${theme === 'dark' ? 'bg-black/20' : 'bg-white/50'}`}>
                        <p className={`text-[10px] ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Score</p>
                        <p className="text-lg font-bold text-purple-500">{project.score}%</p>
                      </div>
                      <div className={`p-2 rounded ${theme === 'dark' ? 'bg-black/20' : 'bg-white/50'}`}>
                        <p className={`text-[10px] ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Quality</p>
                        <p className="text-lg font-bold text-green-500">{project.quality}%</p>
                      </div>
                      <div className={`p-2 rounded ${theme === 'dark' ? 'bg-black/20' : 'bg-white/50'}`}>
                        <p className={`text-[10px] ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Security</p>
                        <p className="text-lg font-bold text-blue-500">{project.security}</p>
                      </div>
                      <div className={`p-2 rounded ${theme === 'dark' ? 'bg-black/20' : 'bg-white/50'}`}>
                        <p className={`text-[10px] ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>SBOM</p>
                        <p className="text-lg font-bold text-orange-500">{project.sbom}</p>
                      </div>
                    </div>
                    <div className={`p-3 rounded ${theme === 'dark' ? 'bg-black/30' : 'bg-white/70'}`}>
                      <h5 className="text-xs font-semibold mb-2 flex items-center gap-1">
                        <Shield className="w-3 h-3" />
                        Analysis
                      </h5>
                      <div className="space-y-1 text-[10px]">
                        <div className="flex gap-2">
                          <span className="text-purple-500 font-semibold w-14">Score:</span>
                          <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>{project.reasons.score}</span>
                        </div>
                        <div className="flex gap-2">
                          <span className="text-green-500 font-semibold w-14">Quality:</span>
                          <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>{project.reasons.quality}</span>
                        </div>
                        <div className="flex gap-2">
                          <span className="text-blue-500 font-semibold w-14">Security:</span>
                          <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>{project.reasons.security}</span>
                        </div>
                        <div className="flex gap-2">
                          <span className="text-orange-500 font-semibold w-14">SBOM:</span>
                          <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>{project.reasons.sbom}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Top Topics Chart */}
              <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'} border ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-500" />
                  Top Topics Discussed
                </h3>
                {stats.topTopics.length === 0 ? (
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>No topics analyzed yet</p>
                ) : (
                  <div className="space-y-3">
                    {stats.topTopics.map((topic, idx) => {
                      const maxCount = Math.max(...stats.topTopics.map(t => t.count));
                      const percentage = (topic.count / maxCount) * 100;
                      return (
                        <div key={idx}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium capitalize">{topic.topic}</span>
                            <span className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{topic.count}</span>
                          </div>
                          <div className={`h-2 rounded-full ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200'}`}>
                            <div 
                              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Activity Timeline */}
              <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'} border ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-green-500" />
                  Activity (Last 7 Days)
                </h3>
                {stats.recentActivity.every(a => a.count === 0) ? (
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>No activity in the last 7 days</p>
                ) : (
                  <div className="flex items-end justify-between gap-2 h-32">
                    {stats.recentActivity.map((activity, idx) => {
                      const maxCount = Math.max(...stats.recentActivity.map(a => a.count), 1);
                      const height = (activity.count / maxCount) * 100;
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                          <div className="flex-1 w-full flex items-end">
                            <div 
                              className="w-full rounded-t bg-gradient-to-t from-green-500 to-emerald-400 transition-all hover:opacity-80"
                              style={{ height: `${height}%`, minHeight: activity.count > 0 ? '8px' : '0' }}
                              title={`${activity.count} chats`}
                            />
                          </div>
                          <span className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{activity.date}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
