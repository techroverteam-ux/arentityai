'use client';

import React, { useState, useEffect } from 'react';
import ChatSidebar from './chat/ChatSidebar';
import ChatHeader from './chat/ChatHeader';
import ChatMessages from './chat/ChatMessages';
import ChatInput from './chat/ChatInput';
import AttachmentPanel from './chat/AttachmentPanel';
import ContextPanel from './context/ContextPanel';
import SettingsPanel from './settings/SettingsPanel';
import SecuritySettings from './settings/SecuritySettings';
import ChatSearch from './search/ChatSearch';
import ApprovalModal from './chat/ApprovalModal';
import ChatNameModal from './chat/ChatNameModal';
import ClearChatModal from './chat/ClearChatModal';
import ChatDashboard from './dashboard/ChatDashboard';
import DemoMode from './demo/DemoMode';
import { DEMO_DATA } from './demo/demoData';
import { exportChat, exportChatToPDF, exportChatToWord } from './export/ExportChat';
import { useTheme } from '@/contexts/ThemeContext';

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
  const { theme } = useTheme();
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [showSecurity, setShowSecurity] = useState(false);
  const [showContext, setShowContext] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showChatNameModal, setShowChatNameModal] = useState(false);
  const [showClearModal, setShowClearModal] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [showDemoMode, setShowDemoMode] = useState(false);
  const [currentAttachments, setCurrentAttachments] = useState<any[]>([]);
  const [pendingMessage, setPendingMessage] = useState<{ content: string; mentions: string[] } | null>(null);
  const [approvalModal, setApprovalModal] = useState<{
    isOpen: boolean;
    type: 'command' | 'file';
    action: string;
    details: string;
    onApprove: () => void;
  } | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(`arentity_sessions_${user.username}`);
    if (stored) {
      const parsed = JSON.parse(stored);
      setSessions(parsed);
      if (parsed.length > 0) {
        setCurrentSessionId(parsed[0].id);
        setMessages(parsed[0].messages);
      } else {
        handleNewChat();
      }
    } else {
      handleNewChat();
    }
  }, [user.username]);

  const handleNewChat = () => {
    // Check if current chat is empty (only has welcome message)
    const currentSession = sessions.find(s => s.id === currentSessionId);
    if (currentSession && currentSession.messages.length === 1 && 
        currentSession.messages[0].content.includes('Welcome to AREntity AI')) {
      return; // Don't create new chat if current one is empty
    }

    const roleMessages: Record<string, string> = {
      Developer: "Hi there! Welcome to AREntity AI.\n\nAs a Developer, I can help you with:\n• Code comparison & impact analysis\n• Security vulnerability detection\n• SBOM dependency analysis\n• Technical root cause identification\n• API, UI, and data model impact assessment\n• Agile metrics (complexity, risk, dev hours)\n\nLet's analyze your code!",
      QA: "Hi there! Welcome to AREntity AI.\n\nAs a QA, I can help you with:\n• Generate XML test cases\n• Positive, negative & boundary scenarios\n• Regression test coverage\n• API & integration test cases\n• Deep impacted area testing\n• SBOM vulnerability testing\n\nLet's ensure quality!",
      Manager: "Hi there! Welcome to AREntity AI.\n\nAs a Manager, I can help you with:\n• Man-hours estimation\n• Story points calculation\n• Risk assessment (Low/Medium/High)\n• Module-wise impact summary\n• Resource allocation planning\n\nLet's plan your sprint!",
      Business: "Hi there! Welcome to AREntity AI.\n\nAs a Business Analyst, I can help you with:\n• Analyze domain & APIs to identify improvements\n• Create context-aware user stories\n• Define acceptance criteria\n• Assess business value & priority\n• Map functional requirements\n\nLet's define requirements!"
    };

    const welcomeMsg: Message = {
      id: Date.now().toString(),
      role: 'assistant',
      content: roleMessages[user.role] || "Hi there! Welcome to AREntity AI. I'm here to help you with your project. Let's get started!",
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

  const handleSendMessage = async (content: string, mentions: string[], attachments: any[] = [], isDemo = false) => {
    if (isStreaming) {
      setIsStreaming(false);
      setStreamingContent('');
      await new Promise(resolve => setTimeout(resolve, 300));
    }

    setCurrentAttachments(attachments);

    const displayContent = mentions.length > 0 || attachments.length > 0
      ? `${content}${mentions.length > 0 ? `\n\n📁 Mentioned: ${mentions.join(', ')}` : ''}${attachments.length > 0 ? `\n\n📎 Attached: ${attachments.map((a: any) => a.name).join(', ')}` : ''}`
      : content;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: displayContent,
      timestamp: Date.now()
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setIsStreaming(true);
    setStreamingContent('🔍 Initializing analysis...');

    if (isDemo) {
      await handleDemoFlow(content, updatedMessages);
      return;
    }

    try {
      const res = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: content,
          username: user.username,
          role: user.role,
          mentions,
          attachments,
          history: messages.slice(-6)
        })
      });

      if (!res.body) throw new Error('No response body');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let currentMessages = [...updatedMessages];

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (!line.trim()) continue;
          
          const eventMatch = line.match(/event: (\w+)/);
          const dataMatch = line.match(/data: (.+)/);
          
          if (eventMatch && dataMatch) {
            const event = eventMatch[1];
            const data = JSON.parse(dataMatch[1]);

            if (event === 'progress') {
              setStreamingContent(prev => prev + '\n' + data.message);
            } else if (event === 'complete') {
              const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: data.response,
                timestamp: Date.now(),
                metadata: data.followUpSuggestions ? { followUpSuggestions: data.followUpSuggestions } : undefined
              };
              const finalMessages = [...currentMessages, assistantMessage];
              setMessages(finalMessages);
              const updatedSessions = sessions.map(s =>
                s.id === currentSessionId ? { ...s, messages: finalMessages, title: content.substring(0, 50) } : s
              );
              setSessions(updatedSessions);
              localStorage.setItem(`arentity_sessions_${user.username}`, JSON.stringify(updatedSessions));
            } else if (event === 'error') {
              throw new Error(data.message);
            }
          }
        }
      }
    } catch (error: any) {
      console.error('Chat error:', error);
      
      let errorContent = 'Sorry, something went wrong. Please try again.';
      
      // Handle specific error types
      if (error.message?.includes('Failed to fetch') || error.message?.includes('NetworkError')) {
        errorContent = '⚠️ Unable to connect to backend. Please ensure the server is running on port 3001.';
      } else if (error.message?.includes('timeout')) {
        errorContent = '⚠️ Request timed out. The server took too long to respond. Please try again.';
      } else if (error.message?.includes('API key')) {
        errorContent = '⚠️ API configuration error. Please check your LLM provider settings.';
      } else if (error.message?.includes('rate limit')) {
        errorContent = '⚠️ Rate limit exceeded. Please wait a moment before trying again.';
      } else if (error.message) {
        errorContent = `⚠️ ${error.message}`;
      }
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: errorContent,
        timestamp: Date.now()
      };
      const finalMessages = [...updatedMessages, errorMessage];
      setMessages(finalMessages);
      
      // Save error message to session
      const updatedSessions = sessions.map(s =>
        s.id === currentSessionId ? { ...s, messages: finalMessages } : s
      );
      setSessions(updatedSessions);
      localStorage.setItem(`arentity_sessions_${user.username}`, JSON.stringify(updatedSessions));
    } finally {
      setIsStreaming(false);
      setStreamingContent('');
    }
  };

  const handleDemoFlow = async (content: string, updatedMessages: Message[]) => {
    const demoData = DEMO_DATA[user.role as keyof typeof DEMO_DATA];
    if (!demoData) return;

    let currentMessages = [...updatedMessages];

    // Show each progress step as a separate message
    for (const step of demoData.progressSteps) {
      await new Promise(resolve => setTimeout(resolve, step.delay));
      
      const progressMessage: Message = {
        id: `progress-${Date.now()}-${Math.random()}`,
        role: 'assistant',
        content: step.message,
        timestamp: Date.now()
      };
      
      currentMessages = [...currentMessages, progressMessage];
      setMessages(currentMessages);
    }

    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Final response
    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: demoData.response,
      timestamp: Date.now()
    };
    
    const finalMessages = [...currentMessages, assistantMessage];
    setMessages(finalMessages);
    
    const updatedSessions = sessions.map(s =>
      s.id === currentSessionId ? { ...s, messages: finalMessages, title: content.substring(0, 50) } : s
    );
    setSessions(updatedSessions);
    localStorage.setItem(`arentity_sessions_${user.username}`, JSON.stringify(updatedSessions));
    
    setIsStreaming(false);
    setStreamingContent('');
  };

  const handleStartDemo = (role: string) => {
    setShowDemoMode(false);
    const demoData = DEMO_DATA[role as keyof typeof DEMO_DATA];
    if (demoData) {
      handleSendMessage(demoData.userMessage, [], [], true);
    }
  };

  const handleRegenerateMessage = async (messageId: string) => {
    const messageIndex = messages.findIndex(m => m.id === messageId);
    if (messageIndex === -1 || messageIndex === 0) return;
    
    const userMessage = messages[messageIndex - 1];
    if (userMessage.role !== 'user') return;
    
    const messagesUpToUser = messages.slice(0, messageIndex);
    setMessages(messagesUpToUser);
    
    const content = userMessage.content.split('\n\n📁')[0];
    const mentions = userMessage.content.includes('📁 Mentioned:') 
      ? userMessage.content.split('📁 Mentioned: ')[1].split('\n')[0].split(', ')
      : [];
    const attachments = userMessage.content.includes('📎 Attached:')
      ? userMessage.content.split('📎 Attached: ')[1].split('\n')[0].split(', ').map(name => ({ type: 'file', name, path: name }))
      : [];
    
    await handleSendMessage(content, mentions, attachments);
  };

  const handleDeleteSession = (sessionId: string) => {
    const updatedSessions = sessions.filter(s => s.id !== sessionId);
    setSessions(updatedSessions);
    
    if (sessionId === currentSessionId) {
      if (updatedSessions.length > 0) {
        setCurrentSessionId(updatedSessions[0].id);
        setMessages(updatedSessions[0].messages);
      } else {
        // Create new chat with role-specific welcome when all chats deleted
        const roleMessages: Record<string, string> = {
          Developer: "Hi there! Welcome to AREntity AI.\n\nAs a Developer, I can help you with:\n• Code comparison & impact analysis\n• Security vulnerability detection\n• SBOM dependency analysis\n• Technical root cause identification\n• API, UI, and data model impact assessment\n• Agile metrics (complexity, risk, dev hours)\n\nLet's analyze your code!",
          QA: "Hi there! Welcome to AREntity AI.\n\nAs a QA, I can help you with:\n• Generate XML test cases\n• Positive, negative & boundary scenarios\n• Regression test coverage\n• API & integration test cases\n• Deep impacted area testing\n• SBOM vulnerability testing\n\nLet's ensure quality!",
          Manager: "Hi there! Welcome to AREntity AI.\n\nAs a Manager, I can help you with:\n• Man-hours estimation\n• Story points calculation\n• Risk assessment (Low/Medium/High)\n• Module-wise impact summary\n• Resource allocation planning\n\nLet's plan your sprint!",
          Business: "Hi there! Welcome to AREntity AI.\n\nAs a Business Analyst, I can help you with:\n• Analyze domain & APIs to identify improvements\n• Create context-aware user stories\n• Define acceptance criteria\n• Assess business value & priority\n• Map functional requirements\n\nLet's define requirements!"
        };

        const welcomeMsg: Message = {
          id: Date.now().toString(),
          role: 'assistant',
          content: roleMessages[user.role] || "Hi there! Welcome to AREntity AI. I'm here to help you with your project. Let's get started!",
          timestamp: Date.now()
        };
        
        const newSession: ChatSession = {
          id: (Date.now() + 1).toString(),
          title: 'New Chat',
          timestamp: Date.now(),
          messages: [welcomeMsg]
        };
        
        setSessions([newSession]);
        setCurrentSessionId(newSession.id);
        setMessages([welcomeMsg]);
        localStorage.setItem(`arentity_sessions_${user.username}`, JSON.stringify([newSession]));
        return;
      }
    }
    
    localStorage.setItem(`arentity_sessions_${user.username}`, JSON.stringify(updatedSessions));
  };

  const handleClearChat = () => {
    setShowClearModal(true);
  };

  const confirmClearChat = () => {
    const welcomeMsg: Message = {
      id: Date.now().toString(),
      role: 'assistant',
      content: "Hi there! Welcome to AREntity AI. I'm here to help you with your project. Let's get started!",
      timestamp: Date.now()
    };
    setMessages([welcomeMsg]);
    setCurrentAttachments([]);
    const updatedSessions = sessions.map(s =>
      s.id === currentSessionId ? { ...s, messages: [welcomeMsg] } : s
    );
    setSessions(updatedSessions);
    localStorage.setItem(`arentity_sessions_${user.username}`, JSON.stringify(updatedSessions));
    setShowClearModal(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('arentity_user');
    localStorage.removeItem(`arentity_sessions_${user.username}`);
    window.location.href = '/?login=true';
  };

  const handleExportTraining = () => {
    const trainingData = messages
      .filter(m => m.role === 'user' || m.role === 'assistant')
      .map(m => ({
        role: m.role,
        content: m.content,
        timestamp: new Date(m.timestamp).toISOString()
      }));

    const jsonData = {
      session_id: currentSessionId,
      user_role: user.role,
      username: user.username,
      title: currentSession?.title || 'Untitled',
      created_at: new Date().toISOString(),
      messages: trainingData,
      metadata: {
        total_messages: trainingData.length,
        user_messages: trainingData.filter(m => m.role === 'user').length,
        assistant_messages: trainingData.filter(m => m.role === 'assistant').length
      }
    };

    const blob = new Blob([JSON.stringify(jsonData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `training-data-${currentSessionId}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);

    alert('🎓 Training data exported!\n\nThis conversation has been saved in JSON format for future LLM training.\n\nFeature: Coming Soon - Agentic AI Training');
  };

  const currentSession = sessions.find(s => s.id === currentSessionId);

  if (showDashboard) {
    return <ChatDashboard username={user.username} role={user.role} onBack={() => setShowDashboard(false)} />;
  }

  return (
    <div className={`flex h-screen ${theme === 'dark' ? 'bg-[#0f1419]' : 'bg-gray-50'}`}>
      <ChatSidebar
        sessions={sessions}
        currentSessionId={currentSessionId}
        username={user.username}
        userRole={user.role}
        onSessionSelect={handleSessionSelect}
        onNewChat={handleNewChat}
        onLogout={handleLogout}
        onDeleteSession={handleDeleteSession}
        onStartDemo={() => setShowDemoMode(true)}
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <ChatHeader
          title={currentSession?.title || 'New Chat'}
          onOpenSettings={() => setShowSettings(true)}
          onOpenSecurity={() => setShowSecurity(true)}
          onOpenContext={() => setShowContext(true)}
          onOpenSearch={() => setShowSearch(true)}
          onExport={(format) => {
            const title = currentSession?.title || 'chat';
            if (format === 'pdf') exportChatToPDF(messages, title);
            else if (format === 'docx') exportChatToWord(messages, title);
            else exportChat(messages, title);
          }}
          onClearChat={handleClearChat}
          onOpenDashboard={() => setShowDashboard(true)}
          onExportTraining={handleExportTraining}
        />
        
        <div className="flex flex-1 min-h-0">
          <div className="flex-1 flex flex-col">
            <ChatMessages
              messages={messages}
              userRole={user.role}
              streamingContent={streamingContent}
              isStreaming={isStreaming}
              onStopStreaming={() => {
                setIsStreaming(false);
                setStreamingContent('');
              }}
              onRegenerate={handleRegenerateMessage}
              onFollowUpSelect={(suggestion) => handleSendMessage(suggestion, [], [])}
            />
            
            <ChatInput
              onSend={handleSendMessage}
              disabled={isStreaming}
            />
          </div>
          
          <AttachmentPanel
            attachments={currentAttachments}
            onRemove={(idx) => setCurrentAttachments(currentAttachments.filter((_, i) => i !== idx))}
          />
        </div>
      </div>

      <ContextPanel
        isOpen={showContext}
        onClose={() => setShowContext(false)}
        username={user.username}
        onTemplateSelect={(template) => {
          const languagePrompt = template.targetLanguage ? ` in ${template.targetLanguage}` : '';
          handleSendMessage(`Generate code using this template${languagePrompt}: ${template.name}\n\nTemplate: ${template.code}`, [], []);
          setShowContext(false);
        }}
        onOpenAnalytics={() => {
          setShowContext(false);
          setShowDashboard(true);
        }}
      />

      <SettingsPanel
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />

      <SecuritySettings
        isOpen={showSecurity}
        onClose={() => setShowSecurity(false)}
      />

      <ChatSearch
        isOpen={showSearch}
        onClose={() => setShowSearch(false)}
        messages={messages}
      />
      <ChatNameModal
        isOpen={showChatNameModal}
        onSubmit={(name) => {
          setShowChatNameModal(false);
          const updatedSessions = sessions.map(s =>
            s.id === currentSessionId ? { ...s, title: name } : s
          );
          setSessions(updatedSessions);
          localStorage.setItem(`arentity_sessions_${user.username}`, JSON.stringify(updatedSessions));
          if (pendingMessage) {
            handleSendMessage(pendingMessage.content, pendingMessage.mentions);
            setPendingMessage(null);
          }
        }}
        onCancel={() => {
          setShowChatNameModal(false);
          setPendingMessage(null);
        }}
      />

      <ApprovalModal
        isOpen={approvalModal?.isOpen || false}
        type={approvalModal?.type || 'command'}
        action={approvalModal?.action || ''}
        details={approvalModal?.details || ''}
        onApprove={() => {
          approvalModal?.onApprove();
          setApprovalModal(null);
        }}
        onReject={() => setApprovalModal(null)}
      />

      <ClearChatModal
        isOpen={showClearModal}
        onConfirm={confirmClearChat}
        onCancel={() => setShowClearModal(false)}
      />

      {showDemoMode && (
        <DemoMode
          onClose={() => setShowDemoMode(false)}
          onStartDemo={handleStartDemo}
        />
      )}
    </div>
  );
}
