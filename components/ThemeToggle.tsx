"use client";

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

export default function ThemeToggle() {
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

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
      title={isDark ? "Mode terang" : "Mode gelap"}
      className={`fixed bottom-36 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-white text-amber-500 shadow-lg ring-1 ring-slate-200 transition-all duration-300 hover:scale-105 active:scale-90 dark:bg-slate-800 dark:text-emerald-300 dark:ring-slate-700 sm:bottom-6 sm:right-6 ${
        mounted ? "opacity-100" : "opacity-0"
      }`}
    >
      <span className="relative block h-5 w-5">
        {/* Matahari */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`absolute inset-0 h-5 w-5 transition-all duration-500 ${isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>

        {/* Bulan */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`absolute inset-0 h-5 w-5 transition-all duration-500 ${isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`}
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </span>
    </button>
  );
}
