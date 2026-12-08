// Menerima "30", "30.5", atau "30,5" (koma ala Indonesia). Tidak valid → 0.
export function parseDecimal(value: string) {
  const number = Number.parseFloat(value.replace(",", "."));
  return Number.isFinite(number) && number > 0 ? number : 0;
}

export function calculatePacks(totalKg: number, packGram: number) {
  const totalGram = Math.round(totalKg * 1000);
  const packs = Math.floor(totalGram / packGram);
  const leftoverGram = Math.round((totalGram - packs * packGram) * 100) / 100;

  return { totalGram, packs, leftoverGram };
}
