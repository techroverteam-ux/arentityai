'use client';

import React, { useState, useEffect } from 'react';
import ChatSidebar from './chat/ChatSidebar';
import ChatHeader from './chat/ChatHeader';
import ChatMessages from './chat/ChatMessages';
import ChatInput from './chat/ChatInput';
import ContextPanel from './context/ContextPanel';
import SettingsPanel from './settings/SettingsPanel';
import ChatSearch from './search/ChatSearch';
import { exportChat } from './export/ExportChat';

interface ChatInterfaceProps {
  user: { username: string; role: string };
}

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
  metadata?: any;
}

export default function ChatInterface({ user }: ChatInterfaceProps) {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [showContext, setShowContext] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(`arentity_sessions_${user.username}`);
    if (stored) {
      const parsed = JSON.parse(stored);
      setSessions(parsed);
      if (parsed.length > 0) {
        setCurrentSessionId(parsed[0].id);
        setMessages(parsed[0].messages);
      }
    } else {
      handleNewChat();
    }
  }, [user.username]);

  const handleNewChat = () => {
    const welcomeMsg: Message = {
      id: Date.now().toString(),
      role: 'assistant',
      content: "Hi there! Welcome to AREntity AI. I'm here to help you with your project. Let's get started!",
      timestamp: Date.now()
    };
    
    const newSession: ChatSession = {
      id: (Date.now() + 1).toString(),
      title: 'New Chat',
      timestamp: Date.now(),
      messages: [welcomeMsg]
    };
    const updated = [newSession, ...sessions];
    setSessions(updated);
    setCurrentSessionId(newSession.id);
    setMessages([welcomeMsg]);
    localStorage.setItem(`arentity_sessions_${user.username}`, JSON.stringify(updated));
  };

  const handleSessionSelect = (sessionId: string) => {
    const session = sessions.find(s => s.id === sessionId);
    if (session) {
      setCurrentSessionId(sessionId);
      setMessages(session.messages);
    }
  };

  const handleSendMessage = async (content: string, mentions: string[]) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: Date.now()
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setIsStreaming(true);
    setStreamingContent('Thinking...');

    try {
      const res = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: content,
          username: user.username,
          role: user.role,
          mentions
        })
      });

      const data = await res.json();
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response,
        timestamp: Date.now(),
        metadata: data.metadata
      };

      const finalMessages = [...updatedMessages, assistantMessage];
      setMessages(finalMessages);
      
      const updatedSessions = sessions.map(s =>
        s.id === currentSessionId ? { ...s, messages: finalMessages, title: content.substring(0, 50) } : s
      );
      setSessions(updatedSessions);
      localStorage.setItem(`arentity_sessions_${user.username}`, JSON.stringify(updatedSessions));
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Error: Unable to connect to backend. Please ensure the server is running.',
        timestamp: Date.now()
      };
      const finalMessages = [...updatedMessages, errorMessage];
      setMessages(finalMessages);
    } finally {
      setIsStreaming(false);
      setStreamingContent('');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('arentity_user');
    window.location.reload();
  };

  const currentSession = sessions.find(s => s.id === currentSessionId);

  return (
    <div className="flex h-screen bg-[#0f1419]">
      <ChatSidebar
        sessions={sessions}
        currentSessionId={currentSessionId}
        username={user.username}
        userRole={user.role}
        onSessionSelect={handleSessionSelect}
        onNewChat={handleNewChat}
        onLogout={handleLogout}
      />
      
      <div className="flex-1 flex flex-col">
        <ChatHeader
          title={currentSession?.title || 'New Chat'}
          onOpenSettings={() => setShowSettings(true)}
          onOpenContext={() => setShowContext(true)}
          onOpenSearch={() => setShowSearch(true)}
          onExport={() => exportChat(messages, currentSession?.title || 'chat')}
        />
        
        <ChatMessages
          messages={messages}
          userRole={user.role}
          streamingContent={streamingContent}
          isStreaming={isStreaming}
          onStopStreaming={() => setIsStreaming(false)}
        />
        
        <ChatInput
          onSend={handleSendMessage}
          disabled={isStreaming}
        />
      </div>

      <ContextPanel
        isOpen={showContext}
        onClose={() => setShowContext(false)}
        username={user.username}
      />

      <SettingsPanel
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />

      <ChatSearch
        isOpen={showSearch}
        onClose={() => setShowSearch(false)}
        messages={messages}
      />
    </div>
  );
}
