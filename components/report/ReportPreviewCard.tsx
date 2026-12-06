import { REPORT_PREVIEW_ID } from "@/lib/dom";
import CopyButton from "./CopyButton";

type ReportPreviewCardProps = {
  report: string;
  hasSelection: boolean;
  copied: boolean;
  onCopy: () => void;
};

export default function ReportPreviewCard({ report, hasSelection, copied, onCopy }: ReportPreviewCardProps) {
  return (
    <section
      id={REPORT_PREVIEW_ID}
      className="mb-5 scroll-mt-20 overflow-hidden rounded-[24px] border border-white/90 bg-white/75 shadow-[0_12px_35px_rgba(35,66,43,0.07)] ring-1 ring-[#DCE8DC]/70 backdrop-blur-xl dark:border-white/5 dark:bg-slate-900/70 dark:shadow-none dark:ring-slate-800"
    >
      <div className="border-b border-[#EDF1EB] px-4 py-4 dark:border-slate-800">
        <p className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Preview laporan</p>
        <h3 className="mt-0.5 text-base font-black">Laporan WhatsApp</h3>
      </div>

      <div className="bg-[#F0F3F0] p-3.5 dark:bg-[#0B141A]">
        <div className="ml-auto max-w-[96%] rounded-[16px] rounded-tr-[5px] border border-[#E8ECE7] bg-white p-4 shadow-[0_2px_8px_rgba(20,40,25,0.04)] dark:border-transparent dark:bg-[#005C4B] dark:shadow-none">
          {hasSelection ? (
            <p className="whitespace-pre-line break-words text-sm leading-6 text-slate-700 dark:text-slate-100">{report}</p>
          ) : (
            <div className="py-2 text-center">
              <p className="text-sm font-bold text-slate-500 dark:text-emerald-100/80">Belum ada pilihan</p>
              <p className="mt-1 text-xs text-slate-400 dark:text-emerald-100/60">Pilih greenhouse untuk membuat laporan.</p>
            </div>
          )}
          <p className="mt-2 text-right text-[10px] text-slate-300 dark:text-emerald-200/60">siap dikirim</p>
        </div>
      </div>

      <div className="p-3 sm:hidden">
        <CopyButton variant="block" copied={copied} disabled={!hasSelection} onClick={onCopy} />
      </div>
    </section>
  );
}
