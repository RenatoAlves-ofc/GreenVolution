
'use client';

import React, { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Sun, Moon } from 'lucide-react';
import { cn } from '@/lib/utils';

export function FixedThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  // useEffect only runs on the client, so now we can safely show the UI
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Avoid rendering mismatch during hydration
    // You can render a placeholder or null until mounted
    return (
        <div className="fixed top-4 right-4 z-50 h-10 w-10 rounded-full bg-muted/50 backdrop-blur-sm"></div>
    );
  }

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <Button
      variant="ghost" // Use ghost for background transition on hover/focus
      size="icon"
      onClick={toggleTheme}
      className={cn(
        "fixed top-4 right-4 z-50 rounded-full shadow-md", // Position, rounding, shadow
        "bg-background/70 hover:bg-accent/20 backdrop-blur-sm", // Background with blur and hover
        "h-10 w-10 sm:h-11 sm:w-11", // Responsive size
        "transition-all duration-300 ease-in-out hover:scale-110 active:scale-100" // Smooth transitions
      )}
      aria-label={`Mudar para tema ${theme === 'light' ? 'escuro' : 'claro'}`}
    >
      {theme === 'light' ? (
        <Sun className="h-5 w-5 sm:h-6 sm:w-6 text-primary transition-transform duration-300 rotate-0 scale-100" />
      ) : (
        <Moon className="h-5 w-5 sm:h-6 sm:w-6 text-primary transition-transform duration-300 rotate-0 scale-100" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
