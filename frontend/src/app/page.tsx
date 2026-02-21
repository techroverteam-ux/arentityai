'use client';

import { useState } from 'react';
import ChatInterface from '@/components/ChatInterface';
import LandingPage from '@/components/LandingPage';

export default function Home() {
  const [showChat, setShowChat] = useState(false);

  if (!showChat) {
    return <LandingPage onEnterChat={() => setShowChat(true)} />;
  }

  return <ChatInterface />;
}
