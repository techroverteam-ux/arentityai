'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ChatInterface from '@/components/ChatInterface';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function ChatPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ username: string; role: string } | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('arentity_user');
    if (!stored) {
      router.push('/?login=true');
      return;
    }
    setUser(JSON.parse(stored));
  }, [router]);

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <ThemeProvider>
      <ChatInterface user={user} />
    </ThemeProvider>
  );
}
