"use client";

import { useState } from "react";
import SubPage from "@/components/layout/SubPage";
import CopyButton from "@/components/report/CopyButton";
import StickyActionBar from "@/components/report/StickyActionBar";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { useVegetableList } from "@/hooks/useVegetableList";
import { REPORT_PREVIEW_ID, scrollToReportPreview } from "@/lib/dom";
import CrateMascot from "./CrateMascot";
import GroupSection from "./GroupSection";
import ModeSwitch from "./ModeSwitch";

const TOTAL_SPROUTS = 5;

type SummaryProps = {
  available: number;
  empty: number;
  totalPacks: number;
  minAvailable: number;
  copied: boolean;
  onReset: () => void;
};

function captionFor(available: number, empty: number, minAvailable: number) {
  if (available === 0) return `Peti masih tidur… isi minimal ${minAvailable} sayur dulu.`;
  if (available < minAvailable) return `Tambah ${minAvailable - available} sayur lagi ya.`;
  if (empty === 0) return "Semua sayur ada. Mantap!";
  return `${available} sayur siap ditawarkan.`;
}

// Kartu hijau tua yang sama dengan kartu ringkasan di beranda, ditambah peti sayur yang bereaksi pada stok
function Summary({ available, empty, totalPacks, minAvailable, copied, onReset }: SummaryProps) {
  const filled = available === 0 ? 0 : Math.max(1, Math.round((available / (available + empty)) * TOTAL_SPROUTS));

  return (
    <section className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[radial-gradient(ellipse_at_top_right,rgba(120,183,133,0.28),transparent_42%),linear-gradient(135deg,#102D22_0%,#174C35_52%,#0E3024_100%)] p-4 text-white shadow-[0_18px_40px_rgba(19,62,39,0.22)] ring-1 ring-[#3F7754]/25 dark:shadow-none sm:p-5">
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#B5C9BB]">Total pack tersedia</p>
          <p className="mt-0.5 text-3xl font-extrabold leading-none tracking-tight">
            {totalPacks} <span className="text-xs font-medium text-[#C5D6CA]">pack</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs font-extrabold">
            <span className="rounded-xl border border-emerald-300/15 bg-emerald-300/10 px-3 py-2 text-emerald-200">Ada {available}</span>
            <span className="rounded-xl border border-amber-300/15 bg-amber-300/10 px-3 py-2 text-amber-200">Kosong {empty}</span>
          </div>
        </div>

        <CrateMascot filled={filled} happy={copied} className="-mr-1 w-28 shrink-0 sm:w-32" />
      </div>

      <div className="mt-3 flex min-h-11 items-center justify-between gap-3 border-t border-white/10 pt-3">
        <p aria-live="polite" className="text-sm font-semibold text-lime-200">
          {captionFor(available, empty, minAvailable)}
        </p>

        {/* Gaya sama dengan tombol Reset di beranda; muncul hanya bila ada isian */}
        {totalPacks > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="min-h-11 shrink-0 rounded-xl border border-rose-100 bg-rose-50 px-4 text-xs font-bold text-rose-600 transition hover:bg-rose-100 active:scale-95 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20"
          >
            Reset
          </button>
        )}
      </div>
    </section>
  );
}

type PreviewProps = {
  message: string;
  includeEmpty: boolean;
  onModeChange: (includeEmpty: boolean) => void;
  ready: boolean;
  minAvailable: number;
};

// Pratinjau pesan, termasuk teks tebal seperti di WhatsApp. Pilihan isi pesan ada di sini.
function Preview({ message, includeEmpty, onModeChange, ready, minAvailable }: PreviewProps) {
  return (
    <section
      id={REPORT_PREVIEW_ID}
      className="scroll-mt-20 overflow-hidden rounded-[24px] border border-white/90 bg-white/75 shadow-[0_12px_35px_rgba(35,66,43,0.07)] ring-1 ring-[#DCE8DC]/70 backdrop-blur-xl dark:border-white/5 dark:bg-slate-900/70 dark:shadow-none dark:ring-slate-800"
    >
      <div className="border-b border-[#EDF1EB] px-4 py-4 dark:border-slate-800">
        <p className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Preview pesan</p>
        <h3 className="mt-0.5 text-base font-black">List sayur WhatsApp</h3>

        <ModeSwitch includeEmpty={includeEmpty} onChange={onModeChange} className="mt-3" />
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{includeEmpty ? "Sayur kosong ikut ditulis tebal." : "Sayur kosong tidak ikut dikirim."}</p>
      </div>

      <div className="bg-[#F0F3F0] p-3.5 dark:bg-[#0B141A]">
        <div className="ml-auto max-w-[96%] rounded-[16px] rounded-tr-[5px] border border-[#E8ECE7] bg-white p-4 shadow-[0_2px_8px_rgba(20,40,25,0.04)] dark:border-transparent dark:bg-[#005C4B] dark:shadow-none">
          {ready && message ? (
            <div className="text-sm leading-6 text-slate-700 dark:text-slate-100">
              {message.split("\n").map((line, index) => {
                if (line === "") return <div key={index} className="h-3" />;

                const bold = line.startsWith("*") && line.endsWith("*");
                return (
                  <p key={index} className={bold ? "font-bold" : undefined}>
                    {bold ? line.slice(1, -1) : line}
                  </p>
                );
              })}
            </div>
          ) : (
            <div className="py-2 text-center">
              <p className="text-sm font-bold text-slate-500 dark:text-emerald-100/80">Belum bisa disalin</p>
              <p className="mt-1 text-xs text-slate-400 dark:text-emerald-100/60">Isi minimal {minAvailable} sayur dulu supaya pesan siap dikirim.</p>
            </div>
          )}
          <p className="mt-2 text-right text-[10px] text-slate-300 dark:text-emerald-200/60">siap dikirim</p>
        </div>
      </div>
    </section>
  );
}

export default function VegetableList() {
  const list = useVegetableList();
  const [confirmingReset, setConfirmingReset] = useState(false);

  const copyLabels = { label: "Salin list sayur", copiedLabel: "✓ List tersalin", emptyLabel: `Isi minimal ${list.minAvailable} sayur dulu` };

  function confirmReset() {
    list.resetAll();
    setConfirmingReset(false);
  }

  return (
    <SubPage
      eyebrow="Untuk pelanggan"
      title="List Sayur"
      bottomBar={<StickyActionBar total={list.summary.available} copied={list.copied} disabled={!list.canCopy} copyLabels={copyLabels} onPreview={scrollToReportPreview} onCopy={list.copyMessage} />}
    >
      <Summary available={list.summary.available} empty={list.summary.empty} totalPacks={list.summary.totalPacks} minAvailable={list.minAvailable} copied={list.copied} onReset={() => setConfirmingReset(true)} />

      {list.groups.map((group) => (
        <GroupSection key={group.title} group={group} counts={list.counts} onChange={list.setQuantity} />
      ))}

      <Preview message={list.message} includeEmpty={list.includeEmpty} onModeChange={list.setIncludeEmpty} ready={list.canCopy} minAvailable={list.minAvailable} />

      {/* Desktop: kartu aksi di bawah preview */}
      <section className="hidden rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:shadow-none dark:ring-slate-800 sm:block">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-black text-slate-900 dark:text-white">List sudah sesuai?</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Salin lalu tempel ke WhatsApp pelanggan.</p>
          </div>
          <CopyButton variant="inline" copied={list.copied} disabled={!list.canCopy} onClick={list.copyMessage} {...copyLabels} />
        </div>
      </section>

      {/* Mobile: ruang kosong supaya konten terakhir tidak tertutup bar bawah */}
      <div aria-hidden="true" className="h-24 sm:hidden" />

      <ConfirmDialog
        open={confirmingReset}
        title="Kosongkan semua jumlah?"
        description={`${list.summary.available} sayur dengan total ${list.summary.totalPacks} pack akan kembali ke 0 (kosong). Tindakan ini tidak bisa dibatalkan.`}
        confirmLabel="Ya, kosongkan"
        onConfirm={confirmReset}
        onCancel={() => setConfirmingReset(false)}
      />
    </SubPage>
  );
}
