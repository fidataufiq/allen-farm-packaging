import type { GreenhouseType } from "@/types/greenhouse";
import { CATEGORY_STYLES } from "./categoryStyles";
import GreenhouseChip from "./GreenhouseChip";

type SectorCardProps = {
  sector: string;
  greenhouses: string[];
  type: GreenhouseType;
  isOpen: boolean;
  selected: string[];
  onToggleOpen: () => void;
  onSelectAll: () => void;
  onToggleGreenhouse: (greenhouse: string) => void;
};

export default function SectorCard({ sector, greenhouses, type, isOpen, selected, onToggleOpen, onSelectAll, onToggleGreenhouse }: SectorCardProps) {
  const accent = CATEGORY_STYLES[type];
  const selectedInSector = greenhouses.filter((item) => selected.includes(item)).length;
  const allSelected = greenhouses.length > 0 && selectedInSector === greenhouses.length;
  const progress = greenhouses.length > 0 ? (selectedInSector / greenhouses.length) * 100 : 0;

  return (
    <div className="overflow-hidden rounded-[24px] border border-white/90 bg-white/75 shadow-[0_12px_35px_rgba(35,66,43,0.07)] ring-1 ring-[#DCE8DC]/70 backdrop-blur-xl dark:border-white/5 dark:bg-slate-900/70 dark:shadow-none dark:ring-slate-800">
      <button
        type="button"
        onClick={onToggleOpen}
        aria-expanded={isOpen}
        className="flex min-h-[66px] w-full items-center gap-3 px-3 py-3 text-left transition hover:bg-white/80 active:bg-[#F0F6EF] dark:hover:bg-slate-800/60 dark:active:bg-slate-800 sm:px-4"
      >
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-base font-black ${accent.soft} ${accent.text}`}>{sector}</div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="text-sm font-extrabold text-[#24372A] dark:text-slate-100">Sektor {sector}</p>
            {selectedInSector > 0 && <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${accent.soft} ${accent.text}`}>Aktif</span>}
          </div>
          <div className="mt-1.5 flex items-center gap-2">
            <p className="shrink-0 text-[11px] text-slate-500 dark:text-slate-400">
              {selectedInSector}/{greenhouses.length} dipilih
            </p>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className={`h-full rounded-full transition-all duration-300 ${accent.bar}`} style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F1F5F0] text-lg font-semibold text-[#68806E] dark:bg-slate-800 dark:text-slate-400">{isOpen ? "−" : "+"}</span>
      </button>

      {isOpen && (
        <div className="border-t border-[#EEF2EC] bg-gradient-to-b from-white/80 to-[#F5F8F3]/90 px-3 pb-4 pt-3 dark:border-slate-800 dark:from-slate-900/60 dark:to-slate-900/90 sm:px-4 sm:pb-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-[#718174] dark:text-slate-400">Pilih lokasi yang dipanen</p>
            <button
              type="button"
              onClick={onSelectAll}
              className={`shrink-0 rounded-lg px-3 py-2 text-[11px] font-extrabold transition active:scale-95 ${allSelected ? "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300" : `${accent.soft} ${accent.text}`}`}
            >
              {allSelected ? "Kosongkan sektor" : "Pilih semua"}
            </button>
          </div>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
            {greenhouses.map((greenhouse) => (
              <GreenhouseChip key={greenhouse} name={greenhouse} type={type} selected={selected.includes(greenhouse)} onClick={() => onToggleGreenhouse(greenhouse)} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
