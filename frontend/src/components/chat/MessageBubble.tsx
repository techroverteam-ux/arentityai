import React from 'react';
import MessageActions from './MessageActions';
import CodeBlock from '../code/CodeBlock';
import DeveloperOutput from '../output/DeveloperOutput';
import QAOutput from '../output/QAOutput';
import ManagerOutput from '../output/ManagerOutput';
import BusinessOutput from '../output/BusinessOutput';
import { useTheme } from '@/contexts/ThemeContext';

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
  const { theme } = useTheme();
  const isUser = message.role === 'user';
  
  const renderContent = () => {
    // Show follow-up suggestions
    if (message.metadata?.followUpSuggestions) {
      return (
        <div className="space-y-2">
          <div className="text-xs text-gray-400 font-medium mb-2">💡 What would you like to do next?</div>
          <div className="flex flex-wrap gap-2">
            {message.metadata.followUpSuggestions.map((suggestion: string, idx: number) => (
              <button
                key={idx}
                onClick={() => {
                  // TODO: Send suggestion as new message
                  console.log('Selected:', suggestion);
                }}
                className="px-3 py-2 bg-[#1a1f29] hover:bg-[#2d3748] border border-[#2d3748] hover:border-blue-500 rounded-lg text-xs text-gray-300 hover:text-white transition-all"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      );
    }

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

    // Check if content should be parsed for role-based sections
    const content = message.content;
    
    // Developer role parsing
    if (content.includes('Code Comparison') || content.includes('Impact Analysis') || content.includes('Technical Root Cause')) {
      const data = {
        impactAnalysis: content,
        impactedAreas: content.match(/(?:impacted|affected).*?:/gi) ? ['API', 'Data Model', 'UI', 'Integration'] : undefined
      };
      return <DeveloperOutput data={data} />;
    }
    
    // QA role parsing
    if (content.includes('Test Case') || content.includes('<TestCase>')) {
      return <QAOutput data={{ testCasesXML: content }} />;
    }
    
    // Manager role parsing
    if (content.includes('man-hours') || content.includes('story points') || content.includes('estimation')) {
      const manHoursMatch = content.match(/(\d+)\s*man-hours/i);
      const storyPointsMatch = content.match(/(\d+)\s*story points/i);
      const data = {
        summary: content.split('\n')[0],
        manHours: manHoursMatch ? parseInt(manHoursMatch[1]) : undefined,
        storyPoints: storyPointsMatch ? parseInt(storyPointsMatch[1]) : undefined,
        riskScore: content.match(/risk.*?(low|medium|high)/i)?.[1] || undefined
      };
      return <ManagerOutput data={data} />;
    }
    
    // Business role parsing
    if (content.includes('User Story') || content.includes('Acceptance Criteria')) {
      const data = {
        userStory: content.split('Acceptance Criteria')[0],
        acceptanceCriteria: content.match(/Acceptance Criteria[:\s]*([\s\S]*)/)?.[1]?.split('\n').filter(Boolean)
      };
      return <BusinessOutput data={data} />;
    }

    // Default: Parse code blocks
    const parts = content.split(/(```[\s\S]*?```)/g);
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
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3 px-2 md:px-0`}>
      <div className={`max-w-[85%] md:max-w-[75%] rounded-lg p-2.5 md:p-3 text-xs md:text-sm ${
        isUser 
          ? 'bg-[#0969da] text-white' 
          : theme === 'dark' ? 'bg-[#1a1f29] text-gray-100 border border-[#2d3748]' : 'bg-white text-gray-900 border border-gray-200'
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
