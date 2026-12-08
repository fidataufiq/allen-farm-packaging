export const KEYS = ["7", "8", "9", "4", "5", "6", "1", "2", "3", ",", "0", "back"] as const;

export type Key = (typeof KEYS)[number];
export type Field = "kg" | "custom";

const LIMITS: Record<Field, { maxLength: number; maxDecimals: number }> = {
  kg: { maxLength: 8, maxDecimals: 2 },
  custom: { maxLength: 5, maxDecimals: 0 }, // gramasi: bilangan bulat
};

// Menerapkan satu ketukan tombol pada isi kolom, mengembalikan isi baru
export function applyKey(current: string, key: Key, field: Field) {
  if (key === "back") return current.slice(0, -1);

  const { maxLength, maxDecimals } = LIMITS[field];
  if (current.length >= maxLength) return current;

  if (key === ",") {
    if (maxDecimals === 0 || current.includes(",")) return current;
    return current === "" ? "0," : `${current},`;
  }

  // Angka: ganti "0" di depan, batasi angka di belakang koma
  if (current === "0") return key;
  if (current.includes(",") && (current.split(",")[1] ?? "").length >= maxDecimals) return current;

  return current + key;
}
