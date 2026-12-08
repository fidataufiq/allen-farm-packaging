import Link from "next/link";

const PRESETS = {
  construction: {
    badge: "Dalam pembangunan",
    title: "Sedang dibangun",
    description: "Halaman ini masih dalam pembangunan dan belum ada tanggal pasti. Kumpulan projek akan hadir di sini.",
  },
  maintenance: {
    badge: "Pemeliharaan",
    title: "Sedang diperbaiki",
    description: "Kami sedang merapikan beberapa bagian. Coba buka lagi beberapa saat lagi.",
  },
  notFound: {
    badge: "Error 404",
    title: "Halaman tidak ditemukan",
    description: "Alamat yang dibuka tidak ada atau sudah dipindahkan.",
  },
} as const;

type Preset = keyof typeof PRESETS;

type StatusScreenProps = {
  preset?: Preset;
  badge?: string;
  title?: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
};

// Posisi x awal tiap kolom kaca rumah kaca (lebar kolom 36)
const COLUMNS = [60, 96, 132, 168, 204];
const POSTS = [60, 96, 132, 168, 204, 240];

// Tinggi garis atap pada posisi x (puncak di x = 150, y = 68)
const roofY = (x: number) => (x <= 150 ? 110 - ((x - 60) * 42) / 90 : 68 + ((x - 150) * 42) / 90);

// Pita pengaman kuning-hitam yang bergerak pelan
function Tape() {
  return (
    <div aria-hidden="true" className="h-4 overflow-hidden border-b-2 border-[#14261C] dark:border-white/20">
      <div className="h-full w-[calc(100%+68px)] bg-[repeating-linear-gradient(-45deg,#F2C14E_0_12px,#14261C_12px_24px)] motion-safe:animate-tape" />
    </div>
  );
}

function GreenhouseScene() {
  return (
    <svg viewBox="0 0 320 184" role="img" aria-label="Ilustrasi rumah kaca yang sedang dibangun, palu mengetuk rangkanya" className="mx-auto h-auto w-full max-w-sm text-[#14261C] dark:text-slate-200">
      {/* Tanah */}
      <line x1="10" y1="160" x2="310" y2="160" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <line x1="22" y1="171" x2="298" y2="171" stroke="currentColor" strokeWidth="2" strokeDasharray="10 8" opacity="0.35" />

      {/* Tanaman di dalam (terlihat saat kaca belum terpasang) */}
      {COLUMNS.map((x) => (
        <path key={`sprout-${x}`} d={`M${x + 18} 157V147M${x + 18} 151q-6-1-7-7M${x + 18} 148q6-1 7-7`} fill="none" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" />
      ))}

      {/* Kaca: terpasang satu per satu */}
      {COLUMNS.map((x, index) => (
        <rect
          key={`pane-${x}`}
          x={x + 3}
          y="113"
          width="30"
          height="44"
          rx="2"
          strokeWidth="1.5"
          className="origin-bottom fill-emerald-400/25 stroke-emerald-600 [animation-fill-mode:backwards] [transform-box:fill-box] motion-safe:animate-pane dark:fill-emerald-300/20 dark:stroke-emerald-400"
          style={{ animationDelay: `${index * 0.55}s` }}
        />
      ))}

      {/* Rangka */}
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="60,110 150,68 240,110" />
        <line x1="60" y1="110" x2="240" y2="110" />
        {POSTS.map((x) => (
          <line key={`post-${x}`} x1={x} y1="160" x2={x} y2={x === 60 || x === 240 ? 110 : roofY(x)} />
        ))}
      </g>

      {/* Kerucut pengaman */}
      <g transform="translate(34 160)">
        <rect x="-17" y="-4" width="34" height="4" rx="1" fill="currentColor" />
        <polygon points="-14,-4 14,-4 7,-38 -7,-38" fill="#F2C14E" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="-11.5,-16 11.5,-16 9.9,-24 -9.9,-24" fill="#FFFFFF" />
      </g>

      {/* Palu: berayun dari gagangnya */}
      <g transform="translate(268 160)">
        <g className="origin-bottom [transform-box:fill-box] motion-safe:animate-hammer">
          <rect x="-2.5" y="-46" width="5" height="46" rx="2" fill="#B98B5A" stroke="currentColor" strokeWidth="1.5" />
          <rect x="-13" y="-55" width="26" height="12" rx="2" fill="#F2C14E" stroke="currentColor" strokeWidth="2" />
        </g>
      </g>
    </svg>
  );
}

export default function StatusScreen({ preset = "construction", badge, title, description, actionHref = "/", actionLabel = "Kembali ke beranda" }: StatusScreenProps) {
  const content = PRESETS[preset];

  return (
    <section className="my-auto overflow-hidden rounded-2xl border-2 border-[#14261C] bg-white dark:border-white/20 dark:bg-[#111A15]">
      <Tape />

      <div className="px-4 pb-2 pt-6">
        <GreenhouseScene />
      </div>

      <div className="mt-2 border-t-2 border-dashed border-[#B9C4B2] px-4 pb-5 pt-4 dark:border-white/15">
        <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#4F6055] dark:text-slate-400">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#F2C14E] motion-safe:animate-pulse" />
          {badge ?? content.badge}
        </p>

        <h1 className="mt-2 text-3xl font-black leading-[1.05] tracking-[-0.04em]">{title ?? content.title}</h1>

        <p className="mt-2 max-w-prose text-base leading-6 text-[#4F6055] dark:text-slate-400">{description ?? content.description}</p>

        <Link
          href={actionHref}
          className="mt-5 flex min-h-14 touch-manipulation select-none items-center justify-center gap-2 rounded-xl border-2 border-[#14261C] bg-emerald-600 px-5 text-base font-black text-white shadow-[0_3px_0_#14261C] transition-[transform,box-shadow] active:translate-y-[3px] active:shadow-none dark:border-white/30 dark:shadow-[0_3px_0_rgba(255,255,255,0.3)]"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
            <path d="m15 6-6 6 6 6" />
          </svg>
          {actionLabel}
        </Link>
      </div>
    </section>
  );
}
