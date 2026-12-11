"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  THEME_STORAGE_KEY,
  applyTheme,
  getAppliedTheme,
  getInitialTheme,
  isTheme,
  persistTheme,
  type Theme,
} from "@/lib/theme/theme";

type ThemeContextValue = {
  /** `null` until the provider has mounted and read the real theme (avoids hydration mismatches). */
  theme: Theme | null;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

// Without a provider (e.g. a component rendered in isolation) the toggle still works directly on
// the document, it just doesn't re-render consumers.
function setThemeOnDocument(theme: Theme) {
  applyTheme(theme);
  persistTheme(theme);
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: null,
  setTheme: setThemeOnDocument,
  toggleTheme: () =>
    setThemeOnDocument(getAppliedTheme() === "dark" ? "light" : "dark"),
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme | null>(null);

  useEffect(() => {
    // The inline script in the root layout already applied the class; sync React state to it.
    setThemeState(getInitialTheme());
  }, []);

  // Follow changes made in other tabs.
  useEffect(() => {
    function handleStorage(event: StorageEvent) {
      if (event.key === THEME_STORAGE_KEY && isTheme(event.newValue)) {
        applyTheme(event.newValue);
        setThemeState(event.newValue);
      }
    }
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeOnDocument(next);
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(getAppliedTheme() === "dark" ? "light" : "dark");
  }, [setTheme]);

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
