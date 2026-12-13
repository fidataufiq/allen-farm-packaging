type ModeSwitchProps = {
  includeEmpty: boolean;
  onChange: (includeEmpty: boolean) => void;
  className?: string;
};

const OPTIONS = [
  { value: true, label: "Sertakan kosong" },
  { value: false, label: "Tanpa kosong" },
] as const;

export default function ModeSwitch({ includeEmpty, onChange, className = "" }: ModeSwitchProps) {
  return (
    <div role="radiogroup" aria-label="Isi pesan" className={`grid grid-cols-2 gap-1 rounded-xl bg-[#E9EFE6] p-1 dark:bg-white/10 ${className}`}>
      {OPTIONS.map((option) => {
        const active = includeEmpty === option.value;

        return (
          <button
            key={option.label}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option.value)}
            className={`min-h-11 rounded-lg px-2 text-sm font-extrabold transition active:scale-[0.98] ${active ? "bg-white text-[#14261C] shadow-sm dark:bg-emerald-600 dark:text-white" : "text-[#4F6055] dark:text-slate-300"}`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
