import type { Selection } from "@/types/greenhouse";

// `sorted` = daftar greenhouse yang sudah diurutkan
export function buildReport(formattedDate: string, sorted: Selection) {
  return [`Laporan Packaging Allen Farm ${formattedDate}`, sorted.hydro.length > 0 ? `Panen Hidro ${sorted.hydro.join(", ")}` : "", sorted.organic.length > 0 ? `Panen Organik ${sorted.organic.join(", ")}` : ""].filter(Boolean).join("\n");
}
