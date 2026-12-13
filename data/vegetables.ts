export type VegetableGroup = {
  title: string; // hanya untuk tampilan, tidak ikut ke pesan
  items: readonly string[]; // nama harus unik, ditulis persis seperti di pesan
};

export const VEGETABLE_GROUPS: readonly VegetableGroup[] = [
  { title: "Sayur hijau", items: ["Caisim", "Pakcoy", "Sawi asin", "Kailan", "Patsai", "Tongwah", "Kangkung", "Hongme", "Siongmak"] },
  { title: "Selada", items: ["Selada Kriting", "Romaine", "Tienjik", "Gingseng"] },
  { title: "Bayam", items: ["B.hijau", "B.putih", "B.taiwan", "B.warna", "B.merah"] },
  { title: "Kale & lainnya", items: ["Kale nero", "Naibai", "Pocai"] },
];
