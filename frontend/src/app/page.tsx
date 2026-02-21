'use client';

import { useState } from 'react';
import ChatInterface from '@/components/ChatInterface';
import LandingPage from '@/components/LandingPage';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function Home() {
  const [showChat, setShowChat] = useState(false);

  return (
    <ThemeProvider>
      {!showChat ? (
        <LandingPage onEnterChat={() => setShowChat(true)} />
      ) : (
        <ChatInterface />
      )}
    </ThemeProvider>
  );
}
