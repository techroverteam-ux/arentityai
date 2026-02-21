'use client';

import { useState, useRef, useEffect } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatInterface() {
  const { theme, toggleTheme } = useTheme();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      });

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }

      const assistantMessage: Message = { role: 'assistant', content: data.response };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error: any) {
      const errorMessage: Message = { 
        role: 'assistant', 
        content: `Error: ${error.message}\n\nPlease check:\n1. Backend is running (http://localhost:3001)\n2. OPENROUTER_API_KEY is set in .env file\n3. Run: cp .env.example .env and add your API key` 
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className={theme === 'dark' ? 'flex flex-col h-screen bg-[#0f1419]' : 'flex flex-col h-screen bg-gray-50'}>
      <header className={theme === 'dark' ? 'bg-[#1a1f29] border-b border-[#2d3748] p-4' : 'bg-white border-b border-gray-200 p-4'}>
        <div className="flex justify-between items-center">
          <div>
            <h1 className={theme === 'dark' ? 'text-xl font-semibold text-white' : 'text-xl font-semibold text-gray-900'}>AREntity AI</h1>
            <p className={theme === 'dark' ? 'text-sm text-gray-400' : 'text-sm text-gray-600'}>AI Code Assistant</p>
          </div>
          <button onClick={toggleTheme} className={theme === 'dark' ? 'p-2 rounded-lg hover:bg-[#2d3748] text-gray-400' : 'p-2 rounded-lg hover:bg-gray-100 text-gray-600'}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className={theme === 'dark' ? 'text-center text-gray-500 mt-20' : 'text-center text-gray-600 mt-20'}>
            <h2 className="text-2xl font-bold mb-2">Welcome to AREntity AI</h2>
            <p>Ask me anything about your codebase</p>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-3xl rounded-lg p-4 ${
                msg.role === 'user'
                  ? theme === 'dark' ? 'bg-[#0969da] text-white' : 'bg-blue-600 text-white'
                  : theme === 'dark' ? 'bg-[#1a1f29] text-gray-200 border border-[#2d3748]' : 'bg-white text-gray-900 border border-gray-200 shadow-sm'
              }`}
            >
              <div className="flex justify-between items-start gap-2">
                <pre className="whitespace-pre-wrap font-sans text-sm">{msg.content}</pre>
                {msg.role === 'assistant' && (
                  <button
                    onClick={() => copyToClipboard(msg.content)}
                    className={theme === 'dark' ? 'text-gray-400 hover:text-white flex-shrink-0' : 'text-gray-500 hover:text-gray-900 flex-shrink-0'}
                    title="Copy"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className={theme === 'dark' ? 'bg-[#1a1f29] rounded-lg p-4 border border-[#2d3748]' : 'bg-white rounded-lg p-4 border border-gray-200 shadow-sm'}>
              <div className="flex space-x-2">
                <div className={theme === 'dark' ? 'w-2 h-2 bg-gray-500 rounded-full animate-bounce' : 'w-2 h-2 bg-gray-400 rounded-full animate-bounce'}></div>
                <div className={theme === 'dark' ? 'w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100' : 'w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100'}></div>
                <div className={theme === 'dark' ? 'w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200' : 'w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200'}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className={theme === 'dark' ? 'border-t border-[#2d3748] p-4 bg-[#1a1f29]' : 'border-t border-gray-200 p-4 bg-white'}>
        <div className="flex gap-2 max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Ask about your code..."
            className={theme === 'dark' ? 'flex-1 bg-[#0f1419] text-white border border-[#2d3748] rounded-lg px-4 py-3 focus:outline-none focus:border-[#0969da]' : 'flex-1 bg-gray-50 text-gray-900 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500'}
            disabled={loading}
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className={theme === 'dark' ? 'bg-[#0969da] text-white px-6 py-3 rounded-lg hover:bg-[#0860ca] disabled:opacity-50 disabled:cursor-not-allowed' : 'bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed'}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
