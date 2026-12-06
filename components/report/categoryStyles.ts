import type { GreenhouseType } from "@/types/greenhouse";

type CategoryStyle = {
  label: string;
  letter: string;
  // kartu sektor & kotak greenhouse
  soft: string;
  text: string;
  bar: string;
  selected: string;
  ring: string;
  // tab kategori
  tabActive: string;
  tabIdle: string;
  letterActive: string;
  letterIdle: string;
  countActive: string;
  countIdle: string;
  checkColor: string;
  hintActive: string;
  // ringkasan terpilih
  summaryBadge: string;
  summaryChip: string;
};

export const CATEGORY_STYLES: Record<GreenhouseType, CategoryStyle> = {
  hydro: {
    label: "Hidroponik",
    letter: "H",
    soft: "bg-emerald-50 dark:bg-emerald-500/10",
    text: "text-emerald-700 dark:text-emerald-300",
    bar: "bg-emerald-500",
    selected: "bg-emerald-600",
    ring: "ring-emerald-500",
    tabActive:
      "border-emerald-600 bg-gradient-to-br from-[#E8F5EB] via-white to-[#DCEFE0] text-[#175D39] shadow-[0_7px_20px_rgba(24,79,46,0.14)] ring-2 ring-emerald-600/20 dark:border-emerald-500 dark:from-emerald-500/20 dark:via-slate-900 dark:to-emerald-500/10 dark:text-emerald-200 dark:shadow-none dark:ring-emerald-500/30",
    tabIdle: "border-[#DCE6DB] bg-white/75 text-[#526357] shadow-sm hover:border-emerald-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-emerald-600 dark:hover:bg-slate-900",
    letterActive: "bg-emerald-700 text-white shadow-sm",
    letterIdle: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
    countActive: "bg-emerald-700 text-white",
    countIdle: "bg-[#EDF3EC] text-[#617263] dark:bg-slate-800 dark:text-slate-400",
    checkColor: "text-emerald-700 dark:text-emerald-300",
    hintActive: "text-emerald-800/75 dark:text-emerald-200/75",
    summaryBadge: "border-emerald-300/15 bg-emerald-300/10 text-emerald-200",
    summaryChip: "bg-emerald-500/15 text-emerald-200",
  },
  organic: {
    label: "Organik",
    letter: "O",
    soft: "bg-amber-50 dark:bg-amber-500/10",
    text: "text-amber-700 dark:text-amber-300",
    bar: "bg-amber-500",
    selected: "bg-amber-500",
    ring: "ring-amber-500",
    tabActive:
      "border-amber-500 bg-gradient-to-br from-[#FFF4DC] via-white to-[#F8E8C6] text-[#8E5718] shadow-[0_7px_20px_rgba(123,86,28,0.13)] ring-2 ring-amber-500/20 dark:from-amber-500/20 dark:via-slate-900 dark:to-amber-500/10 dark:text-amber-200 dark:shadow-none dark:ring-amber-500/30",
    tabIdle: "border-[#E8DFCE] bg-white/75 text-[#665C4D] shadow-sm hover:border-amber-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-amber-600 dark:hover:bg-slate-900",
    letterActive: "bg-amber-600 text-white shadow-sm",
    letterIdle: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
    countActive: "bg-amber-600 text-white",
    countIdle: "bg-[#F7F0E4] text-[#806D51] dark:bg-slate-800 dark:text-slate-400",
    checkColor: "text-amber-700 dark:text-amber-300",
    hintActive: "text-amber-800/75 dark:text-amber-200/75",
    summaryBadge: "border-amber-300/15 bg-amber-300/10 text-amber-200",
    summaryChip: "bg-amber-500/15 text-amber-200",
  },
};
