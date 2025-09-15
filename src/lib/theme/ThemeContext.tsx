"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
} from "react";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { DEFAULT_THEME } from "./constants";
import { ThemeName, ThemeContextType, ThemeProviderProps } from "./types";

import { setThemeCookie } from "@/lib/theme/actions";
import { muiThemes } from "./themes";

const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  defaultTheme = DEFAULT_THEME,
}) => {
  const [isMounted, setIsMounted] = useState(false);
  const [themeName, setThemeName] = useState<ThemeName>(defaultTheme);

  const resolvedTheme = useMemo(() => {
    if (isMounted) {
      if (themeName === "system") {
        const media = window.matchMedia("(prefers-color-scheme: dark)");
        return media.matches ? muiThemes["dark"] : muiThemes["light"];
      } else {
        return muiThemes[themeName];
      }
    }
  }, [isMounted, themeName]);

  useEffect(() => {
    setThemeCookie(themeName);
    setIsMounted(true);
  }, [themeName]);

  const setTheme = (theme: ThemeName) => {
    setThemeName(theme);
  };

  const value: ThemeContextType = {
    themeName,
    setTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {resolvedTheme && (
        <MuiThemeProvider theme={resolvedTheme}>
          <CssBaseline />
          {children}
        </MuiThemeProvider>
      )}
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
