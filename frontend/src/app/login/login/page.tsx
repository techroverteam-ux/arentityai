'use client';

import Login from '@/components/Login';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function LoginPage() {
  return (
    <ThemeProvider>
      <Login />
    </ThemeProvider>
  );
}
