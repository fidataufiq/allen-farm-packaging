export type MenuIcon = "home" | "leaf" | "map" | "package" | "calculator" | "globe";

export type MenuItem = {
  label: string;
  description?: string;
  href: string;
  icon: MenuIcon;
  external?: boolean;
};

export type MenuSection = {
  title: string;
  // large: label besar untuk fitur utama · compact: baris kecil untuk pelengkap
  style: "large" | "compact";
  items: MenuItem[];
};

export const MENU_SECTIONS: MenuSection[] = [
  {
    title: "Laporan",
    style: "large",
    items: [
      { label: "Beranda", description: "Laporan panen harian", href: "/", icon: "home" },
      { label: "List Sayur", description: "Stok untuk pelanggan", href: "/list-sayur", icon: "leaf" },
      { label: "Denah", description: "Posisi tiap greenhouse", href: "/denah", icon: "map" },
    ],
  },
  {
    title: "Hitung",
    style: "large",
    items: [
      { label: "Kalkulator Pack", description: "Berat panen → jumlah pack", href: "/kalkulator", icon: "package" },
      { label: "Kalkulator", description: "Hitung biasa, ada kurung", href: "/kalkulator-biasa", icon: "calculator" },
    ],
  },
  {
    // Bagian terakhir juga menampung saklar mode gelap
    title: "Lainnya",
    style: "compact",
    items: [
      // Ganti ke alamat asli bila web utama sudah jadi, lalu tambahkan external: true
      { label: "Website Utama", description: "Segera hadir", href: "/segera", icon: "globe" },
    ],
  },
];

export const ABOUT_TEXT = "Aplikasi internal tim packaging Allen Farm untuk membuat laporan panen harian dan membantu hitungan pack.";
