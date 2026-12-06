import CopyButton from "./CopyButton";

type CopyCardProps = {
  copied: boolean;
  disabled: boolean;
  onCopy: () => void;
};

export default function CopyCard({ copied, disabled, onCopy }: CopyCardProps) {
  return (
    <section className="hidden rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:shadow-none dark:ring-slate-800 sm:block">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-black text-slate-900 dark:text-white">Laporan sudah sesuai?</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Salin lalu tempel ke grup WhatsApp packaging.</p>
        </div>
        <CopyButton variant="inline" copied={copied} disabled={disabled} onClick={onCopy} />
      </div>
    </section>
  );
}
