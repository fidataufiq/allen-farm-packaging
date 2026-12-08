"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { ABOUT_TEXT, MENU_SECTIONS, type MenuItem } from "@/data/menu";
import { useTheme } from "@/hooks/useTheme";
import Icon from "./Icon";

type AppMenuProps = {
  open: boolean;
  onNavigate: () => void;
};

// Permukaan yang sama persis dengan kartu hijau "Total lokasi dipilih" di beranda
const PANEL_SURFACE = "bg-[radial-gradient(ellipse_at_top_right,rgba(120,183,133,0.28),transparent_42%),linear-gradient(135deg,#102D22_0%,#174C35_52%,#0E3024_100%)]";

const GROUP_LABEL = "flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-300";

const ROW_BASE = "flex w-full items-center gap-3 border-b border-white/10 py-2 text-left transition-colors active:bg-white/5";

// Urutan kemunculan tiap baris (untuk animasi berurutan), dihitung sekali
const ITEM_ORDER: Record<string, number> = Object.fromEntries(MENU_SECTIONS.flatMap((section) => section.items).map((item, index) => [item.label, index]));
const THEME_ORDER = Object.keys(ITEM_ORDER).length;

type RevealProps = {
  open: boolean;
  order: number;
  children: ReactNode;
};

// Baris muncul berurutan dari bawah saat menu dibuka
function Reveal({ open, order, children }: RevealProps) {
  return (
    <div className={`transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`} style={{ transitionDelay: open ? `${80 + order * 45}ms` : "0ms" }}>
      {children}
    </div>
  );
}

type ItemLinkProps = {
  item: MenuItem;
  active: boolean;
  className: string;
  onNavigate: () => void;
  children: ReactNode;
};

// Satu tempat untuk membedakan tautan internal (Link) dan eksternal (<a>)
function ItemLink({ item, active, className, onNavigate, children }: ItemLinkProps) {
  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" onClick={onNavigate} className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={item.href} onClick={onNavigate} aria-current={active ? "page" : undefined} className={className}>
      {children}
    </Link>
  );
}

type MenuItemProps = {
  item: MenuItem;
  active: boolean;
  open: boolean;
  onNavigate: () => void;
};

// Fitur utama: label besar, keterangan kecil di bawahnya
function LargeItem({ item, active, open, onNavigate }: MenuItemProps) {
  return (
    <Reveal open={open} order={ITEM_ORDER[item.label]}>
      <ItemLink item={item} active={active} onNavigate={onNavigate} className={`${ROW_BASE} min-h-[64px]`}>
        <Icon name={item.icon} className={`h-5 w-5 shrink-0 ${active ? "text-lime-300" : "text-emerald-300"}`} />
        <span className="min-w-0 flex-1">
          <span className={`block text-2xl font-black leading-none tracking-[-0.03em] ${active ? "text-lime-300" : "text-white"}`}>{item.label}</span>
          {item.description && <span className="mt-1 block truncate text-xs text-emerald-100/70">{item.description}</span>}
        </span>
        {active ? <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-lime-300" /> : <Icon name="chevron" className="h-4 w-4 shrink-0 text-emerald-200/50" />}
      </ItemLink>
    </Reveal>
  );
}

// Pelengkap: baris kecil
function CompactItem({ item, active, open, onNavigate }: MenuItemProps) {
  return (
    <Reveal open={open} order={ITEM_ORDER[item.label]}>
      <ItemLink item={item} active={active} onNavigate={onNavigate} className={`${ROW_BASE} min-h-[52px]`}>
        <Icon name={item.icon} className={`h-5 w-5 shrink-0 ${active ? "text-lime-300" : "text-emerald-300"}`} />
        <span className="min-w-0 flex-1">
          <span className={`block text-base font-bold ${active ? "text-lime-300" : "text-white"}`}>{item.label}</span>
          {item.description && <span className="block truncate text-xs text-emerald-100/70">{item.description}</span>}
        </span>
        <Icon name={item.external ? "external" : "chevron"} className="h-4 w-4 shrink-0 text-emerald-200/50" />
      </ItemLink>
    </Reveal>
  );
}

// Saklar mode gelap: berlaku di semua halaman karena disimpan di <html> dan localStorage
function ThemeRow({ open }: { open: boolean }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <Reveal open={open} order={THEME_ORDER}>
      <button type="button" role="switch" aria-checked={isDark} onClick={toggleTheme} className={`${ROW_BASE} min-h-[52px]`}>
        <Icon name={isDark ? "moon" : "sun"} className="h-5 w-5 shrink-0 text-emerald-300" />
        <span className="min-w-0 flex-1">
          <span className="block text-base font-bold text-white">Mode gelap</span>
          <span className="block truncate text-xs text-emerald-100/70">Berlaku di semua halaman</span>
        </span>
        <span aria-hidden="true" className={`relative h-7 w-12 shrink-0 rounded-full border-2 transition-colors ${isDark ? "border-lime-300 bg-lime-300" : "border-white/40"}`}>
          <span className={`absolute top-0.5 h-5 w-5 rounded-full transition-all ${isDark ? "left-[22px] bg-[#102D22]" : "left-0.5 bg-white"}`} />
        </span>
      </button>
    </Reveal>
  );
}

export default function AppMenu({ open, onNavigate }: AppMenuProps) {
  const pathname = usePathname();
  const isActive = (item: MenuItem) => !item.external && item.href === pathname;

  return (
    <nav
      id="app-menu"
      aria-label="Menu utama"
      aria-hidden={!open}
      className={`absolute inset-x-0 top-full overflow-hidden border-b border-[#3F7754]/40 text-white transition-[clip-path,visibility] duration-300 ease-out ${PANEL_SURFACE} ${
        open ? "visible [clip-path:inset(0)]" : "invisible [clip-path:inset(0_0_100%_0)]"
      }`}
    >
      {/* Siluet rumah kaca sangat samar, identitas Allen Farm */}
      <svg viewBox="0 0 320 184" aria-hidden="true" className="pointer-events-none absolute -bottom-3 -right-4 h-44 w-auto text-white opacity-[0.07]">
        <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <line x1="10" y1="160" x2="310" y2="160" />
          <polyline points="60,110 150,68 240,110" />
          <line x1="60" y1="110" x2="240" y2="110" />
          <path d="M60 160V110M96 160V93M132 160V76M168 160V76M204 160V93M240 160V110" />
        </g>
      </svg>

      <div className="relative mx-auto max-h-[calc(100dvh-4.5rem)] max-w-3xl overflow-y-auto px-4 pb-5 pt-1 sm:px-6">
        {MENU_SECTIONS.map((section, index) => {
          const isLast = index === MENU_SECTIONS.length - 1;
          const Item = section.style === "large" ? LargeItem : CompactItem;

          return (
            <div key={section.title} className="pt-5">
              <p className={GROUP_LABEL}>
                <span aria-hidden="true" className="h-px w-5 bg-lime-300/70" />
                {section.title}
              </p>

              <div className="mt-1 border-t border-white/10">
                {section.items.map((item) => (
                  <Item key={item.label} item={item} active={isActive(item)} open={open} onNavigate={onNavigate} />
                ))}
                {isLast && <ThemeRow open={open} />}
              </div>
            </div>
          );
        })}

        <div className="pt-5">
          <p className={GROUP_LABEL}>
            <span aria-hidden="true" className="h-px w-5 bg-lime-300/70" />
            Tentang
          </p>
          <p className="mt-2 max-w-prose text-xs leading-5 text-emerald-50/75">{ABOUT_TEXT}</p>
        </div>
      </div>
    </nav>
  );
}
