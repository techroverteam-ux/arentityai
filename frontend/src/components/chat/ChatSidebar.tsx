import React from 'react';
import { Plus, LogOut } from 'lucide-react';

interface ChatSession {
  id: string;
  title: string;
  timestamp: number;
}

interface ChatSidebarProps {
  sessions: ChatSession[];
  currentSessionId: string;
  username: string;
  userRole: string;
  onSessionSelect: (sessionId: string) => void;
  onNewChat: () => void;
  onLogout: () => void;
}

export default function ChatSidebar({
  sessions,
  currentSessionId,
  username,
  userRole,
  onSessionSelect,
  onNewChat,
  onLogout
}: ChatSidebarProps) {
  return (
    <div className="w-64 bg-[#1a1f29] border-r border-[#2d3748] flex flex-col h-screen">
      <div className="p-3 border-b border-[#2d3748]">
        <h2 className="text-sm font-semibold text-white">ArEntity AI</h2>
        <div className="text-xs text-gray-400 mt-1">
          <div className="truncate">{username}</div>
          <div className="text-[10px] text-blue-400">{userRole}</div>
        </div>
      </div>

      <button onClick={onNewChat} className="mx-3 mt-3 px-3 py-2 bg-[#0969da] hover:bg-[#0860ca] text-white rounded text-sm flex items-center justify-center gap-2">
        <Plus size={16} /> New Chat
      </button>

      <div className="flex-1 overflow-y-auto px-2 mt-2">
        {sessions.map((session) => (
          <button
            key={session.id}
            onClick={() => onSessionSelect(session.id)}
            className={`w-full text-left p-2 mb-1 rounded text-sm ${
              session.id === currentSessionId
                ? 'bg-[#2d3748] text-white'
                : 'text-gray-400 hover:bg-[#2d3748] hover:text-white'
            }`}
          >
            <div className="truncate text-xs">{session.title}</div>
            <div className="text-[10px] text-gray-500 mt-0.5">
              {new Date(session.timestamp).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-')}
            </div>
          </button>
        ))}
      </div>

      <button onClick={onLogout} className="m-3 px-3 py-2 bg-[#2d3748] hover:bg-[#3d4758] text-white rounded text-sm flex items-center justify-center gap-2">
        <LogOut size={16} /> Logout
      </button>
    </div>
  );
}
