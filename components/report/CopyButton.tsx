type Variant = "block" | "inline" | "sticky";

type CopyButtonProps = {
  variant: Variant;
  copied: boolean;
  disabled: boolean;
  onClick: () => void;
  label?: string;
  copiedLabel?: string;
  emptyLabel?: string;
  className?: string;
};

const COPIED_STYLE = "bg-[#EAF4EC] text-[#236942] dark:bg-emerald-500/15 dark:text-emerald-300";
const DISABLED_STYLE = "cursor-not-allowed bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500";

const VARIANTS: Record<Variant, { base: string; ready: string; disabled: string; emptyLabel: string }> = {
  block: {
    base: "w-full rounded-xl px-4 py-3 text-sm font-extrabold transition",
    ready: "bg-emerald-600 text-white",
    disabled: DISABLED_STYLE,
    emptyLabel: "Salin laporan",
  },
  inline: {
    base: "shrink-0 rounded-xl px-5 py-3 text-sm font-extrabold transition",
    ready: "bg-emerald-600 text-white hover:bg-emerald-700",
    disabled: DISABLED_STYLE,
    emptyLabel: "Salin laporan",
  },
  sticky: {
    base: "min-h-12 flex-1 rounded-xl px-4 text-sm font-extrabold transition active:scale-[0.99]",
    ready: "bg-gradient-to-r from-[#17623B] via-[#21804C] to-[#17623B] text-white shadow-[0_7px_20px_rgba(28,112,65,0.28)] ring-1 ring-white/15 hover:brightness-105 dark:shadow-none",
    disabled: "cursor-not-allowed bg-slate-200 text-slate-400 dark:bg-slate-800 dark:text-slate-500",
    emptyLabel: "Pilih greenhouse dahulu",
  },
};

export default function CopyButton({ variant, copied, disabled, onClick, label = "Salin laporan", copiedLabel = "✓ Laporan tersalin", emptyLabel, className = "" }: CopyButtonProps) {
  const style = VARIANTS[variant];
  const stateClass = copied ? COPIED_STYLE : disabled ? style.disabled : style.ready;
  const text = copied ? copiedLabel : disabled ? (emptyLabel ?? style.emptyLabel) : label;

  return (
    <button type="button" onClick={onClick} disabled={disabled} className={`${style.base} ${stateClass} ${className}`}>
      {text}
    </button>
  );
}
