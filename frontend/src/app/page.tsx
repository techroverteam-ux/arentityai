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
    const params = new URLSearchParams(window.location.search);
    if (params.get('login') === 'true') {
      setShowLogin(true);
    }
  }, []);

  useEffect(() => {
    localStorage.removeItem('arentity_user');
    setUser(null);
    setShowLogin(false);
    setShowChat(false);
  }, []);

  const handleLogin = (userData: any) => {
    const previousUser = localStorage.getItem('arentity_user');
    if (previousUser) {
      const prevUserData = JSON.parse(previousUser);
      if (prevUserData.username !== userData.username) {
        localStorage.removeItem(`arentity_sessions_${prevUserData.username}`);
      }
    }
    localStorage.setItem('arentity_user', JSON.stringify(userData));
    setUser(userData);
    setShowLogin(false);
    setShowChat(true);
    window.history.pushState({}, '', '/chat');
  };

  const handleEnterChat = () => {
    if (user) {
      setShowChat(true);
      window.history.pushState({}, '', '/chat');
    } else {
      setShowLogin(true);
      window.history.pushState({}, '', '/login');
    }
  };

  return (
    <ThemeProvider>
      {showLogin && !user ? (
        <Login onLogin={handleLogin} />
      ) : showChat && user ? (
        <ChatInterface user={user} />
      ) : (
        <LandingPage onEnterChat={handleEnterChat} />
      )}
    </ThemeProvider>
  );
}
