import { useSyncExternalStore } from "react";

// Memantau perubahan class pada <html> (tempat class "dark" berada).
function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });

  return () => observer.disconnect();
}

function getSnapshot() {
  return document.documentElement.classList.contains("dark");
}

// null = belum di client (saat render server / hydration)
function getServerSnapshot() {
  return null;
}

export function useTheme() {
  const theme = useSyncExternalStore<boolean | null>(subscribe, getSnapshot, getServerSnapshot);

  const mounted = theme !== null;
  const isDark = theme === true;

  function toggleTheme() {
    const next = !isDark;

    document.documentElement.classList.toggle("dark", next);

    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // abaikan jika storage tidak tersedia
    }
  }

  return { isDark, mounted, toggleTheme };
}
