import React, { createContext, useEffect } from "react";
import { darkTerminal, type Theme } from "./dark-terminal";

export const ThemeContext = createContext<Theme>(darkTerminal);

interface ThemeProviderProps {
  children: React.ReactNode;
  theme?: Theme;
}

/** Provides theme context and injects CSS variables into :root */
export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  theme = darkTerminal,
}) => {
  useEffect(() => {
    const root = document.documentElement;
    for (const [key, value] of Object.entries(theme.cssVars)) {
      root.style.setProperty(key, value);
    }
    return () => {
      for (const key of Object.keys(theme.cssVars)) {
        root.style.removeProperty(key);
      }
    };
  }, [theme]);

  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
};
