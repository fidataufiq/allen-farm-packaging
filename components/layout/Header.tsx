"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppMenu from "./AppMenu";

type HeaderProps = {
  hasSelection?: boolean;
  onReset?: () => void;
};

export default function Header({ hasSelection = false, onReset }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Tutup menu dengan tombol Esc
  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* Area gelap di belakang menu: ketuk untuk menutup */}
      <div onClick={closeMenu} aria-hidden="true" className={`fixed inset-0 z-20 bg-[#0E1511]/40 transition-opacity duration-300 ${menuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`} />

      <header className="sticky top-0 z-30 border-b border-white/70 bg-[#F8FBF7]/75 shadow-[0_8px_30px_rgba(28,62,39,0.06)] backdrop-blur-2xl dark:border-white/5 dark:bg-slate-950/75 dark:shadow-none">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            {/* Logo → beranda */}
            <Link
              href="/"
              onClick={closeMenu}
              aria-label="Kembali ke beranda"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-[#173C2B] text-sm font-black text-white shadow-sm transition active:scale-95 dark:bg-emerald-700"
            >
              AF
            </Link>

            {/* Judul + tombol "Menu" / "Tutup" → buka / tutup menu */}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="app-menu"
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              className="flex min-h-11 min-w-0 items-center gap-2 text-left"
            >
              <span className="min-w-0">
                <span className="block text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#278052] dark:text-emerald-400">Allen Farm</span>
                <span className="block truncate text-base font-black leading-tight sm:text-lg">Packaging Report</span>
              </span>

              <span className="flex shrink-0 items-center gap-1 rounded-md border border-[#278052]/40 px-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#278052] dark:border-emerald-400/40 dark:text-emerald-400">
                {menuOpen ? "Tutup" : "Menu"}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-3.5 w-3.5">
                  {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="m6 9 6 6 6-6" />}
                </svg>
              </span>
            </button>
          </div>

          {hasSelection && onReset && (
            <button
              type="button"
              onClick={onReset}
              className="shrink-0 rounded-xl border border-rose-100 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600 transition hover:bg-rose-100 active:scale-95 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20"
            >
              Reset
            </button>
          )}
        </div>

        <AppMenu open={menuOpen} onNavigate={closeMenu} />
      </header>
    </>
  );
}
