"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { muiThemes } from "./themes";
import { DEFAULT_THEME } from "./constants";
import { ThemeName, ThemeContextType, ThemeProviderProps } from "./types";
import { setThemeCookie } from "./utils";

const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  defaultTheme = DEFAULT_THEME,
}) => {
  const [themeName, setThemeName] = useState<ThemeName>(defaultTheme);

  useEffect(() => {
    if (muiThemes[themeName]) {
      setThemeCookie(themeName).then(() => setThemeName(themeName));
    }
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
