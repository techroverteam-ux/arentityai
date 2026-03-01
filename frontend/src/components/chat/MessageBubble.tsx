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
      followUpSuggestions?: string[];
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
    // Show follow-up suggestions only if they exist
    if (message.metadata?.followUpSuggestions && message.metadata.followUpSuggestions.length > 0) {
      return (
        <div className="space-y-2">
          <div className={`text-xs font-medium mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>💡 What would you like to do next?</div>
          <div className="flex flex-wrap gap-2">
            {message.metadata.followUpSuggestions.map((suggestion: string, idx: number) => (
              <button
                key={idx}
                onClick={() => {
                  console.log('Selected:', suggestion);
                }}
                className={`px-3 py-2 border rounded-lg text-xs transition-all ${
                  theme === 'dark' 
                    ? 'bg-[#1a1f29] hover:bg-[#2d3748] border-[#2d3748] hover:border-blue-500 text-gray-300 hover:text-white'
                    : 'bg-gray-50 hover:bg-gray-100 border-gray-200 hover:border-blue-500 text-gray-700 hover:text-gray-900'
                }`}
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      );
    }

    const content = message.content;
    const elements: JSX.Element[] = [];
    let currentIndex = 0;
    
    // Parse content line by line
    const lines = content.split('\n');
    let inCodeBlock = false;
    let codeContent = '';
    let codeLang = '';
    let inTable = false;
    let tableRows: string[][] = [];
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      
      // Code blocks
      if (line.startsWith('```')) {
        if (!inCodeBlock) {
          inCodeBlock = true;
          codeLang = line.substring(3).trim();
          codeContent = '';
        } else {
          inCodeBlock = false;
          elements.push(<CodeBlock key={currentIndex++} language={codeLang || 'text'} code={codeContent.trim()} />);
          codeContent = '';
        }
        continue;
      }
      
      if (inCodeBlock) {
        codeContent += line + '\n';
        continue;
      }
      
      // Tables
      if (line.includes('|') && line.split('|').length > 2) {
        const cells = line.split('|').map(c => c.trim()).filter(c => c);
        if (cells.length > 0 && !cells[0].match(/^-+$/)) {
          if (!inTable) {
            inTable = true;
            tableRows = [];
          }
          tableRows.push(cells);
        }
        continue;
      } else if (inTable) {
        // End of table
        if (tableRows.length > 0) {
          const headers = tableRows[0];
          const rows = tableRows.slice(1);
          elements.push(
            <div key={currentIndex++} className={`my-3 overflow-x-auto rounded-lg border ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
              <table className="w-full text-sm">
                <thead className={theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}>
                  <tr>
                    {headers.map((h, idx) => (
                      <th key={idx} className={`px-3 py-2 text-left font-semibold ${theme === 'dark' ? 'text-gray-200' : 'text-gray-900'}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, rIdx) => (
                    <tr key={rIdx} className={theme === 'dark' ? 'border-t border-gray-700' : 'border-t border-gray-200'}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3 py-2">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        inTable = false;
        tableRows = [];
      }
      
      // Headers
      if (line.startsWith('# ')) {
        elements.push(<h1 key={currentIndex++} className="text-2xl font-bold mt-6 mb-3">{line.substring(2).replace(/[🔍📊🧪📝]/g, '').trim()}</h1>);
        continue;
      }
      if (line.startsWith('## ')) {
        elements.push(<h2 key={currentIndex++} className="text-xl font-bold mt-5 mb-2">{line.substring(3).replace(/[🔍📊🧪📝]/g, '').trim()}</h2>);
        continue;
      }
      if (line.startsWith('### ')) {
        elements.push(<h3 key={currentIndex++} className="text-lg font-semibold mt-4 mb-2">{line.substring(4).replace(/[🎯💾🔌🎨🔒📦✅🔄⬆️⬇️]/g, '').trim()}</h3>);
        continue;
      }
      if (line.startsWith('#### ')) {
        elements.push(<h4 key={currentIndex++} className="text-base font-semibold mt-3 mb-1">{line.substring(5)}</h4>);
        continue;
      }
      
      // Horizontal rule
      if (line.trim() === '---') {
        elements.push(<hr key={currentIndex++} className={`my-4 ${theme === 'dark' ? 'border-gray-700' : 'border-gray-300'}`} />);
        continue;
      }
      
      // Lists
      if (line.trim().match(/^[-*•]\s/)) {
        elements.push(<div key={currentIndex++} className="ml-4 my-1 flex items-start gap-2"><span className="text-blue-500 mt-1">•</span><span>{line.trim().substring(2)}</span></div>);
        continue;
      }
      
      // Bold text with inline code
      if (line.includes('**') || line.includes('`')) {
        const parts: (string | JSX.Element)[] = [];
        let temp = line;
        let partIndex = 0;
        
        // Handle bold
        const boldParts = temp.split('**');
        boldParts.forEach((part, idx) => {
          if (idx % 2 === 1) {
            parts.push(<strong key={`b${partIndex++}`} className={theme === 'dark' ? 'text-blue-400 font-semibold' : 'text-blue-600 font-semibold'}>{part}</strong>);
          } else {
            // Handle inline code
            const codeParts = part.split('`');
            codeParts.forEach((cp, ci) => {
              if (ci % 2 === 1) {
                parts.push(<code key={`c${partIndex++}`} className={`px-1.5 py-0.5 rounded text-xs font-mono ${theme === 'dark' ? 'bg-gray-800 text-green-400' : 'bg-gray-100 text-green-600'}`}>{cp}</code>);
              } else if (cp) {
                parts.push(cp);
              }
            });
          }
        });
        
        if (parts.length > 0) {
          elements.push(<div key={currentIndex++} className="my-1">{parts}</div>);
          continue;
        }
      }
      
      // Empty line
      if (!line.trim()) {
        elements.push(<div key={currentIndex++} className="h-2" />);
        continue;
      }
      
      // Regular text
      elements.push(<div key={currentIndex++} className="my-1">{line}</div>);
    }
    
    return <div className="space-y-1">{elements}</div>;
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3 px-2 md:px-0`}>
      <div className={`max-w-[85%] md:max-w-[75%] rounded-lg p-2.5 md:p-3 text-xs md:text-sm ${
        isUser 
          ? theme === 'dark' ? 'bg-[#0969da] text-white' : 'bg-blue-600 text-white'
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
