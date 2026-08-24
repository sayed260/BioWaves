'use client';

import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import { createContext, useContext, useEffect, useState } from 'react';
import { darkTheme, lightTheme } from './theme';

interface ThemeRegistryProps {
  children: React.ReactNode;
  initialMode?: 'light' | 'dark';
}

interface ColorModeContextValue {
  mode: 'light' | 'dark';
  toggleColorMode: () => void;
}

const ColorModeContext = createContext<ColorModeContextValue | undefined>(undefined);

export function useColorMode() {
  const context = useContext(ColorModeContext);
  if (!context) {
    throw new Error('useColorMode must be used within ThemeRegistry');
  }
  return context;
}

export default function ThemeRegistry({ children, initialMode = 'light' }: ThemeRegistryProps) {
  const [mode, setMode] = useState<'light' | 'dark'>(initialMode);

  useEffect(() => {
    const savedMode = window.localStorage.getItem('biowave-color-mode');
    if (savedMode === 'light' || savedMode === 'dark') {
      setMode(savedMode);
      document.cookie = `biowave-color-mode=${savedMode}; path=/; max-age=31536000; samesite=lax`;
    }
  }, []);

  const toggleColorMode = () => {
    setMode((currentMode) => {
      const nextMode = currentMode === 'light' ? 'dark' : 'light';
      window.localStorage.setItem('biowave-color-mode', nextMode);
      document.cookie = `biowave-color-mode=${nextMode}; path=/; max-age=31536000; samesite=lax`;
      return nextMode;
    });
  };

  return (
    <AppRouterCacheProvider>
      <ColorModeContext.Provider value={{ mode, toggleColorMode }}>
        <ThemeProvider theme={mode === 'light' ? lightTheme : darkTheme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </ColorModeContext.Provider>
    </AppRouterCacheProvider>
  );
}

export { darkTheme, lightTheme };
