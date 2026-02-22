import React, { useState } from 'react';
import { Plus, LogOut, Trash2, Play } from 'lucide-react';
import DeleteConfirmModal from './DeleteConfirmModal';
import { useTheme } from '@/contexts/ThemeContext';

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
  onDeleteSession: (sessionId: string) => void;
  onStartDemo?: () => void;
}

export default function ChatSidebar({
  sessions,
  currentSessionId,
  username,
  userRole,
  onSessionSelect,
  onNewChat,
  onLogout,
  onDeleteSession,
  onStartDemo
}: ChatSidebarProps) {
  const { theme } = useTheme();
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; sessionId: string; title: string }>({ 
    isOpen: false, 
    sessionId: '', 
    title: '' 
  });
  return (
    <div className={`w-64 md:w-64 hidden md:flex border-r flex-col h-screen ${
      theme === 'dark' ? 'bg-[#1a1f29] border-[#2d3748]' : 'bg-gray-50 border-gray-200'
    }`}>
      <div className={`p-3 border-b ${
        theme === 'dark' ? 'border-[#2d3748]' : 'border-gray-200'
      }`}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">AR</span>
          </div>
          <div>
            <h2 className={`text-sm font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent`}>
              AREntity AI
            </h2>
            <div className={`text-[10px] ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {username} • <span className="text-blue-500">{userRole}</span>
            </div>
          </div>
        </div>
      </div>

      <button onClick={onNewChat} className="mx-3 mt-3 px-3 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg text-sm flex items-center justify-center gap-2 font-medium shadow-lg">
        <Plus size={16} /> New Chat
      </button>

      {onStartDemo && (
        <button onClick={onStartDemo} className={`mx-3 mt-2 px-3 py-2 rounded-lg text-sm flex items-center justify-center gap-2 font-medium ${
          theme === 'dark' ? 'bg-green-500/10 hover:bg-green-500/20 text-green-400' : 'bg-green-50 hover:bg-green-100 text-green-600'
        }`}>
          <Play size={16} /> Demo Mode
        </button>
      )}

      <div className="flex-1 overflow-y-auto px-2 mt-2">
        {sessions.map((session) => (
          <div
            key={session.id}
            className={`group relative mb-1 rounded-lg transition-all ${
              session.id === currentSessionId 
                ? theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
                : theme === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
            }`}
          >
            <button
              onClick={() => onSessionSelect(session.id)}
              className="w-full text-left p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className={`truncate text-sm font-medium ${
                    session.id === currentSessionId 
                      ? theme === 'dark' ? 'text-white' : 'text-gray-900'
                      : theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}>{session.title}</div>
                  <div className={`text-xs mt-1 ${
                    theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                  }`}>
                    {new Date(session.timestamp).toLocaleString('en-US', { 
                      month: 'short', 
                      day: 'numeric', 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setDeleteModal({ isOpen: true, sessionId: session.id, title: session.title });
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/20 rounded transition-all"
                >
                  <Trash2 size={16} className="text-red-400 hover:text-red-300" />
                </button>
              </div>
            </button>
          </div>
        ))}
      </div>

      <button onClick={onLogout} className={`m-3 px-3 py-2 rounded text-sm flex items-center justify-center gap-2 ${
        theme === 'dark' ? 'bg-[#2d3748] hover:bg-[#3d4758] text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
      }`}>
        <LogOut size={16} /> Logout
      </button>

      <DeleteConfirmModal
        isOpen={deleteModal.isOpen}
        title={deleteModal.title}
        onConfirm={() => {
          onDeleteSession(deleteModal.sessionId);
          setDeleteModal({ isOpen: false, sessionId: '', title: '' });
        }}
        onCancel={() => setDeleteModal({ isOpen: false, sessionId: '', title: '' })}
      />
    </div>
  );
}
