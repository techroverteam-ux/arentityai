import React from 'react';
import MessageActions from './MessageActions';
import CodeBlock from '../code/CodeBlock';
import DeveloperOutput from '../output/DeveloperOutput';
import QAOutput from '../output/QAOutput';
import ManagerOutput from '../output/ManagerOutput';
import BusinessOutput from '../output/BusinessOutput';

interface MessageBubbleProps {
  message: {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: number;
    metadata?: {
      type?: 'developer' | 'qa' | 'manager' | 'business';
      data?: any;
    };
  };
  userRole: string;
  onRegenerate?: () => void;
  onFeedback?: (messageId: string, feedback: 'up' | 'down') => void;
}

export default function MessageBubble({ message, userRole, onRegenerate, onFeedback }: MessageBubbleProps) {
  const isUser = message.role === 'user';
  
  const renderContent = () => {
    if (message.metadata?.type && message.metadata?.data) {
      switch (message.metadata.type) {
        case 'developer':
          return <DeveloperOutput data={message.metadata.data} />;
        case 'qa':
          return <QAOutput data={message.metadata.data} />;
        case 'manager':
          return <ManagerOutput data={message.metadata.data} />;
        case 'business':
          return <BusinessOutput data={message.metadata.data} />;
      }
    }

    const parts = message.content.split(/(```[\s\S]*?```)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('```')) {
        const match = part.match(/```(\w+)?\n([\s\S]*?)```/);
        if (match) {
          return <CodeBlock key={idx} language={match[1] || 'text'} code={match[2]} />;
        }
      }
      return <span key={idx} className="whitespace-pre-wrap">{part}</span>;
    });
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}>
      <div className={`max-w-[75%] rounded-lg p-3 text-sm ${
        isUser ? 'bg-[#0969da] text-white' : 'bg-[#1a1f29] text-gray-100 border border-[#2d3748]'
      }`}>
        {renderContent()}
        {!isUser && (
          <MessageActions
            messageId={message.id}
            content={message.content}
            onRegenerate={onRegenerate}
            onFeedback={onFeedback}
          />
        )}
      </div>
    </div>
  );
}
