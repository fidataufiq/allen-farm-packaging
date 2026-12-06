import { GREENHOUSE_TYPES, type GreenhouseType, type Selection } from "@/types/greenhouse";
import { CATEGORY_STYLES } from "./categoryStyles";

type SelectionSummaryProps = {
  sorted: Selection;
  counts: Record<GreenhouseType, number>;
  total: number;
  onRemove: (greenhouse: string, type: GreenhouseType) => void;
  onPreview: () => void;
};

export default function SelectionSummary({ sorted, counts, total, onRemove, onPreview }: SelectionSummaryProps) {
  return (
    <section className="mb-5 relative overflow-hidden rounded-[26px] border border-white/10 bg-[radial-gradient(ellipse_at_top_right,rgba(120,183,133,0.28),transparent_42%),linear-gradient(135deg,#102D22_0%,#174C35_52%,#0E3024_100%)] p-4 text-white shadow-[0_18px_40px_rgba(19,62,39,0.22)] ring-1 ring-[#3F7754]/25 dark:shadow-none sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#B5C9BB]">Total lokasi dipilih</p>
          <p className="mt-0.5 text-xl font-extrabold tracking-tight">
            {total} <span className="text-xs font-medium text-[#C5D6CA]">greenhouse</span>
          </p>
        </div>
        <div className="flex gap-2 text-xs font-extrabold">
          {GREENHOUSE_TYPES.map((type) => (
            <span key={type} className={`rounded-xl border px-3 py-2 ${CATEGORY_STYLES[type].summaryBadge}`}>
              {CATEGORY_STYLES[type].letter} {counts[type]}
            </span>
          ))}
        </div>
      </div>

      {total > 0 && (
        <div className="mt-3 border-t border-white/10 pt-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="text-[10px] font-bold text-slate-400">Lokasi terpilih · ketuk × untuk menghapus</p>
            <button type="button" onClick={onPreview} className="shrink-0 text-[10px] font-extrabold text-emerald-300">
              Preview ↓
            </button>
          </div>
          <div className="flex flex-wrap gap-2 min-w-0">
            {GREENHOUSE_TYPES.flatMap((type) =>
              sorted[type].map((greenhouse) => (
                <button
                  key={`${type}-${greenhouse}`}
                  type="button"
                  onClick={() => onRemove(greenhouse, type)}
                  className={`flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-bold ${CATEGORY_STYLES[type].summaryChip}`}
                >
                  {CATEGORY_STYLES[type].letter} {greenhouse} <span>×</span>
                </button>
              )),
            )}
          </div>
        </div>
      )}
    </section>
  );
}
