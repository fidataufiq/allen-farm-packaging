export type MenuIcon = "home" | "map" | "calculator" | "globe";

export type MenuItem = {
  label: string;
  description?: string;
  href: string;
  icon: MenuIcon;
  external?: boolean;
};

export type MenuSection = {
  title: string;
  items: MenuItem[];
};

export const MENU_SECTIONS: MenuSection[] = [
  {
    title: "Alat",
    items: [
      { label: "Beranda", description: "Laporan panen harian", href: "/", icon: "home" },
      { label: "Denah Greenhouse", description: "Posisi tiap greenhouse", href: "/denah", icon: "map" },
      { label: "Kalkulator Pack", description: "Berat panen jadi jumlah pack", href: "/kalkulator", icon: "calculator" },
    ],
  },
  {
    title: "Projek",
    items: [
      // Ganti dengan alamat website utamamu
      { label: "Website Utama", description: "Kumpulan projek lainnya", href: "https://example.com", icon: "globe", external: true },
    ],
  },
];

export const ABOUT_TEXT = "Aplikasi internal tim packaging Allen Farm untuk membuat laporan panen harian dan membantu hitungan pack.";
