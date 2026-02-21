import React, { useState } from 'react';
import { Plus, LogOut, Trash2 } from 'lucide-react';
import DeleteConfirmModal from './DeleteConfirmModal';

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
}

export default function ChatSidebar({
  sessions,
  currentSessionId,
  username,
  userRole,
  onSessionSelect,
  onNewChat,
  onLogout,
  onDeleteSession
}: ChatSidebarProps) {
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; sessionId: string; title: string }>({ 
    isOpen: false, 
    sessionId: '', 
    title: '' 
  });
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
          <div
            key={session.id}
            className={`group relative mb-1 rounded ${
              session.id === currentSessionId ? 'bg-[#2d3748]' : 'hover:bg-[#2d3748]'
            }`}
          >
            <button
              onClick={() => onSessionSelect(session.id)}
              className="w-full text-left p-2 text-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className={`truncate text-xs ${
                    session.id === currentSessionId ? 'text-white' : 'text-gray-400'
                  }`}>{session.title}</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">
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
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-600/20 rounded"
                >
                  <Trash2 size={12} className="text-red-400" />
                </button>
              </div>
            </button>
          </div>
        ))}
      </div>

      <button onClick={onLogout} className="m-3 px-3 py-2 bg-[#2d3748] hover:bg-[#3d4758] text-white rounded text-sm flex items-center justify-center gap-2">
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
