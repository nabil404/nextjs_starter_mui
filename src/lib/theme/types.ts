import { ReactNode } from 'react';

export type ThemeName = 'light' | 'dark' | 'ocean' | 'sunset' | 'forest';

export interface ThemeContextType {
  themeName: ThemeName;
  setTheme: (theme: ThemeName) => void;
}

export interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: ThemeName;
}
