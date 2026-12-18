import CopyButton from "./CopyButton";

type StickyActionBarProps = {
  total: number;
  copied: boolean;
  onPreview: () => void;
  onCopy: () => void;
  // Bawaan: tombol salin nonaktif bila total = 0
  disabled?: boolean;
  copyLabels?: { label?: string; copiedLabel?: string; emptyLabel?: string };
};

export default function StickyActionBar({ total, copied, onPreview, onCopy, disabled = total === 0, copyLabels }: StickyActionBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/80 bg-[#F7FAF5]/78 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_36px_rgba(20,48,29,0.13)] backdrop-blur-2xl dark:border-white/5 dark:bg-slate-950/80 dark:shadow-[0_-12px_36px_rgba(0,0,0,0.5)] sm:hidden">
      <div className="mx-auto flex max-w-3xl items-center gap-2.5">
        <button
          type="button"
          onClick={onPreview}
          className="flex min-h-12 shrink-0 flex-col items-center justify-center rounded-xl border border-white/90 bg-white/70 px-3 text-[#315641] shadow-[0_4px_14px_rgba(26,61,37,0.06)] backdrop-blur-xl transition active:scale-95 dark:border-slate-800 dark:bg-slate-900/70 dark:text-emerald-200 dark:shadow-none"
        >
          <span className="text-xs font-extrabold">{total}</span>
          <span className="text-[9px] font-bold">Preview</span>
        </button>
        <CopyButton variant="sticky" copied={copied} disabled={disabled} onClick={onCopy} {...copyLabels} />
      </div>
    </div>
  );
}
