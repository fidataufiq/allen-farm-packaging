import type { VegetableGroup } from "@/data/vegetables";

export type Counts = Record<string, number>;

// Satu blok per kelompok, dipisah baris kosong.
// Sayur kosong ditulis tebal ala WhatsApp: *Caisim kosong*
export function buildVegetableMessage(groups: readonly VegetableGroup[], counts: Counts, includeEmpty: boolean) {
  return groups
    .map((group) =>
      group.items
        .flatMap((name) => {
          const quantity = counts[name] ?? 0;
          if (quantity > 0) return [`${name} ${quantity}`];
          return includeEmpty ? [`*${name} kosong*`] : [];
        })
        .join("\n"),
    )
    .filter((block) => block !== "")
    .join("\n\n");
}

export function summarize(groups: readonly VegetableGroup[], counts: Counts) {
  const names = groups.flatMap((group) => group.items);
  const available = names.filter((name) => (counts[name] ?? 0) > 0).length;
  const totalPacks = names.reduce((sum, name) => sum + (counts[name] ?? 0), 0);

  return { available, empty: names.length - available, totalPacks };
}
