import { useCallback, useEffect, useState } from "react";

// The initial theme is set on <html data-theme> by an inline script in index.html,
// so React just reads it, keeps it in sync, and remembers the visitor's choice.
export function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#0b0f14" : "#f7f8fa");
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* private mode — ignore */
      }
      return next;
    });
  }, []);

  return [theme, toggle];
}
