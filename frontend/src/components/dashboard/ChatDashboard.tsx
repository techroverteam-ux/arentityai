'use client';

import React, { useState, useEffect } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { BarChart3, MessageSquare, Clock, TrendingUp, FileText, Shield, Bug, Users, ArrowLeft } from 'lucide-react';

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
  const [timeRange, setTimeRange] = useState('7d');
  const [stats, setStats] = useState({
    totalChats: 0,
    totalMessages: 0,
    avgMessagesPerChat: 0,
    mostActiveDay: '',
    topTopics: [] as { topic: string; count: number }[],
    recentActivity: [] as { date: string; count: number }[],
    totalTokens: 0,
    avgResponseTime: 0
  });

  useEffect(() => {
    const stored = localStorage.getItem(`arentity_sessions_${username}`);
    if (stored) {
      const parsed: ChatSession[] = JSON.parse(stored);
      setSessions(parsed);
      calculateStats(parsed);
    }
  }, [username]);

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
      mostActiveDay: recentActivity.reduce((max, curr) => curr.count > max.count ? curr : max, recentActivity[0])?.date || 'N/A',
      topTopics,
      recentActivity,
      totalTokens: totalMessages * 150,
      avgResponseTime: 2.3
    });
  };

  const getRoleInsights = () => {
    const analyzeContent = (keyword: string) => {
      return sessions.reduce((count, s) => {
        return count + s.messages.filter(m => 
          m.role === 'assistant' && m.content.toLowerCase().includes(keyword)
        ).length;
      }, 0);
    };

    switch (role) {
      case 'Developer':
        return {
          icon: <FileText className="w-5 h-5" />,
          title: 'Code Analysis Sessions',
          metrics: [
            { label: 'Security Scans', value: analyzeContent('security') + analyzeContent('vulnerability') },
            { label: 'SBOM Analysis', value: analyzeContent('sbom') + analyzeContent('dependencies') },
            { label: 'Impact Analysis', value: analyzeContent('impact') + analyzeContent('affected') }
          ]
        };
      case 'QA':
        return {
          icon: <Bug className="w-5 h-5" />,
          title: 'Test Case Generation',
          metrics: [
            { label: 'Test Cases Created', value: analyzeContent('test') + analyzeContent('<testcase') },
            { label: 'Bug Analysis', value: analyzeContent('bug') + analyzeContent('defect') },
            { label: 'Quality Checks', value: analyzeContent('quality') + analyzeContent('coverage') }
          ]
        };
      case 'Manager':
        return {
          icon: <TrendingUp className="w-5 h-5" />,
          title: 'Project Planning',
          metrics: [
            { label: 'Estimations', value: analyzeContent('estimate') + analyzeContent('man-hours') },
            { label: 'Risk Analysis', value: analyzeContent('risk') + analyzeContent('complexity') },
            { label: 'Sprint Planning', value: analyzeContent('sprint') + analyzeContent('story points') }
          ]
        };
      case 'Business':
        return {
          icon: <Users className="w-5 h-5" />,
          title: 'User Story Analysis',
          metrics: [
            { label: 'Stories Analyzed', value: analyzeContent('user story') + analyzeContent('requirement') },
            { label: 'Requirements', value: analyzeContent('acceptance') + analyzeContent('criteria') },
            { label: 'Business Value', value: analyzeContent('business') + analyzeContent('functional') }
          ]
        };
      default:
        return {
          icon: <MessageSquare className="w-5 h-5" />,
          title: 'General Analysis',
          metrics: []
        };
    }
  };

  const roleInsights = getRoleInsights();

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-[#0f1419] text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className={`border-b ${theme === 'dark' ? 'border-gray-800 bg-[#1a1f2e]' : 'border-gray-200 bg-white'} shadow-sm`}>
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className={`p-2 rounded-lg transition-colors ${
                  theme === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
                }`}
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Chat Analytics Dashboard</h1>
                <p className={`text-sm mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {username} • <span className="text-blue-500 font-semibold">{role}</span>
                </p>
              </div>
            </div>
            <div className={`px-4 py-2 rounded-full ${theme === 'dark' ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
              <span className="text-sm font-semibold">Last 7 Days</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className={`p-5 rounded-xl ${theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'} border ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Total Conversations</p>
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
                <p className={`text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Avg Response Time</p>
                <p className="text-2xl font-bold mt-1">{stats.avgResponseTime}s</p>
              </div>
              <Clock className="w-8 h-8 text-purple-500 opacity-50" />
            </div>
          </div>

          <div className={`p-5 rounded-xl ${theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'} border ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-xs font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Tokens Used</p>
                <p className="text-2xl font-bold mt-1">{(stats.totalTokens / 1000).toFixed(1)}K</p>
                <p className="text-xs text-blue-500 mt-1">Last 7 days</p>
              </div>
              <TrendingUp className="w-8 h-8 text-orange-500 opacity-50" />
            </div>
          </div>
        </div>

        {/* Main Chart */}
        <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'} border ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'} mb-6`}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Activity Overview</h3>
            <div className="flex gap-2">
              {['7d', '30d', '90d'].map(range => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1 text-xs rounded-lg transition-colors ${
                    timeRange === range
                      ? 'bg-blue-500 text-white'
                      : theme === 'dark' ? 'bg-gray-800 text-gray-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {range === '7d' ? '7 days' : range === '30d' ? '30 days' : '90 days'}
                </button>
              ))}
            </div>
          </div>
          <div className="h-64 flex items-end gap-2">
            {stats.recentActivity.map((day, idx) => {
              const maxCount = Math.max(...stats.recentActivity.map(d => d.count), 1);
              const height = (day.count / maxCount) * 100;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="relative">
                    <div className={`absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity ${
                      theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-gray-900 text-white'
                    }`}>
                      {day.count} {day.count === 1 ? 'chat' : 'chats'}
                    </div>
                  </div>
                  <div className="w-full h-56 flex flex-col justify-end items-center">
                    <span className={`text-xs font-semibold mb-1 ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>{day.count}</span>
                    <div
                      className={`w-full rounded-t transition-all cursor-pointer ${
                        theme === 'dark' ? 'bg-blue-500 hover:bg-blue-400' : 'bg-blue-600 hover:bg-blue-500'
                      }`}
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <span className={`text-xs font-medium ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}>{day.date}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Role Insights */}
          <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'} border ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
            <h3 className="text-lg font-semibold mb-4">{roleInsights.title}</h3>
            <div className="space-y-4">
              {roleInsights.metrics.map((metric, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{metric.label}</span>
                    <span className="text-lg font-bold text-blue-500">{metric.value}</span>
                  </div>
                  <div className={`h-2 rounded-full ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200'}`}>
                    <div
                      className="h-full bg-blue-500 rounded-full transition-all"
                      style={{ width: `${Math.min((metric.value / 20) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Topics */}
          <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'} border ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
            <h3 className="text-lg font-semibold mb-4">Top Topics</h3>
            <div className="space-y-3">
              {stats.topTopics.map((topic, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold ${
                    theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'
                  }`}>{idx + 1}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium capitalize">{topic.topic}</span>
                      <span className="text-xs text-gray-500">{topic.count}</span>
                    </div>
                    <div className={`h-1.5 rounded-full ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200'}`}>
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                        style={{ width: `${(topic.count / Math.max(...stats.topTopics.map(t => t.count))) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
