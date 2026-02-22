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
  const [stats, setStats] = useState({
    totalChats: 0,
    totalMessages: 0,
    avgMessagesPerChat: 0,
    mostActiveDay: '',
    topTopics: [] as { topic: string; count: number }[],
    recentActivity: [] as { date: string; count: number }[]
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
      recentActivity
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
      <div className={`border-b ${theme === 'dark' ? 'border-gray-800 bg-[#1a1f2e]' : 'border-gray-200 bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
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
              <h1 className="text-2xl font-semibold">Chat Analytics Dashboard</h1>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {username} • {role}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'} shadow-sm`}>
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-blue-500/10' : 'bg-blue-50'}`}>
                <MessageSquare className="w-5 h-5 text-blue-500" />
              </div>
              <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Total Chats</span>
            </div>
            <p className="text-3xl font-bold">{stats.totalChats}</p>
          </div>

          <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'} shadow-sm`}>
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-green-500/10' : 'bg-green-50'}`}>
                <BarChart3 className="w-5 h-5 text-green-500" />
              </div>
              <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Total Messages</span>
            </div>
            <p className="text-3xl font-bold">{stats.totalMessages}</p>
          </div>

          <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'} shadow-sm`}>
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-purple-500/10' : 'bg-purple-50'}`}>
                <TrendingUp className="w-5 h-5 text-purple-500" />
              </div>
              <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Avg per Chat</span>
            </div>
            <p className="text-3xl font-bold">{stats.avgMessagesPerChat}</p>
          </div>

          <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'} shadow-sm`}>
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-orange-500/10' : 'bg-orange-50'}`}>
                <Clock className="w-5 h-5 text-orange-500" />
              </div>
              <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Most Active</span>
            </div>
            <p className="text-xl font-bold">{stats.mostActiveDay}</p>
          </div>
        </div>

        <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'} shadow-sm mb-8`}>
          <div className="flex items-center gap-3 mb-6">
            <div className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-blue-500/10' : 'bg-blue-50'}`}>
              {roleInsights.icon}
            </div>
            <h2 className="text-xl font-semibold">{roleInsights.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roleInsights.metrics.map((metric, idx) => (
              <div key={idx} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-[#0f1419]' : 'bg-gray-50'}`}>
                <p className={`text-sm mb-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{metric.label}</p>
                <p className="text-2xl font-bold text-blue-500">{metric.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'} shadow-sm mb-8`}>
          <h2 className="text-xl font-semibold mb-6">Activity (Last 7 Days)</h2>
          <div className="flex items-end gap-4 h-48">
            {stats.recentActivity.map((day, idx) => {
              const maxCount = Math.max(...stats.recentActivity.map(d => d.count), 1);
              const height = (day.count / maxCount) * 100;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex items-end justify-center h-40">
                    <div
                      className={`w-full rounded-t-lg transition-all ${
                        theme === 'dark' ? 'bg-blue-500' : 'bg-blue-600'
                      }`}
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <span className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {day.date}
                  </span>
                  <span className="text-sm font-semibold">{day.count}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-[#1a1f2e]' : 'bg-white'} shadow-sm`}>
          <h2 className="text-xl font-semibold mb-6">Top Discussion Topics</h2>
          <div className="space-y-4">
            {stats.topTopics.map((topic, idx) => {
              const maxCount = Math.max(...stats.topTopics.map(t => t.count), 1);
              const width = (topic.count / maxCount) * 100;
              return (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="capitalize font-medium">{topic.topic}</span>
                    <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {topic.count} mentions
                    </span>
                  </div>
                  <div className={`h-2 rounded-full ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200'}`}>
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
