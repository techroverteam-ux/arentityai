'use client';

import { useRouter } from 'next/navigation';
import Login from '@/components/Login';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (user: { username: string; role: string; name: string }) => {
    router.push('/');
  };

  return (
    <ThemeProvider>
      <Login onLogin={handleLogin} />
    </ThemeProvider>
  );
}
