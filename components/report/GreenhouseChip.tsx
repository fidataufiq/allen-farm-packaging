import { kangkungOnlyGreenhouses } from "@/data/greenhouses";
import type { GreenhouseType } from "@/types/greenhouse";
import { CATEGORY_STYLES } from "./categoryStyles";

type GreenhouseChipProps = {
  name: string;
  type: GreenhouseType;
  selected: boolean;
  onClick: () => void;
};

export default function GreenhouseChip({ name, type, selected, onClick }: GreenhouseChipProps) {
  const accent = CATEGORY_STYLES[type];
  const isKangkung = kangkungOnlyGreenhouses.includes(name);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-[12px] px-1.5 py-2.5 text-xs font-extrabold transition duration-200 active:scale-[0.97] ${
        selected
          ? `${accent.selected} text-white shadow-sm ring-1 ${accent.ring}`
          : isKangkung
            ? "bg-lime-50 text-[#405347] ring-1 ring-lime-300 hover:bg-lime-100 dark:bg-lime-500/10 dark:text-slate-200 dark:ring-lime-500/30 dark:hover:bg-lime-500/20"
            : "bg-white text-[#405347] ring-1 ring-[#E1E9E0] hover:bg-[#F2F7F1] dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700 dark:hover:bg-slate-700"
      }`}
    >
      <span>
        {name}
        {selected && <span className="ml-1 text-[10px]">✓</span>}
      </span>
      {isKangkung && <span className={`text-[9px] font-bold leading-none ${selected ? "text-white/85" : "text-lime-700 dark:text-lime-300"}`}>🥬 Kangkung</span>}
    </button>
  );
}
