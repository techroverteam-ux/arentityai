import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import StreamingMessage from './StreamingMessage';
import FollowUpSuggestions from './FollowUpSuggestions';
import { useTheme } from '@/contexts/ThemeContext';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  metadata?: any;
}

interface ChatMessagesProps {
  messages: Message[];
  userRole: string;
  streamingContent?: string;
  isStreaming?: boolean;
  followUpSuggestions?: string[];
  onStopStreaming?: () => void;
  onRegenerate?: (messageId: string) => void;
  onFeedback?: (messageId: string, feedback: 'up' | 'down') => void;
  onFollowUpSelect?: (suggestion: string) => void;
}

export default function ChatMessages({
  messages,
  userRole,
  streamingContent,
  isStreaming,
  onStopStreaming,
  onRegenerate,
  onFeedback,
  onFollowUpSelect
}: ChatMessagesProps) {
  const { theme } = useTheme();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingContent]);

  const lastMessage = messages[messages.length - 1];
  const followUpSuggestions = lastMessage?.metadata?.followUpSuggestions || [];

  return (
    <div className="flex-1 overflow-y-auto p-3">
      {messages.length === 1 && messages[0].role === 'assistant' && messages[0].content.includes('Welcome to AREntity AI') ? (
        <div className="flex items-center justify-center h-full">
          <div className="max-w-3xl px-6">
            <div className="text-center mb-6">
              <h2 className={`text-3xl font-bold mb-2 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>Welcome to AREntity AI</h2>
              <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded"></div>
            </div>
            <div className={`rounded-xl p-6 border shadow-xl ${
              theme === 'dark' 
                ? 'bg-gradient-to-br from-[#1a1f29] to-[#0f1419] border-[#2d3748]'
                : 'bg-gradient-to-br from-white to-gray-50 border-gray-200'
            }`}>
              <div className={`leading-relaxed space-y-3 ${
                theme === 'dark' ? 'text-gray-200' : 'text-gray-700'
              }`}>
                {messages[0].content.split('\n').slice(2).map((line, idx) => {
                  if (line.startsWith('As a')) {
                    return <div key={idx} className="text-blue-500 font-semibold text-base mb-2">{line}</div>;
                  }
                  if (line.startsWith('•')) {
                    return <div key={idx} className="flex items-start gap-3 ml-2"><span className="text-blue-500 text-lg">•</span><span className="text-sm">{line.substring(2)}</span></div>;
                  }
                  if (line.includes('Let\'s')) {
                    return <div key={idx} className="text-green-500 font-medium text-base mt-4 text-center">{line}</div>;
                  }
                  return line ? <div key={idx} className="text-sm">{line}</div> : null;
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          {messages.map((message, index) => (
            <div key={message.id}>
              <MessageBubble
                message={message}
                userRole={userRole}
                onRegenerate={() => onRegenerate?.(message.id)}
                onFeedback={onFeedback}
              />
              {index === messages.length - 1 && message.role === 'assistant' && message.metadata?.followUpSuggestions && !isStreaming && (
                <FollowUpSuggestions
                  suggestions={message.metadata.followUpSuggestions}
                  onSelect={onFollowUpSelect!}
                />
              )}
            </div>
          ))}
          {isStreaming && streamingContent && (
            <StreamingMessage
              content={streamingContent}
              onStop={onStopStreaming!}
            />
          )}
        </>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
}
