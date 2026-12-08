"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ABOUT_TEXT, MENU_SECTIONS, type MenuItem } from "@/data/menu";
import { useTheme } from "@/hooks/useTheme";
import Icon from "./Icon";

type AppMenuProps = {
  open: boolean;
  onNavigate: () => void;
};

const ROW_CLASS = "relative flex min-h-[60px] items-center gap-4 border-b border-[#E3E8DE] py-3 pl-3 pr-1 transition-colors hover:bg-[#EDF2E8] active:bg-[#E3EBDC] dark:border-white/10 dark:hover:bg-white/5 dark:active:bg-white/10";

const SECTION_LABEL = "mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7C8B80] dark:text-slate-500";

type MenuRowProps = {
  item: MenuItem;
  index: number;
  active: boolean;
  onNavigate: () => void;
};

function MenuRow({ item, index, active, onNavigate }: MenuRowProps) {
  const content = (
    <>
      {active && <span className="absolute inset-y-0 left-0 w-[3px] bg-emerald-600" aria-hidden="true" />}
      <span className="w-6 shrink-0 font-mono text-[11px] font-semibold tabular-nums text-[#7C8B80] dark:text-slate-500">{String(index + 1).padStart(2, "0")}</span>
      <Icon name={item.icon} className="h-5 w-5 shrink-0 text-[#278052] dark:text-emerald-400" />
      <span className="min-w-0 flex-1">
        <span className={`block text-[15px] leading-tight text-[#14261C] dark:text-slate-100 ${active ? "font-black" : "font-bold"}`}>{item.label}</span>
        {item.description && <span className="mt-0.5 block truncate text-xs text-[#6B7A70] dark:text-slate-400">{item.description}</span>}
      </span>
      <Icon name={item.external ? "external" : "chevron"} className="h-4 w-4 shrink-0 text-[#9AA89E] dark:text-slate-600" />
    </>
  );

  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" onClick={onNavigate} className={ROW_CLASS}>
        {content}
      </a>
    );
  }

  return (
    <Link href={item.href} onClick={onNavigate} aria-current={active ? "page" : undefined} className={`${ROW_CLASS} ${active ? "bg-[#EDF2E8] dark:bg-white/5" : ""}`}>
      {content}
    </Link>
  );
}

// Saklar mode gelap: berlaku di semua halaman karena disimpan di <html> dan localStorage
function ThemeRow() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button type="button" role="switch" aria-checked={isDark} onClick={toggleTheme} className={`${ROW_CLASS} w-full text-left`}>
      <span className="w-6 shrink-0" aria-hidden="true" />
      <Icon name={isDark ? "moon" : "sun"} className="h-5 w-5 shrink-0 text-[#278052] dark:text-emerald-400" />
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-bold leading-tight text-[#14261C] dark:text-slate-100">Mode gelap</span>
        <span className="mt-0.5 block truncate text-xs text-[#6B7A70] dark:text-slate-400">Berlaku di semua halaman</span>
      </span>
      <span aria-hidden="true" className={`relative mr-1 h-7 w-12 shrink-0 rounded-full border-2 border-[#14261C] transition-colors dark:border-white/40 ${isDark ? "bg-emerald-600" : "bg-white dark:bg-transparent"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-[#14261C] transition-all dark:bg-white ${isDark ? "left-[22px]" : "left-0.5"}`} />
      </span>
    </button>
  );
}

export default function AppMenu({ open, onNavigate }: AppMenuProps) {
  const pathname = usePathname();

  return (
    <nav
      id="app-menu"
      aria-label="Menu utama"
      aria-hidden={!open}
      className={`absolute inset-x-0 top-full border-b border-[#D5DDCF] bg-[#F7F9F4] transition-[clip-path,visibility] duration-300 ease-out dark:border-white/10 dark:bg-[#0E1511] ${
        open ? "visible [clip-path:inset(0)]" : "invisible [clip-path:inset(0_0_100%_0)]"
      }`}
    >
      <div className="mx-auto max-h-[calc(100dvh-4.5rem)] max-w-3xl overflow-y-auto px-4 pb-5 sm:px-6">
        {MENU_SECTIONS.map((section) => (
          <div key={section.title} className="pt-4">
            <p className={SECTION_LABEL}>{section.title}</p>
            <div className="border-t border-[#D5DDCF] dark:border-white/10">
              {section.items.map((item, index) => (
                <MenuRow key={item.label} item={item} index={index} active={!item.external && item.href === pathname} onNavigate={onNavigate} />
              ))}
            </div>
          </div>
        ))}

        <div className="pt-4">
          <p className={SECTION_LABEL}>Tampilan</p>
          <div className="border-t border-[#D5DDCF] dark:border-white/10">
            <ThemeRow />
          </div>
        </div>

        <div className="pt-5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7C8B80] dark:text-slate-500">Tentang</p>
          <p className="mt-1.5 max-w-prose text-xs leading-5 text-[#6B7A70] dark:text-slate-400">{ABOUT_TEXT}</p>
        </div>
      </div>
    </nav>
  );
}
