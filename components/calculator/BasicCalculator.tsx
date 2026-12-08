"use client";

import { useState } from "react";
import { BackspaceIcon, KEY_BASE } from "@/components/calculator/shared";
import { CALC_KEYS, INITIAL_STATE, formatExpression, pressCalcKey, previewOf, type CalcKey } from "@/lib/calc";

const OPERATORS: readonly CalcKey[] = ["+", "−", "×", "÷"];

const ARIA_LABELS: Partial<Record<CalcKey, string>> = {
  C: "Hapus semua",
  back: "Hapus satu karakter",
  "(": "Kurung buka",
  ")": "Kurung tutup",
  "%": "Persen",
  "÷": "Bagi",
  "×": "Kali",
  "−": "Kurang",
  "+": "Tambah",
  ",": "Koma",
  "=": "Sama dengan",
};

function keyStyle(key: CalcKey) {
  if (key === "C" || key === "back") return "bg-[#F2C14E] text-[#14261C] dark:bg-amber-500";
  if (key === "=") return "bg-emerald-600 text-white";
  if (OPERATORS.includes(key)) return "bg-[#EAF4EC] dark:bg-emerald-500/15";
  if (key === "(" || key === ")" || key === "%") return "bg-[#F1F4EE] dark:bg-white/10";
  return "bg-white dark:bg-[#111A15]";
}

export default function BasicCalculator() {
  const [state, setState] = useState(INITIAL_STATE);

  const shown = state.error ? "Error" : state.expr === "" ? "0" : formatExpression(state.expr);
  const preview = previewOf(state);
  const isResult = state.evaluated && !state.error;

  // Semakin panjang rumus, semakin kecil hurufnya
  const sizeClass = shown.length <= 9 ? "text-5xl" : shown.length <= 12 ? "text-4xl" : shown.length <= 16 ? "text-3xl" : shown.length <= 24 ? "text-2xl" : "text-xl";

  return (
    <div className="flex flex-1 flex-col gap-3">
      <section className="overflow-hidden rounded-2xl border-2 border-[#14261C] bg-white dark:border-white/20 dark:bg-[#111A15]">
        {/* Strip judul */}
        <div className="flex items-center justify-between bg-[#14261C] px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F7F2] dark:bg-emerald-800">
          <span>Kalkulator</span>
          <span aria-hidden="true">( ) + − × ÷</span>
        </div>

        {/* Layar */}
        <div aria-live="polite" className="px-4 pb-3 pt-3 text-right font-mono tabular-nums">
          <p className="h-6 truncate text-base text-[#4F6055] dark:text-slate-400">{(state.error ?? state.history) || "\u00A0"}</p>

          <p className={`mt-1 break-all font-semibold leading-tight ${sizeClass} ${state.error ? "text-rose-600 dark:text-rose-400" : state.expr === "" ? "text-[#B9C4B2] dark:text-slate-600" : ""}`}>
            {isResult ? <span className="rounded-sm bg-[linear-gradient(transparent_58%,#D9F07A_58%)] px-1 text-[#14261C] dark:bg-[linear-gradient(transparent_58%,rgba(190,242,100,0.3)_58%)] dark:text-lime-100">{shown}</span> : shown}
          </p>

          <p className="mt-1 h-7 truncate text-lg text-emerald-800 dark:text-emerald-300">{preview ? `= ${preview}` : "\u00A0"}</p>
        </div>
      </section>

      {/* Papan angka: menempel di bawah, tingginya menyesuaikan sisa layar */}
      <div role="group" aria-label="Papan angka" className="mt-auto grid min-h-[316px] max-h-[500px] flex-1 grid-cols-4 grid-rows-6 gap-2">
        {CALC_KEYS.map((key) => (
          <button key={key} type="button" onClick={() => setState((current) => pressCalcKey(current, key))} aria-label={ARIA_LABELS[key] ?? key} className={`${KEY_BASE} ${keyStyle(key)} ${key === "=" ? "col-span-4" : ""}`}>
            {key === "back" ? <BackspaceIcon /> : key}
          </button>
        ))}
      </div>
    </div>
  );
}
