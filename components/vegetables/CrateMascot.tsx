type CrateMascotProps = {
  filled: number; // 0–5 tunas yang tumbuh
  happy: boolean; // true sesaat setelah list disalin
  className?: string;
};

const OUTLINE = "#5E3A14";

// rank = urutan muncul: dari tengah, lalu bergantian kiri-kanan
const SPROUTS = [
  { x: 36, height: 22, color: "#BEF264", rank: 3 },
  { x: 48, height: 31, color: "#4ADE80", rank: 1 },
  { x: 60, height: 38, color: "#A3E635", rank: 0 },
  { x: 72, height: 28, color: "#86EFAC", rank: 2 },
  { x: 84, height: 21, color: "#22C55E", rank: 4 },
];

export default function CrateMascot({ filled, happy, className }: CrateMascotProps) {
  const asleep = filled === 0;

  return (
    <svg viewBox="0 0 124 100" aria-hidden="true" className={className}>
      {/* Bayangan di tanah */}
      <ellipse cx="60" cy="93" rx="36" ry="5" fill="#000" opacity="0.22" />

      {/* Melompat kecil setelah list disalin */}
      <g className={happy ? "origin-bottom [transform-box:fill-box] motion-safe:animate-hop" : ""}>
        {/* Tunas: tumbuh sesuai jumlah sayur yang ada */}
        {SPROUTS.map((sprout, index) => {
          const visible = sprout.rank < filled;

          return (
            <g key={sprout.x} transform={`translate(${sprout.x} 58)`}>
              <g
                className={`origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] [transform-box:fill-box] motion-reduce:transition-none ${visible ? "scale-100" : "scale-0"}`}
                style={{ transitionDelay: visible ? `${sprout.rank * 70}ms` : "0ms" }}
              >
                <g className="origin-bottom [transform-box:fill-box] motion-safe:animate-sway" style={{ animationDelay: `${index * -0.7}s` }}>
                  <path d={`M0 0 V${-sprout.height}`} stroke="#2F8F4E" strokeWidth="3" strokeLinecap="round" fill="none" />
                  <path d={`M0 ${-(sprout.height - 4)} q-12 -2 -13 -13 q12 0 13 13 z`} fill={sprout.color} />
                  <path d={`M0 ${-(sprout.height - 10)} q12 -2 13 -13 q-12 0 -13 13 z`} fill={sprout.color} />
                </g>
              </g>
            </g>
          );
        })}

        {/* Peti */}
        <rect x="24" y="57" width="72" height="34" rx="5" fill="#E5B46B" stroke={OUTLINE} strokeWidth="2" />
        <line x1="24" y1="82" x2="96" y2="82" stroke="#B9772F" strokeWidth="2" />
        <circle cx="31" cy="63" r="1.6" fill={OUTLINE} />
        <circle cx="89" cy="63" r="1.6" fill={OUTLINE} />
        <rect x="20" y="50" width="80" height="9" rx="4.5" fill="#D39A4B" stroke={OUTLINE} strokeWidth="2" />

        {/* Pipi */}
        <circle cx="37" cy="76" r="4" fill="#F29B7A" opacity="0.55" />
        <circle cx="83" cy="76" r="4" fill="#F29B7A" opacity="0.55" />

        {/* Wajah bangun: berkedip */}
        <g className={`transition-opacity duration-300 ${asleep ? "opacity-0" : "opacity-100"}`}>
          <g className="origin-center [transform-box:fill-box] motion-safe:animate-blink">
            <ellipse cx="45" cy="70" rx="3" ry="3.6" fill={OUTLINE} />
            <ellipse cx="75" cy="70" rx="3" ry="3.6" fill={OUTLINE} />
          </g>
          <path d="M53 75 q7 7 14 0" fill="none" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Wajah tidur */}
        <g className={`transition-opacity duration-300 ${asleep ? "opacity-100" : "opacity-0"}`} fill="none" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round">
          <path d="M41 70 q4 4 8 0" />
          <path d="M71 70 q4 4 8 0" />
          <path d="M56 77 q4 2 8 0" />
        </g>

        {/* Huruf "z" melayang saat tidur */}
        <g className={`transition-opacity duration-300 ${asleep ? "opacity-100" : "opacity-0"}`} fill="#B5C9BB" fontWeight="800" fontFamily="inherit">
          <text x="88" y="40" fontSize="11" className="motion-safe:animate-float-z">
            z
          </text>
          <text x="95" y="30" fontSize="14" className="motion-safe:animate-float-z" style={{ animationDelay: "0.9s" }}>
            z
          </text>
          <text x="104" y="19" fontSize="17" className="motion-safe:animate-float-z" style={{ animationDelay: "1.8s" }}>
            z
          </text>
        </g>
      </g>
    </svg>
  );
}
