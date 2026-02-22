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
    const keywords = ['security', 'sbom', 'test', 'analysis', 'impact', 'vulnerability', 'code', 'bug', 'risk', 'estimation'];
    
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
            <button
              onClick={() => setShowChatList(!showChatList)}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${theme === 'dark' ? 'bg-blue-500/10 text-blue-400 hover:bg-blue-500/20' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}
            >
              {showChatList ? 'Show Analytics' : 'Manage Chats'}
            </button>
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
        )}
      </div>
    </div>
  );
}
