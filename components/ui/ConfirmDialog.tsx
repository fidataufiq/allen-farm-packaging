"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  description: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
      <path d="M10 11v6M14 11v6" />
    </svg>
  );
}

export default function ConfirmDialog({ open, title, description, confirmLabel, cancelLabel = "Batal", onConfirm, onCancel }: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  // showModal() memakai "top layer" browser: selalu di atas elemen lain,
  // fokus terkunci di dalam dialog, dan tombol Esc menutupnya.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      role="alertdialog"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onCancel}
      // Ketuk area gelap di luar panel = batal
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
      className="mx-auto mb-[max(0.75rem,env(safe-area-inset-bottom))] mt-auto w-[calc(100%-1.5rem)] max-w-sm translate-y-4 border-0 bg-transparent p-0 text-inherit opacity-0 transition-[opacity,transform] duration-200 ease-out backdrop:bg-[#0E1511]/55 open:translate-y-0 open:opacity-100 starting:open:translate-y-4 starting:open:opacity-0 motion-reduce:transition-none sm:my-auto"
    >
      <div className="rounded-[24px] border border-white/90 bg-white p-5 shadow-[0_24px_60px_rgba(20,48,29,0.25)] dark:border-white/10 dark:bg-[#111A15] dark:shadow-black/50">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300">
            <TrashIcon />
          </span>
          <div className="min-w-0">
            <h2 id={titleId} className="text-lg font-black leading-tight tracking-[-0.02em] text-[#17251D] dark:text-white">
              {title}
            </h2>
            <p id={descriptionId} className="mt-1 text-sm leading-5 text-slate-500 dark:text-slate-400">
              {description}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2">
          {/* Batal ada di urutan pertama: itulah yang langsung terpilih saat dialog terbuka */}
          <button
            type="button"
            autoFocus
            onClick={onCancel}
            className="min-h-12 rounded-xl bg-[#EAF4EC] px-4 text-sm font-extrabold text-[#236942] transition hover:bg-[#DDEEE1] active:scale-95 dark:bg-white/10 dark:text-slate-100 dark:hover:bg-white/15"
          >
            {cancelLabel}
          </button>
          <button type="button" onClick={onConfirm} className="min-h-12 rounded-xl bg-rose-600 px-4 text-sm font-extrabold text-white transition hover:bg-rose-700 active:scale-95">
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
