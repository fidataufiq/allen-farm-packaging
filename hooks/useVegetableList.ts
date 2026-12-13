import { useState } from "react";
import { VEGETABLE_GROUPS } from "@/data/vegetables";
import { getLocalDateString } from "@/lib/date";
import { buildVegetableMessage, summarize, type Counts } from "@/lib/vegetables";
import { useLocalStorageState } from "./useLocalStorageState";

type Stored = {
  date: string; // tanggal isian terakhir
  counts: Counts;
  includeEmpty: boolean;
};

// List baru boleh disalin bila minimal sekian sayur ada isinya. Ubah ke 2 bila perlu.
export const MIN_AVAILABLE = 1;

const STORAGE_KEY = "vegetable-list";
const FALLBACK: Stored = { date: "", counts: {}, includeEmpty: true };
const EMPTY_COUNTS: Counts = {};
const MAX_QUANTITY = 999;

export function useVegetableList() {
  const [stored, updateStored] = useLocalStorageState<Stored>(STORAGE_KEY, FALLBACK);
  const [copied, setCopied] = useState(false);

  // Jumlah hanya berlaku di hari yang sama, supaya list kemarin tidak ikut terkirim.
  // Pilihan "sertakan kosong" tetap diingat.
  const counts = stored.date === getLocalDateString() ? stored.counts : EMPTY_COUNTS;
  const message = buildVegetableMessage(VEGETABLE_GROUPS, counts, stored.includeEmpty);
  const summary = summarize(VEGETABLE_GROUPS, counts);

  // Tanpa satu pun sayur yang ada, list tidak boleh disalin
  // (walau mode "sertakan kosong" akan menghasilkan teks berisi kosong semua).
  const canCopy = summary.available >= MIN_AVAILABLE;

  function updateCounts(update: (current: Counts) => Counts) {
    const today = getLocalDateString();

    updateStored((current) => ({
      ...current,
      date: today,
      counts: update(current.date === today ? current.counts : {}),
    }));
    setCopied(false);
  }

  function setQuantity(name: string, quantity: number) {
    const safe = Math.min(MAX_QUANTITY, Math.max(0, Math.round(quantity)));
    updateCounts((current) => ({ ...current, [name]: safe }));
  }

  function resetAll() {
    updateCounts(() => ({}));
  }

  function setIncludeEmpty(includeEmpty: boolean) {
    updateStored((current) => ({ ...current, includeEmpty }));
    setCopied(false);
  }

  async function copyMessage() {
    if (!canCopy) return;

    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.alert("List gagal disalin. Silakan coba lagi.");
    }
  }

  return {
    groups: VEGETABLE_GROUPS,
    counts,
    includeEmpty: stored.includeEmpty,
    message,
    summary,
    canCopy,
    minAvailable: MIN_AVAILABLE,
    copied,
    setQuantity,
    resetAll,
    setIncludeEmpty,
    copyMessage,
  };
}
