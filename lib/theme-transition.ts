import { flushSync } from "react-dom";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => {
    finished: Promise<void>;
  };
};

/**
 * Toggles between light and dark themes using the View Transitions API
 * so the new theme sweeps diagonally from bottom-left to top-right (to dark)
 * and from top-right to bottom-left (to light).
 */
export function toggleThemeWithTransition(
  currentResolvedTheme: string | undefined,
  setTheme: (theme: string) => void
) {
  const nextTheme = currentResolvedTheme === "dark" ? "light" : "dark";
  const doc = document as ViewTransitionDocument;

  if (
    !doc.startViewTransition ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    setTheme(nextTheme);
    return;
  }

  document.documentElement.dataset.themeTransition =
    nextTheme === "dark" ? "to-dark" : "to-light";

  const transition = doc.startViewTransition(() => {
    flushSync(() => {
      setTheme(nextTheme);
    });
  });

  transition.finished.finally(() => {
    delete document.documentElement.dataset.themeTransition;
  });
}
