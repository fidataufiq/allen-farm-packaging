export function groupBySector(greenhouses: readonly string[]) {
  return greenhouses.reduce<Record<string, string[]>>((groups, greenhouse) => {
    const sector = greenhouse.match(/^[A-Za-z]+/)?.[0] ?? "";
    if (!groups[sector]) groups[sector] = [];
    groups[sector].push(greenhouse);
    return groups;
  }, {});
}

// Urutkan berdasarkan huruf lalu nomor. Contoh: A5, A7, B5, C1
export function sortGreenhouses(list: string[]) {
  return [...list].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}
