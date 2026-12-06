type HeaderProps = {
  hasSelection: boolean;
  onReset: () => void;
};

export default function Header({ hasSelection, onReset }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/70 bg-[#F8FBF7]/75 shadow-[0_8px_30px_rgba(28,62,39,0.06)] backdrop-blur-2xl dark:border-white/5 dark:bg-slate-950/75 dark:shadow-none">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-[#173C2B] text-sm font-black text-white shadow-sm dark:bg-emerald-700">AF</div>
          <div className="min-w-0">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#278052] dark:text-emerald-400">Allen Farm</p>
            <h1 className="truncate text-base font-black leading-tight sm:text-lg">Packaging Report</h1>
          </div>
        </div>
        {hasSelection && (
          <button
            type="button"
            onClick={onReset}
            className="shrink-0 rounded-xl border border-rose-100 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600 transition hover:bg-rose-100 active:scale-95 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20"
          >
            Reset
          </button>
        )}
      </div>
    </header>
  );
}
