type DateCardProps = {
  formattedDate: string;
  value: string;
  onChange: (value: string) => void;
  onToday: () => void;
};

export default function DateCard({ formattedDate, value, onChange, onToday }: DateCardProps) {
  return (
    <section className="mb-3 rounded-[24px] border border-white/90 bg-white/72 p-4 shadow-[0_12px_35px_rgba(35,66,43,0.07)] ring-1 ring-[#DCE8DC]/70 backdrop-blur-xl dark:border-white/5 dark:bg-slate-900/70 dark:shadow-none dark:ring-slate-800 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Tanggal panen</p>
          <p className="mt-1 truncate text-sm font-extrabold capitalize text-slate-900 dark:text-white">{formattedDate}</p>
        </div>
        <button
          type="button"
          onClick={onToday}
          className="shrink-0 rounded-xl bg-[#EAF4EC] px-3.5 py-2.5 text-xs font-bold text-[#236942] transition hover:bg-[#DDEEE1] active:scale-95 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20"
        >
          Hari ini
        </button>
      </div>
      <input
        aria-label="Tanggal panen"
        type="date"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-3 w-full rounded-xl border border-[#E2E9E1] bg-[#F8FAF7] px-3.5 py-3 text-sm font-semibold text-[#34463A] outline-none transition focus:border-[#38845A] focus:ring-2 focus:ring-[#CFE6D4] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-emerald-500 dark:focus:ring-emerald-500/30 dark:[color-scheme:dark]"
      />
    </section>
  );
}
