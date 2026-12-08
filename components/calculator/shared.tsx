// Tombol bergaya tombol fisik: bayangan keras yang menekan ke dalam saat diketuk
export const KEY_BASE =
  "flex touch-manipulation select-none items-center justify-center rounded-xl border-2 border-[#14261C] font-mono text-2xl font-semibold shadow-[0_3px_0_#14261C] transition-[transform,box-shadow] active:translate-y-[3px] active:shadow-none disabled:pointer-events-none disabled:opacity-35 disabled:shadow-none dark:border-white/30 dark:shadow-[0_3px_0_rgba(255,255,255,0.3)]";

export function BackspaceIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-6 w-6">
      <path d="M21 5H9l-6 7 6 7h12z" />
      <path d="m13 9 4 6M17 9l-4 6" />
    </svg>
  );
}
