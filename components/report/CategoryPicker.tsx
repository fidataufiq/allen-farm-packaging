import { GREENHOUSE_TYPES, type GreenhouseType } from "@/types/greenhouse";
import { CATEGORY_STYLES } from "./categoryStyles";

type CategoryPickerProps = {
  active: GreenhouseType;
  counts: Record<GreenhouseType, number>;
  allOpen: boolean;
  onChange: (type: GreenhouseType) => void;
  onToggleAll: () => void;
};

export default function CategoryPicker({ active, counts, allOpen, onChange, onToggleAll }: CategoryPickerProps) {
  return (
    <section className="mb-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-extrabold tracking-tight text-[#24372A] dark:text-slate-100">Pilih jenis greenhouse</h3>
          <p className="mt-1 text-[11px] text-[#718174] dark:text-slate-400">Ketuk salah satu kategori untuk melihat lokasinya.</p>
        </div>
        <button type="button" onClick={onToggleAll} className="shrink-0 text-[11px] font-bold text-slate-500 underline underline-offset-2 dark:text-slate-400">
          {allOpen ? "Tutup semua" : "Buka semua"}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {GREENHOUSE_TYPES.map((type) => {
          const style = CATEGORY_STYLES[type];
          const isActive = active === type;

          return (
            <button
              key={type}
              type="button"
              onClick={() => onChange(type)}
              aria-pressed={isActive}
              className={`group relative flex min-h-[104px] flex-col justify-between overflow-hidden rounded-2xl border p-3.5 text-left transition duration-200 active:scale-[0.98] ${isActive ? style.tabActive : style.tabIdle}`}
            >
              <span className="flex w-full items-start justify-between gap-2">
                <span className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-black ${isActive ? style.letterActive : style.letterIdle}`}>{style.letter}</span>
                <span className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[10px] font-black ${isActive ? style.countActive : style.countIdle}`}>{counts[type]}</span>
              </span>
              <span className="mt-3 block">
                <span className="flex items-center gap-1.5 text-xs font-extrabold">
                  {style.label}
                  {isActive && (
                    <span className={style.checkColor} aria-hidden="true">
                      ✓
                    </span>
                  )}
                </span>
                <span className={`mt-1 block text-[10px] ${isActive ? style.hintActive : "text-slate-500 dark:text-slate-400"}`}>{isActive ? "Sedang dipilih" : "Ketuk untuk memilih"}</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
