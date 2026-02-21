import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import StreamingMessage from './StreamingMessage';
import FollowUpSuggestions from './FollowUpSuggestions';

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
  followUpSuggestions = [],
  onStopStreaming,
  onRegenerate,
  onFeedback,
  onFollowUpSelect
}: ChatMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingContent]);

  return (
    <div className="flex-1 overflow-y-auto p-3">
      {messages.map((message) => (
        <MessageBubble
          key={message.id}
          message={message}
          userRole={userRole}
          onRegenerate={() => onRegenerate?.(message.id)}
          onFeedback={onFeedback}
        />
      ))}
      {isStreaming && streamingContent && (
        <StreamingMessage
          content={streamingContent}
          onStop={onStopStreaming!}
        />
      )}
      {followUpSuggestions.length > 0 && (
        <FollowUpSuggestions
          suggestions={followUpSuggestions}
          onSelect={onFollowUpSelect!}
        />
      )}
      <div ref={messagesEndRef} />
    </div>
  );
}
