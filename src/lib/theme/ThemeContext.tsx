"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { muiThemes } from "./themes";
import { THEME_STORAGE_KEY, DEFAULT_THEME } from "./constants";
import { ThemeName, ThemeContextType, ThemeProviderProps } from "./types";
import { setThemeCookie } from "./utils";

const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  defaultTheme = DEFAULT_THEME,
}) => {
  const [themeName, setThemeName] = useState<ThemeName>(defaultTheme);
  const isHydrated = useRef(false);

  // Load theme from localStorage on mount
  useEffect(() => {
    // Check if we're on the client side
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as ThemeName;
      if (savedTheme && muiThemes[savedTheme]) {
        setThemeCookie(savedTheme).then(() => setThemeName(savedTheme));
      }
      isHydrated.current = true;
    }
  }, []);

  // Save theme to localStorage when it changes
  useEffect(() => {
    if (isHydrated.current && typeof window !== "undefined") {
      setThemeCookie(themeName).then(() =>
        localStorage.setItem(THEME_STORAGE_KEY, themeName)
      );
    }
  }, [themeName, isHydrated.current]);

  const setTheme = (theme: ThemeName) => {
    setThemeName(theme);
  };

  const value: ThemeContextType = {
    themeName,
    setTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      <MuiThemeProvider theme={muiThemes[themeName]}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
