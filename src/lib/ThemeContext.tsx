/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

type ThemeColor = 'blue' | 'emerald' | 'rose' | 'amber' | 'indigo' | 'purple';

interface ThemeContextType {
  themeColor: ThemeColor;
  setThemeColor: (color: ThemeColor) => void;
  avatar: string | null;
  setAvatar: (avatar: string | null) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeColor, setThemeColor] = useState<ThemeColor>(() => {
    return (localStorage.getItem('themeColor') as ThemeColor) || 'blue';
  });
  const [avatar, setAvatar] = useState<string | null>(() => {
    return localStorage.getItem('userAvatar');
  });

  useEffect(() => {
    localStorage.setItem('themeColor', themeColor);
    // Apply theme to document root for CSS variables if needed
    document.documentElement.setAttribute('data-theme', themeColor);
  }, [themeColor]);

  useEffect(() => {
    if (avatar) {
      localStorage.setItem('userAvatar', avatar);
    } else {
      localStorage.removeItem('userAvatar');
    }
  }, [avatar]);

  return (
    <ThemeContext.Provider value={{ themeColor, setThemeColor, avatar, setAvatar }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
