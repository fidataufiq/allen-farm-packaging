"use client";

import { useState } from "react";
import { applyKey, KEYS, type Field, type Key } from "@/lib/keypad";
import { calculatePacks, parseDecimal } from "@/lib/pack";

const PACK_GRAMS = [250, 300];

const formatNumber = (value: number) => new Intl.NumberFormat("id-ID").format(value);

const FIELD_ACTIVE = "border-emerald-600 bg-white ring-4 ring-emerald-600/15 dark:bg-[#0B1210]";

// Tombol bergaya tombol fisik: bayangan keras yang menekan ke dalam saat diketuk
const KEY_BASE =
  "flex touch-manipulation select-none items-center justify-center rounded-xl border-2 border-[#14261C] font-mono text-2xl font-semibold shadow-[0_3px_0_#14261C] transition-[transform,box-shadow] active:translate-y-[3px] active:shadow-none disabled:pointer-events-none disabled:opacity-35 disabled:shadow-none dark:border-white/30 dark:shadow-[0_3px_0_rgba(255,255,255,0.3)]";

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

function BackspaceIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-6 w-6">
      <path d="M21 5H9l-6 7 6 7h12z" />
      <path d="m13 9 4 6M17 9l-4 6" />
    </svg>
  );
}

function leftoverText(leftoverGram: number) {
  return leftoverGram > 0 ? `sisa ${formatNumber(leftoverGram)} g` : "pas, tanpa sisa";
}

// Angka hasil dengan stabilo hijau limau di belakangnya
function PackNumber({ value }: { value: number | null }) {
  return (
    <p className="shrink-0 whitespace-nowrap font-mono text-4xl font-semibold leading-none tabular-nums sm:text-5xl">
      <span className="rounded-sm bg-[linear-gradient(transparent_58%,#D9F07A_58%)] px-1 text-[#14261C] dark:bg-[linear-gradient(transparent_58%,rgba(190,242,100,0.3)_58%)] dark:text-lime-100">
        {value === null ? "–" : formatNumber(value)}
      </span>
      <span className="ml-1.5 font-sans text-base font-bold text-[#4F6055] dark:text-slate-400">pack</span>
    </p>
  );
}

function ResultRow({ totalKg, packGram }: { totalKg: number; packGram: number }) {
  const hasTotal = totalKg > 0;
  const { packs, leftoverGram } = calculatePacks(totalKg, packGram);

  return (
    <div className="flex items-center justify-between gap-3 px-4 py-2">
      <div className="min-w-0">
        <p className="text-base font-bold">Pack {formatNumber(packGram)} g</p>
        <p className="mt-0.5 text-sm text-[#4F6055] dark:text-slate-400">{hasTotal ? leftoverText(leftoverGram) : "—"}</p>
      </div>
      <PackNumber value={hasTotal ? packs : null} />
    </div>
  );
}

export default function PackCalculator() {
  const [kgValue, setKgValue] = useState("");
  const [customValue, setCustomValue] = useState("");
  const [showCustom, setShowCustom] = useState(false);
  const [active, setActive] = useState<Field>("kg");

  const kg = parseDecimal(kgValue);
  const customGram = parseDecimal(customValue);
  const hasTotal = kg > 0;
  const totalGram = Math.round(kg * 1000);
  const custom = hasTotal && customGram > 0 ? calculatePacks(kg, customGram) : null;

  function pressKey(key: Key) {
    if (active === "kg") {
      setKgValue((current) => applyKey(current, key, "kg"));
    } else {
      setCustomValue((current) => applyKey(current, key, "custom"));
    }
  }

  function openCustom() {
    setShowCustom(true);
    setActive("custom");
  }

  function removeCustom() {
    setShowCustom(false);
    setCustomValue("");
    setActive("kg");
  }

  return (
    <div className="flex flex-1 flex-col gap-3">
      <section className="overflow-hidden rounded-2xl border-2 border-[#14261C] bg-white dark:border-white/20 dark:bg-[#111A15]">
        {/* Strip judul */}
        <div className="flex items-center justify-between bg-[#14261C] px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F7F2] dark:bg-emerald-800">
          <span>Kalkulator pack</span>
          <span aria-hidden="true">kg → pack</span>
        </div>

        {/* Input berat */}
        <div className="px-4 pb-3 pt-2.5">
          <p className="mb-1.5 text-sm font-bold">Berat panen</p>
          <div className="flex items-stretch gap-2">
            <button
              type="button"
              onClick={() => setActive("kg")}
              aria-pressed={active === "kg"}
              aria-label="Isi berat panen"
              className={`flex min-h-14 min-w-0 flex-1 items-center gap-2 overflow-hidden rounded-xl border-2 px-4 text-left font-mono tabular-nums transition ${
                active === "kg" ? FIELD_ACTIVE : "border-[#D5DDCF] bg-[#F4F7F2] dark:border-white/15 dark:bg-white/5"
              }`}
            >
              <span className={`text-3xl font-semibold ${kgValue ? "" : "text-[#B9C4B2] dark:text-slate-600"}`}>{kgValue || "0"}</span>
              {active === "kg" && <span aria-hidden="true" className="h-7 w-0.5 animate-pulse bg-emerald-600" />}
              <span className="text-lg font-semibold text-[#4F6055] dark:text-slate-400">kg</span>
              {hasTotal && <span className="ml-auto whitespace-nowrap text-sm text-[#4F6055] dark:text-slate-400">= {formatNumber(totalGram)} g</span>}
            </button>

            <button
              type="button"
              onClick={() => setKgValue("")}
              disabled={!kgValue}
              aria-label="Hapus berat panen"
              className="flex w-14 shrink-0 items-center justify-center rounded-xl border-2 border-[#D5DDCF] text-[#4F6055] transition active:bg-black/5 disabled:opacity-35 dark:border-white/15 dark:text-slate-400 dark:active:bg-white/10"
            >
              <XIcon />
            </button>
          </div>
        </div>

        {/* Hasil */}
        <div aria-live="polite" className="divide-y divide-dashed divide-[#B9C4B2] border-t-2 border-[#14261C] bg-[#EAF4EC] dark:divide-white/15 dark:border-white/20 dark:bg-emerald-500/10">
          {PACK_GRAMS.map((gram) => (
            <ResultRow key={gram} totalKg={kg} packGram={gram} />
          ))}

          {/* Gramasi lain (opsional) */}
          {showCustom ? (
            <div className="px-4 py-2">
              <div className="flex items-center gap-2">
                <span className="text-base font-bold">Pack</span>
                <button
                  type="button"
                  onClick={() => setActive("custom")}
                  aria-pressed={active === "custom"}
                  aria-label="Isi gramasi pack"
                  className={`flex min-h-12 min-w-24 items-center justify-center gap-1 rounded-lg border-2 px-3 py-2 font-mono tabular-nums transition ${
                    active === "custom" ? FIELD_ACTIVE : "border-[#B9C4B2] bg-white/70 dark:border-white/20 dark:bg-white/5"
                  }`}
                >
                  <span className={`text-xl font-semibold ${customValue ? "" : "text-[#B9C4B2] dark:text-slate-600"}`}>{customValue || "0"}</span>
                  {active === "custom" && <span aria-hidden="true" className="h-5 w-0.5 animate-pulse bg-emerald-600" />}
                  <span className="text-sm font-semibold text-[#4F6055] dark:text-slate-400">g</span>
                </button>
                <button
                  type="button"
                  onClick={removeCustom}
                  aria-label="Hapus gramasi lain"
                  className="flex h-12 w-12 items-center justify-center rounded-lg text-[#4F6055] transition active:bg-black/5 dark:text-slate-400 dark:active:bg-white/10"
                >
                  <XIcon />
                </button>
              </div>
              <div className="mt-1 flex items-center justify-between gap-3">
                <p className="text-sm text-[#4F6055] dark:text-slate-400">{custom ? leftoverText(custom.leftoverGram) : "—"}</p>
                <PackNumber value={custom ? custom.packs : null} />
              </div>
            </div>
          ) : (
            <button type="button" onClick={openCustom} className="flex min-h-12 w-full items-center gap-3 px-4 py-2 text-left text-sm font-bold text-[#278052] transition active:bg-black/5 dark:text-emerald-400 dark:active:bg-white/10">
              <span className="flex h-6 w-6 items-center justify-center rounded-md border-2 border-current font-mono text-base leading-none">+</span>
              Gramasi lain
            </button>
          )}
        </div>
      </section>

      {/* Papan angka: menempel di bawah, tingginya menyesuaikan sisa layar */}
      <div role="group" aria-label="Papan angka" className="mt-auto grid min-h-[222px] max-h-[400px] flex-1 grid-cols-3 grid-rows-4 gap-2.5">
        {KEYS.map((key) => {
          const isBack = key === "back";
          const disabled = key === "," && active === "custom";

          return (
            <button
              key={key}
              type="button"
              onClick={() => pressKey(key)}
              disabled={disabled}
              aria-label={isBack ? "Hapus satu angka" : key === "," ? "Koma" : key}
              className={`${KEY_BASE} ${isBack ? "bg-[#F2C14E] text-[#14261C] dark:bg-amber-500" : "bg-white dark:bg-[#111A15]"}`}
            >
              {isBack ? <BackspaceIcon /> : key}
            </button>
          );
        })}
      </div>
    </div>
  );
}
