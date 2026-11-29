/**
 * Aset suasana matsuri (festival musim panas Jepang): kembang api, kios yatai, bendera nobori.
 * Vektor flat yang ditulis tangan, satu bahasa visual dengan components/Scenery.tsx.
 */

/* ---------- Hanabi: kembang api ---------- */
export function Hanabi({
  color,
  className = "",
  style,
}: {
  color: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const rays = 20;
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden="true" className={className} style={style}>
      {Array.from({ length: rays }, (_, i) => {
        const a = (i / rays) * Math.PI * 2;
        const long = i % 2 === 0;
        const r1 = long ? 30 : 42;
        const r2 = long ? 86 : 70;
        const r = (n: number) => Math.round(n * 100) / 100;
        return (
          <g key={i}>
            <line
              x1={r(Math.cos(a) * r1)}
              y1={r(Math.sin(a) * r1)}
              x2={r(Math.cos(a) * r2)}
              y2={r(Math.sin(a) * r2)}
              stroke={color}
              strokeWidth={long ? 5 : 4}
              strokeLinecap="round"
            />
            <circle cx={r(Math.cos(a) * (r2 + 9))} cy={r(Math.sin(a) * (r2 + 9))} r={long ? 4.5 : 3} fill={color} />
          </g>
        );
      })}
      <circle r="10" fill={color} />
    </svg>
  );
}

/* ---------- Kios yatai ---------- */
type StallKind = "yakisoba" | "wataame" | "kingyo" | "gacha" | "kakigori" | "takoyaki";

type Stall = { kind: StallKind; sign: string; stripe: string; noren: string };

const stalls: Stall[] = [
  { kind: "yakisoba", sign: "やきそば", stripe: "var(--color-shu)", noren: "var(--color-eki)" },
  { kind: "wataame", sign: "わたあめ", stripe: "#ff8fb3", noren: "var(--color-shu)" },
  { kind: "kingyo", sign: "きんぎょすくい", stripe: "var(--color-eki)", noren: "var(--color-shu)" },
  { kind: "gacha", sign: "ガチャ", stripe: "var(--color-shu)", noren: "var(--color-sumi)" },
  { kind: "kakigori", sign: "かきごおり", stripe: "#2bb6c9", noren: "var(--color-eki)" },
  { kind: "takoyaki", sign: "たこやき", stripe: "var(--color-shu)", noren: "var(--color-eki)" },
];

const COUNTER = 186;

function Goods({ kind, x }: { kind: StallKind; x: number }) {
  const y = COUNTER;
  switch (kind) {
    case "yakisoba":
      return (
        <g>
          <rect x={x + 30} y={y - 12} width={140} height={12} rx={3} fill="var(--color-sumi)" />
          <path
            d={`M${x + 44} ${y - 14} q14 -14 28 0 t28 0 t28 0 t28 0`}
            stroke="#d99a3c"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      );
    case "wataame":
      return (
        <g>
          {[50, 100, 150].map((d, i) => (
            <g key={d}>
              <rect x={x + d - 2} y={y - 40} width={4} height={40} fill="#fffdf7" />
              <circle cx={x + d} cy={y - 50} r={18} fill={i === 1 ? "#ffc2d3" : "#ffd9e4"} />
              <circle cx={x + d - 8} cy={y - 56} r={8} fill="#fff0f4" />
            </g>
          ))}
        </g>
      );
    case "kingyo":
      return (
        <g>
          <rect
            x={x + 22}
            y={y - 26}
            width={156}
            height={26}
            rx={10}
            fill="#7fd3e6"
            stroke="var(--color-sumi)"
            strokeWidth="3"
          />
          {[52, 92, 128, 160].map((d, i) => (
            <g key={d} transform={`translate(${x + d} ${y - 13})${i % 2 ? " scale(-1 1)" : ""}`}>
              <ellipse rx={9} ry={5} fill="#ff7a2f" />
              <polygon points="8,0 15,-5 15,5" fill="#ff7a2f" />
            </g>
          ))}
        </g>
      );
    case "gacha":
      return (
        <g>
          {[52, 148].map((d) => (
            <g key={d}>
              <rect
                x={x + d - 26}
                y={y - 30}
                width={52}
                height={30}
                rx={4}
                fill="var(--color-shu)"
                stroke="var(--color-sumi)"
                strokeWidth="3"
              />
              <circle cx={x + d} cy={y - 15} r={6} fill="#fffdf7" stroke="var(--color-sumi)" strokeWidth="2" />
              <rect
                x={x + d - 24}
                y={y - 72}
                width={48}
                height={42}
                rx={14}
                fill="#e8f6ff"
                stroke="var(--color-sumi)"
                strokeWidth="3"
              />
              <circle cx={x + d - 9} cy={y - 44} r={7} fill="var(--color-pop)" />
              <circle cx={x + d + 8} cy={y - 50} r={7} fill="#ff8fb3" />
              <circle cx={x + d + 2} cy={y - 38} r={6} fill="#4a60b5" />
            </g>
          ))}
        </g>
      );
    case "kakigori": {
      const cups: [number, string][] = [
        [56, "#ff5a7a"],
        [100, "#2bb6c9"],
        [144, "var(--color-pop)"],
      ];
      return (
        <g>
          {cups.map(([d, c]) => (
            <g key={d}>
              <polygon
                points={`${x + d - 14},${y - 22} ${x + d + 14},${y - 22} ${x + d + 9},${y} ${x + d - 9},${y}`}
                fill="#fffdf7"
                stroke="var(--color-sumi)"
                strokeWidth="2"
              />
              <path d={`M${x + d - 16} ${y - 22} a16 16 0 0 1 32 0 Z`} fill={c} />
            </g>
          ))}
        </g>
      );
    }
    case "takoyaki":
      return (
        <g>
          <rect x={x + 34} y={y - 12} width={132} height={12} rx={3} fill="var(--color-sumi)" />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <circle key={k} cx={x + 48 + k * 21} cy={y - 16} r={8} fill="#d98a3a" stroke="#7a4a1c" strokeWidth="2" />
          ))}
        </g>
      );
  }
}

function YataiStall({ x, stall }: { x: number; stall: Stall }) {
  const w = 200;
  const stripes = 10;
  const sw = w / stripes;
  return (
    <g>
      {/* papan nama */}
      <rect
        x={x + 22}
        y={18}
        width={156}
        height={36}
        rx={6}
        fill="#fffdf7"
        stroke="var(--color-sumi)"
        strokeWidth="3"
      />
      <text
        x={x + w / 2}
        y={44}
        textAnchor="middle"
        fontFamily="var(--font-dela), sans-serif"
        fontSize={stall.sign.length > 5 ? 17 : 21}
        fill="var(--color-shu)"
      >
        {stall.sign}
      </text>
      <rect x={x + 96} y={54} width={8} height={6} fill="var(--color-sumi)" />
      {/* bagian dalam kios */}
      <rect x={x + 12} y={100} width={w - 24} height={92} fill="#f9d5df" />
      {/* tiang */}
      <rect x={x + 6} y={60} width={9} height={190} fill="var(--color-sumi)" />
      <rect x={x + w - 15} y={60} width={9} height={190} fill="var(--color-sumi)" />
      {/* atap bergaris, tepi bergelombang */}
      <rect x={x - 4} y={58} width={w + 8} height={8} rx={3} fill="var(--color-sumi)" />
      {Array.from({ length: stripes }, (_, k) => {
        const c = k % 2 ? "#fffdf7" : stall.stripe;
        const sx = x + k * sw;
        return (
          <g key={k}>
            <rect x={sx} y={66} width={sw} height={30} fill={c} />
            <circle cx={sx + sw / 2} cy={96} r={sw / 2} fill={c} />
          </g>
        );
      })}
      {/* noren */}
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <rect x={x + 18 + k * 41} y={108} width={39} height={40} fill={stall.noren} />
          <circle cx={x + 37.5 + k * 41} cy={126} r={7} fill="#fffdf7" opacity="0.9" />
        </g>
      ))}
      <Goods kind={stall.kind} x={x} />
      {/* meja kayu */}
      <rect x={x - 2} y={COUNTER} width={w + 4} height={9} rx={2} fill="#a86a38" />
      <rect x={x + 4} y={COUNTER + 9} width={w - 8} height={55} fill="#c9874f" />
      {[214, 232].map((ly) => (
        <rect key={ly} x={x + 4} y={ly} width={w - 8} height={3} fill="#a86a38" />
      ))}
    </g>
  );
}

function Nobori({ x, color }: { x: number; color: string }) {
  return (
    <g>
      <rect x={x - 2} y={30} width={4} height={222} fill="var(--color-sumi)" />
      <rect x={x + 2} y={38} width={22} height={4} fill="var(--color-sumi)" />
      <rect x={x + 2} y={42} width={22} height={150} fill={color} />
      <rect x={x + 2} y={42} width={22} height={14} fill="#fffdf7" opacity="0.9" />
      <circle cx={x + 13} cy={100} r={7} fill="#fffdf7" />
      <rect x={x + 2} y={176} width={22} height={16} fill="var(--color-sumi)" opacity="0.25" />
    </g>
  );
}

/** Jalan festival: enam kios yatai, bendera nobori di sela-selanya, dan tanah. */
export function YataiRow({ className = "" }: { className?: string }) {
  const flags = ["var(--color-pop)", "var(--color-eki)", "var(--color-pop)", "var(--color-rail)", "var(--color-pop)"];
  return (
    <svg viewBox="0 0 1440 280" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={className}>
      {stalls.map((s, i) => (
        <YataiStall key={s.kind} x={30 + i * 240} stall={s} />
      ))}
      {flags.map((c, i) => (
        <Nobori key={i} x={30 + i * 240 + 208} color={c} />
      ))}
      <rect x="0" y="250" width="1440" height="30" fill="#f3b3c6" />
      <rect x="0" y="250" width="1440" height="5" fill="#e894ad" />
      {Array.from({ length: 24 }, (_, k) => (
        <rect key={k} x={k * 60 + 14} y={264} width={30} height={4} rx={2} fill="#e894ad" opacity="0.7" />
      ))}
    </svg>
  );
}
