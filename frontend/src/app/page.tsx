'use client';

import { useState, useEffect } from 'react';
import ChatInterface from '@/components/ChatInterface';
import LandingPage from '@/components/LandingPage';
import Login from '@/components/Login';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('arentity_user');
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  const handleLogin = (userData: any) => {
    localStorage.removeItem('arentity_chats');
    setUser(userData);
    setShowLogin(false);
    setShowChat(true);
  };

  const handleEnterChat = () => {
    if (user) {
      setShowChat(true);
    } else {
      setShowLogin(true);
    }
  };

  if (showLogin && !user) {
    return <Login onLogin={handleLogin} />;
  }

  if (showChat && user) {
    return <ChatInterface user={user} />;
  }

  return (
    <ThemeProvider>
      <LandingPage onEnterChat={handleEnterChat} />
    </ThemeProvider>
  );
}
