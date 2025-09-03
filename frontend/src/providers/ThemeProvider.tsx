'use client';
import { ThemeProvider as MuiThemeProvider, CssBaseline } from '@mui/material';
import { theme, darkTheme } from '@/lib/theme';
import { useEffect, useState } from 'react';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Vérifier le mode sombre sauvegardé
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || 
        (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setDarkMode(true);
    }

    // Écouter les changements de thème
    const handleThemeChange = (e: CustomEvent) => {
      setDarkMode(e.detail === 'dark');
    };

    window.addEventListener('theme-change' as any, handleThemeChange);
    return () => window.removeEventListener('theme-change' as any, handleThemeChange);
  }, []);

  return (
    <MuiThemeProvider theme={darkMode ? darkTheme : theme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
}