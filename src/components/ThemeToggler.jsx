'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // avoid hydration mismatch on SSR
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className="absolute z-40 top-50 space-x-2">
      <button
        onClick={() => setTheme('light')}
        className={`px-4 py-2 border rounded ${
          theme === 'light' || (theme === 'system' && resolvedTheme === 'light')
            ? 'bg-gray-100 text-gray-800'
            : ''
        }`}
      >
        Light
      </button>
      <button
        onClick={() => setTheme('dark')}
        className={`px-4 py-2 border rounded ${
          theme === 'dark' || (theme === 'system' && resolvedTheme === 'dark')
            ? 'bg-gray-800 text-gray-100'
            : ''
        }`}
      >
        Dark
      </button>
      <button
        onClick={() => setTheme('system')}
        className={`px-4 py-2 border rounded ${
          theme === 'system' ? 'bg-blue-500 text-white' : ''
        }`}
      >
        System
      </button>
    </div>
  );
}