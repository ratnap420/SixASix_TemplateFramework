"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import { THEMES, ThemeKey } from "@/themes";

type ThemeMode = "light" | "dark";

const ThemeCtx = createContext<{
  theme: ThemeKey;
  setTheme: (t: ThemeKey) => void;
  themeMode: ThemeMode;
  toggleThemeMode: () => void;
}>({
  theme: "default",
  setTheme: () => {},
  themeMode: "light",
  toggleThemeMode: () => {},
});

export function ThemeProvider({ children, initial = "default" }: { children: React.ReactNode; initial?: ThemeKey; }) {
  const [theme, setTheme] = useState<ThemeKey>(initial);
  const [themeMode, setThemeMode] = useState<ThemeMode>("light");

  useEffect(() => {
    // Initialize theme mode
    const stored = localStorage.getItem("theme-mode");
    if (stored === "dark") {
      setThemeMode("dark");
      document.documentElement.classList.add("dark");
    } else {
      setThemeMode("light");
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleThemeMode = () => {
    const newMode = themeMode === "light" ? "dark" : "light";
    setThemeMode(newMode);
    
    if (newMode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    
    localStorage.setItem("theme-mode", newMode);
  };

  return (
    <ThemeCtx.Provider value={{ theme, setTheme, themeMode, toggleThemeMode }}>
      {children}
    </ThemeCtx.Provider>
  );
}

export function useTheme(){ return useContext(ThemeCtx); }
export function useActiveLayout(){ const { theme } = useTheme(); return THEMES[theme].Layout; }