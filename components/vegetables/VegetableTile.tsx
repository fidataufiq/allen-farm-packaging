type VegetableTileProps = {
  name: string;
  value: number;
  onChange: (quantity: number) => void;
};

const STEP_BUTTON = "flex h-12 w-11 shrink-0 touch-manipulation select-none items-center justify-center rounded-xl text-2xl font-bold leading-none transition active:scale-95 disabled:opacity-35";

export default function VegetableTile({ name, value, onChange }: VegetableTileProps) {
  const available = value > 0;

  return (
    <div
      className={`relative rounded-2xl border-2 p-2.5 transition-colors duration-200 ${
        available
          ? "border-emerald-600 bg-white dark:border-emerald-500/70 dark:bg-[#111A15]"
          : "border-dashed border-[#C9B79C] bg-white/50 bg-[repeating-linear-gradient(135deg,rgba(201,139,63,0.14)_0_6px,transparent_6px_12px)] dark:border-white/20 dark:bg-white/[0.03] dark:bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.05)_0_6px,transparent_6px_12px)]"
      }`}
    >
      {/* Stempel "kosong": menempel di sudut, tidak memakan ruang */}
      {!available && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 right-2 rotate-3 rounded-md border-2 border-amber-600/70 bg-[#FFF6E0] px-1.5 py-px text-[11px] font-black uppercase tracking-wider text-amber-800 dark:border-amber-400/60 dark:bg-[#2A2312] dark:text-amber-300"
        >
          kosong
        </span>
      )}

      <p className={`truncate px-1 text-[15px] font-extrabold leading-tight ${available ? "text-[#14261C] dark:text-white" : "text-[#6B7A70] dark:text-slate-400"}`}>{name}</p>

      <div className="mt-1.5 flex items-stretch gap-1">
        <button
          type="button"
          onClick={() => onChange(value - 1)}
          disabled={!available}
          aria-label={`Kurangi ${name}`}
          className={`${STEP_BUTTON} bg-[#F1F4EE] text-[#405347] ring-1 ring-[#E1E9E0] dark:bg-white/10 dark:text-slate-200 dark:ring-white/10`}
        >
          −
        </button>

        {/* Seluruh bantalan ini bisa diketuk untuk mengetik angka */}
        <label className={`flex h-12 min-w-0 flex-1 cursor-text items-center justify-center rounded-xl transition-colors ${available ? "bg-[#E3F4A6] dark:bg-lime-300/20" : "bg-black/5 dark:bg-white/5"}`}>
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            enterKeyHint="done"
            placeholder="0"
            aria-label={`Jumlah pack ${name}`}
            value={value === 0 ? "" : String(value)}
            onChange={(event) => {
              const digits = event.target.value.replace(/\D/g, "").slice(0, 3);
              onChange(digits === "" ? 0 : Number(digits));
            }}
            onFocus={(event) => event.currentTarget.select()}
            className="w-full min-w-0 bg-transparent text-center font-mono text-2xl font-semibold tabular-nums text-[#14261C] outline-none placeholder:text-[#B9A78A] dark:text-white dark:placeholder:text-slate-600"
          />
        </label>

        <button type="button" onClick={() => onChange(value + 1)} aria-label={`Tambah ${name}`} className={`${STEP_BUTTON} bg-emerald-600 text-white`}>
          +
        </button>
      </div>
    </div>
  );
}
