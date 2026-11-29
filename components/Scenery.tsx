/**
 * Aset pemandangan Jepang, digambar sebagai vektor flat bersegi (gaya low-poly).
 * Semua geometri ditulis tangan, tanpa raster.
 */

const SAKURA = ["#ffb3c8", "#ff8fb3", "#ffd2de", "#ff9fbf"];
const BARK = "#6b4636";

/* ---------- Pohon sakura ---------- */
function SakuraTree({ x, base, s = 1 }: { x: number; base: number; s?: number }) {
  const blobs: [number, number, number][] = [
    [-44, -96, 40],
    [0, -118, 50],
    [46, -94, 42],
    [-26, -64, 36],
    [28, -62, 36],
    [0, -84, 42],
    [-62, -70, 26],
    [64, -68, 26],
  ];
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      <path d="M-7 0 L-4 -60 L-26 -88 L-20 -92 L0 -70 L18 -96 L24 -92 L5 -58 L8 0 Z" fill={BARK} />
      {blobs.map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={SAKURA[i % SAKURA.length]} />
      ))}
      {/* sorotan cahaya di kanopi */}
      <circle cx={-14} cy={-128} r={16} fill="#ffe4ec" />
      <circle cx={30} cy={-112} r={10} fill="#ffe4ec" />
    </g>
  );
}

/* ---------- Awan pipih ---------- */
function Cloud({ x, y, s = 1, o = 0.95 }: { x: number; y: number; s?: number; o?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fffdf7" opacity={o}>
      <circle cx="-48" cy="4" r="26" />
      <circle cx="-6" cy="-12" r="38" />
      <circle cx="40" cy="2" r="28" />
      <rect x="-80" y="4" width="152" height="28" rx="14" />
    </g>
  );
}

/* ---------- Pagoda lima tingkat ---------- */
function Pagoda({ cx, base }: { cx: number; base: number }) {
  const tiers = [150, 128, 108, 90, 72];
  const body = 32;
  const roof = 16;
  let y = base - 12;
  const parts: React.ReactNode[] = [];
  tiers.forEach((w, i) => {
    const h = w / 2;
    parts.push(
      <g key={`t${i}`}>
        <rect x={cx - h} y={y - body} width={w} height={body} fill="var(--color-shu)" />
        <rect x={cx - h} y={y - body} width={w} height={6} fill="var(--color-shu-deep)" />
        {[-0.5, 0, 0.5].map((f) => (
          <rect key={f} x={cx + f * (w * 0.6) - 5} y={y - body + 12} width={10} height={body - 14} fill="#7a1512" />
        ))}
      </g>,
    );
    y -= body;
    parts.push(
      <g key={`r${i}`}>
        <polygon
          points={`${cx - h - 32},${y - 8} ${cx - h - 22},${y + 3} ${cx + h + 22},${y + 3} ${cx + h + 32},${y - 8} ${cx + h - 4},${y - roof} ${cx - h + 4},${y - roof}`}
          fill="var(--color-sumi)"
        />
        <polygon
          points={`${cx},${y - roof} ${cx + h - 4},${y - roof} ${cx + h + 32},${y - 8} ${cx + h + 22},${y + 3} ${cx},${y + 3}`}
          fill="#2c2620"
        />
      </g>,
    );
    y -= roof;
  });
  const top = y;
  return (
    <g>
      <rect x={cx - 92} y={base - 12} width={184} height={12} fill="#e8dcc0" />
      <rect x={cx - 92} y={base - 12} width={184} height={3} fill="#fffdf7" opacity="0.6" />
      {parts}
      {/* sorin: tiang puncak dengan cincin */}
      <rect x={cx - 3} y={top - 70} width={6} height={70} fill="var(--color-sumi)" />
      {[12, 22, 32, 42, 52].map((d) => (
        <rect key={d} x={cx - 9} y={top - d} width={18} height={4} rx={2} fill="var(--color-sumi)" />
      ))}
      <circle cx={cx} cy={top - 74} r={6} fill="var(--color-pop)" stroke="var(--color-sumi)" strokeWidth="3" />
    </g>
  );
}

/* ---------- Gerbang torii ---------- */
function Torii({ cx, base, s = 1 }: { cx: number; base: number; s?: number }) {
  return (
    <g transform={`translate(${cx} ${base}) scale(${s})`}>
      <rect x="-72" y="-168" width="18" height="168" fill="var(--color-shu)" />
      <rect x="54" y="-168" width="18" height="168" fill="var(--color-shu)" />
      <rect x="-72" y="-168" width="6" height="168" fill="#ff6a5f" opacity="0.55" />
      <rect x="54" y="-168" width="6" height="168" fill="#ff6a5f" opacity="0.55" />
      <rect x="-104" y="-142" width="208" height="14" fill="var(--color-shu)" />
      <rect x="-6" y="-176" width="12" height="34" fill="var(--color-shu)" />
      <rect x="-104" y="-182" width="208" height="12" fill="var(--color-shu-deep)" />
      <path d="M-128 -198 Q0 -176 128 -198 L120 -180 Q0 -164 -120 -180 Z" fill="var(--color-sumi)" />
      <rect x="-80" y="-12" width="34" height="12" fill="var(--color-sumi)" />
      <rect x="46" y="-12" width="34" height="12" fill="var(--color-sumi)" />
    </g>
  );
}

/* ---------- Tokyo Tower (kecil, di kejauhan) ---------- */
function TokyoTower({ cx, base }: { cx: number; base: number }) {
  return (
    <g>
      <polygon points={`${cx - 34},${base} ${cx - 3},${base - 210} ${cx + 3},${base - 210} ${cx + 34},${base}`} fill="none" stroke="var(--color-shu)" strokeWidth="5" />
      {[30, 70, 110, 150].map((d, i) => {
        const half = 34 * (1 - d / 210);
        return (
          <line
            key={d}
            x1={cx - half}
            y1={base - d}
            x2={cx + half}
            y2={base - d}
            stroke={i % 2 ? "var(--color-shu)" : "#fffdf7"}
            strokeWidth="5"
          />
        );
      })}
      <rect x={cx - 16} y={base - 128} width="32" height="12" rx="2" fill="#fffdf7" stroke="var(--color-shu)" strokeWidth="3" />
      <rect x={cx - 1.5} y={base - 240} width="3" height="32" fill="var(--color-shu)" />
    </g>
  );
}

/* ---------- Gunung Fuji bersegi + matahari ---------- */
function Fuji() {
  return (
    <g>
      <polygon points="300,470 668,168 700,158 640,470" fill="#3a4fa3" />
      <polygon points="300,470 520,290 470,470" fill="#4a60b5" />
      <polygon points="640,470 700,158 738,164 800,470" fill="#2a3c88" />
      <polygon points="800,470 738,164 772,170 1140,470" fill="var(--color-eki)" />
      <polygon points="940,470 900,300 1140,470" fill="#16225a" />
      {/* salju */}
      <polygon
        points="668,168 700,158 738,164 772,170 838,226 812,222 796,248 770,226 748,260 724,230 700,256 684,226 660,246 640,222 600,226"
        fill="#fffdf7"
      />
      <polygon points="719,161 738,164 772,170 838,226 812,222 796,248 770,226 748,260 724,230" fill="#dfe5ff" />
    </g>
  );
}

/** Pemandangan utama hero. preserveAspectRatio slice: di HP sisi kiri-kanan terpotong, Fuji tetap di tengah. */
export function HeroScene({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 520"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={className}
    >
      {/* matahari hinomaru, sama dengan lingkaran logo JTS */}
      <circle cx="720" cy="210" r="150" fill="var(--color-shu)" />
      <circle cx="720" cy="210" r="178" fill="none" stroke="var(--color-shu)" strokeOpacity="0.18" strokeWidth="18" />

      <Cloud x={250} y={196} s={1.1} />
      <Cloud x={1210} y={150} s={0.9} />
      <Cloud x={560} y={250} s={0.6} o={0.85} />
      <Cloud x={930} y={232} s={0.7} o={0.85} />

      <Fuji />

      {/* bukit belakang */}
      <path d="M0 420 C180 380 320 400 470 440 L470 470 L0 470 Z" fill="#0f7a4c" />
      <path d="M1440 410 C1280 372 1140 396 990 440 L990 470 L1440 470 Z" fill="#0f7a4c" />

      <TokyoTower cx={1210} base={448} />

      <SakuraTree x={92} base={474} s={1.25} />
      <SakuraTree x={262} base={476} s={0.9} />

      <Pagoda cx={470} base={474} />
      <Torii cx={985} base={474} s={1.05} />

      <SakuraTree x={640} base={478} s={0.62} />
      <SakuraTree x={1160} base={480} s={0.8} />
      <SakuraTree x={1338} base={476} s={1.2} />

      {/* tanah */}
      <rect x="0" y="466" width="1440" height="54" fill="var(--color-rail)" />
      <rect x="0" y="466" width="1440" height="8" fill="#2bb673" />
      <rect x="0" y="494" width="1440" height="4" fill="#0f7a4c" opacity="0.6" />
      {[
        [140, 486],
        [390, 504],
        [610, 490],
        [820, 508],
        [1050, 488],
        [1270, 502],
        [1380, 486],
      ].map(([x, y]) => (
        <ellipse key={`${x}`} cx={x} cy={y} rx="6" ry="3.5" fill="#ffb3c8" transform={`rotate(-20 ${x} ${y})`} />
      ))}
    </svg>
  );
}

/* ---------- Bangau origami (orizuru) ---------- */
export function Crane({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 120 80" aria-hidden="true" className={className} style={style}>
      <polygon points="58,44 18,2 46,48" fill="#ffe3ea" />
      <polygon points="58,44 98,6 72,48" fill="#fffdf7" />
      <polygon points="72,48 98,6 80,50" fill="#ffd2de" />
      <polygon points="28,52 58,44 92,52 60,62" fill="#ff9fbf" />
      <polygon points="60,62 92,52 58,44" fill="#ff8fb3" />
      <polygon points="88,52 114,26 108,26 84,50" fill="#ff9fbf" />
      <polygon points="114,26 120,34 108,30" fill="var(--color-shu)" />
      <polygon points="30,52 2,34 40,58" fill="#ffb3c8" />
    </svg>
  );
}

/* ---------- Kelopak sakura berjatuhan (CSS) ---------- */
const petals = [
  { left: "6%", delay: "0s", dur: "11s", size: 14 },
  { left: "18%", delay: "3.5s", dur: "13s", size: 11 },
  { left: "31%", delay: "7s", dur: "12s", size: 16 },
  { left: "47%", delay: "1.5s", dur: "14s", size: 12 },
  { left: "58%", delay: "5.5s", dur: "10s", size: 15 },
  { left: "71%", delay: "9s", dur: "13s", size: 11 },
  { left: "83%", delay: "2.5s", dur: "12s", size: 14 },
  { left: "93%", delay: "6.5s", dur: "11s", size: 12 },
];

export function Petals() {
  return (
    <div aria-hidden="true" className="petals pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal absolute -top-6"
          style={{ left: p.left, animationDelay: p.delay, animationDuration: p.dur, width: p.size, height: p.size }}
        >
          <svg viewBox="0 0 20 20" className="size-full">
            <path d="M10 3 L12.5 0.5 C17.5 4 19 12 10 19.5 C1 12 2.5 4 7.5 0.5 Z" fill={i % 2 ? "#ff9fbf" : "#ffc2d3"} />
          </svg>
        </span>
      ))}
    </div>
  );
}

/* ---------- Untaian lampion matsuri ---------- */
export function LanternString({ className = "" }: { className?: string }) {
  const xs = [105, 315, 525, 735, 945, 1155, 1365];
  // tali = rangkaian kurva kuadrat tiap 420 unit; titik pada kurva: 14 + 104·u·(1−u)
  const ropeY = (x: number) => {
    const u = (x % 420) / 420;
    return 14 + 104 * u * (1 - u);
  };
  return (
    <svg viewBox="0 0 1440 150" preserveAspectRatio="xMidYMin slice" aria-hidden="true" className={className}>
      <path
        d="M0 14 Q210 66 420 14 Q630 66 840 14 Q1050 66 1260 14 Q1470 66 1680 14"
        fill="none"
        stroke="var(--color-sumi)"
        strokeWidth="3"
      />
      {xs.map((x, i) => {
        const y = ropeY(x);
        const body = i % 3 === 1 ? "#fffdf7" : "var(--color-shu)";
        const rib = i % 3 === 1 ? "var(--color-shu)" : "#a51b16";
        return (
          <g key={x} className="lantern" style={{ animationDelay: `${(i % 4) * -0.7}s` }}>
            <line x1={x} y1={y} x2={x} y2={y + 14} stroke="var(--color-sumi)" strokeWidth="3" />
            <rect x={x - 16} y={y + 12} width="32" height="10" rx="2" fill="var(--color-sumi)" />
            <ellipse cx={x} cy={y + 52} rx="30" ry="34" fill={body} />
            {[-20, -8, 4, 16].map((d) => (
              <path
                key={d}
                d={`M${x - Math.sqrt(Math.max(0, 900 - (d * d * 900) / 1156))} ${y + 52 + d} L${x + Math.sqrt(Math.max(0, 900 - (d * d * 900) / 1156))} ${y + 52 + d}`}
                stroke={rib}
                strokeWidth="2"
                opacity="0.55"
              />
            ))}
            <ellipse cx={x - 10} cy={y + 40} rx="7" ry="12" fill="#fff" opacity="0.35" />
            <rect x={x - 16} y={y + 82} width="32" height="10" rx="2" fill="var(--color-sumi)" />
            <path d={`M${x} ${y + 92} L${x} ${y + 116}`} stroke="var(--color-sumi)" strokeWidth="3" />
            <path d={`M${x - 5} ${y + 104} L${x} ${y + 120} L${x + 5} ${y + 104} Z`} fill="var(--color-pop)" />
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- Skyline Tokyo di atas footer ---------- */
export function Skyline({ className = "" }: { className?: string }) {
  const blocks: [number, number, number][] = [
    [0, 60, 70], [64, 40, 96], [100, 54, 58], [150, 36, 112], [182, 60, 80], [238, 44, 64],
    [278, 30, 120], [304, 56, 72], [356, 42, 92], [394, 64, 54], [454, 38, 100],
    [520, 48, 76], [564, 34, 128], [594, 58, 66], [648, 40, 88], [684, 62, 58],
    [800, 44, 74], [840, 36, 104], [872, 62, 62], [930, 40, 90], [966, 54, 70],
    [1016, 34, 118], [1046, 60, 64], [1102, 42, 96], [1140, 58, 56], [1194, 38, 82],
    [1228, 56, 108], [1280, 44, 72], [1320, 60, 94], [1376, 64, 66],
  ];
  return (
    <svg viewBox="0 0 1440 180" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={className}>
      <g fill="var(--color-sumi)">
        {blocks.map(([x, w, h]) => (
          <rect key={x} x={x} y={180 - h} width={w} height={h} />
        ))}
        {/* Tokyo Tower */}
        <polygon points="716,180 744,24 748,24 776,180 762,180 746,84 730,180" />
        <rect x="728" y="96" width="36" height="12" />
        <rect x="736" y="54" width="20" height="8" />
        <rect x="745" y="0" width="2" height="26" />
        {/* Skytree */}
        <polygon points="1196,180 1206,18 1210,18 1220,180" />
        <rect x="1198" y="70" width="20" height="10" />
        <rect x="1200" y="40" width="16" height="7" />
        <rect x="1207" y="0" width="2" height="20" />
      </g>
      {/* jendela menyala */}
      <g fill="var(--color-led)" opacity="0.8">
        {[[160, 90], [168, 120], [290, 80], [298, 110], [470, 100], [576, 70], [584, 98], [850, 96], [1024, 80], [1032, 112], [1236, 100], [1336, 110]].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="6" height="8" />
        ))}
      </g>
    </svg>
  );
}
