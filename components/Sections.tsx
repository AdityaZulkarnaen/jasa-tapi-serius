import Link from "next/link";
import { faqs, keyRules, site } from "@/lib/site";
import { Icon } from "./Icon";
import { PriceTicket } from "./PriceTicket";
import { Hanabi, YataiRow } from "./Matsuri";
import { LanternString } from "./Scenery";

/**
 * Kapsul gachapon: kubah atas bening (isi kelihatan), mangkuk bawah berwarna, bibir sambungan tipis.
 * Bentuk oval & tanpa pita hitam supaya tidak mirip logo/mainan bermerek mana pun.
 */
export function Capsule({
  id,
  color,
  tint,
  className = "",
}: {
  id: string;
  color: string;
  tint: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 140" aria-hidden="true" className={className}>
      <defs>
        <clipPath id={`capsule-top-${id}`}>
          <rect x="0" y="0" width="120" height="70" />
        </clipPath>
        <clipPath id={`capsule-bottom-${id}`}>
          <rect x="0" y="70" width="120" height="70" />
        </clipPath>
      </defs>
      {/* kubah bening + isi */}
      <ellipse cx="60" cy="70" rx="48" ry="60" fill={tint} clipPath={`url(#capsule-top-${id})`} />
      <g clipPath={`url(#capsule-top-${id})`}>
        <rect
          x="44"
          y="44"
          width="30"
          height="30"
          rx="5"
          fill="var(--color-pop)"
          stroke="var(--color-sumi)"
          strokeWidth="3"
          transform="rotate(-16 59 59)"
        />
        <path
          d="M50 58h16M58 50v16"
          stroke="var(--color-sumi)"
          strokeWidth="3"
          strokeLinecap="round"
          transform="rotate(-16 59 59)"
        />
      </g>
      {/* mangkuk bawah berwarna */}
      <ellipse cx="60" cy="70" rx="48" ry="60" fill={color} clipPath={`url(#capsule-bottom-${id})`} />
      <ellipse cx="60" cy="70" rx="48" ry="60" fill="none" stroke="var(--color-sumi)" strokeWidth="3.5" />
      {/* bibir sambungan */}
      <path d="M12 70h96" stroke="var(--color-sumi)" strokeWidth="3.5" />
      <path d="M13 76h94" stroke="#fff" strokeOpacity="0.45" strokeWidth="2" />
      {/* kilau */}
      <path
        d="M30 40c4-12 13-21 24-25"
        stroke="#fff"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />
    </svg>
  );
}

const capsuleColors: Record<string, { color: string; tint: string }> = {
  toys: { color: "var(--color-shu)", tint: "#ffe3e1" },
  fashion: { color: "var(--color-eki)", tint: "#e3e8ff" },
};

export function Groups() {
  return (
    <section id="grup" aria-labelledby="grup-title" className="matsuri-sky relative overflow-hidden">
      {/* Suasana matsuri: kembang api, lampion, deretan kios yatai. Kapsul gacha memang khas festival. */}
      <Hanabi
        color="var(--color-pop)"
        className="hanabi pointer-events-none absolute right-[6%] top-[14%] w-40 sm:w-56 lg:right-[10%] lg:w-64"
      />
      <Hanabi
        color="#ff8fb3"
        className="hanabi pointer-events-none absolute right-[25%] top-[24%] hidden w-32 md:block"
        style={{ animationDelay: "-2s" }}
      />
      <Hanabi
        color="var(--color-shu)"
        className="hanabi pointer-events-none absolute -left-10 top-[34%] w-36 opacity-70 sm:w-44"
        style={{ animationDelay: "-3.5s" }}
      />
      <LanternString className="lantern-row pointer-events-none relative block h-[clamp(96px,11vw,150px)] w-full" />
      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 lg:pb-16">
        <h2 id="grup-title" className="font-display text-[clamp(2.25rem,6vw,4rem)] leading-[1.02] tracking-[-0.02em]">
          Pilih kapsul grupmu
        </h2>
        <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-sumi-soft">
          Ada dua grup WhatsApp. Join yang sesuai barang incaranmu, atau dua-duanya.
        </p>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {site.groups.map((g, i) => (
            <li key={g.id} className="flex">
              <Link
                href={`/gabung?grup=${g.id}`}
                className="group relative flex w-full items-center gap-5 overflow-hidden rounded-[28px] border-[3px] border-sumi bg-card p-5 transition-transform duration-300 ease-out hover:-translate-y-1 sm:gap-7 sm:p-7"
              >
                <Capsule
                  id={g.id}
                  color={capsuleColors[g.id].color}
                  tint={capsuleColors[g.id].tint}
                  className={`size-28 shrink-0 transition-transform duration-500 ease-[var(--ease-stamp)] group-hover:rotate-[24deg] sm:size-36 ${i ? "rotate-[10deg]" : "-rotate-[10deg]"}`}
                />
                <div className="min-w-0">
                  <h3 className="font-display text-[clamp(1.5rem,3.4vw,2.1rem)] leading-tight">{g.name}</h3>
                  <p className="font-display text-sm tracking-[0.16em] text-shu" lang="ja" aria-hidden="true">
                    {g.kana}
                  </p>
                  <p className="mt-2 leading-relaxed text-sumi-soft">{g.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-2 font-extrabold text-eki">
                    Baca aturan &amp; join
                    <Icon name="arrow" className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <YataiRow className="relative block h-[clamp(150px,19vw,280px)] w-full" />
    </section>
  );
}

export function Pricing() {
  return (
    <section id="harga" aria-labelledby="harga-title" className="bg-card">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:py-28">
        <div>
          <h2
            id="harga-title"
            className="font-display text-[clamp(2.25rem,6vw,4rem)] leading-[1.02] tracking-[-0.02em]"
          >
            Harga label
            <br />
            <span className="text-shu">× kurs JTS.</span>
          </h2>
          <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-sumi-soft">
            Bukan lelang, tidak ada tawar-menawar. Hunter menjual sesuai harga yang tertera di label toko, lalu dikali
            kurs yang berlaku di JTS. Harga DONE tidak bisa di-complain kalau sudah sesuai label.
          </p>
          <p className="mt-5 max-w-[48ch] rounded-2xl bg-pop-soft px-4 py-3 text-sm leading-relaxed">
            Kurs resmi diumumkan admin di grup. Angka di tiket ini cuma contoh untuk latihan hitung.
          </p>
        </div>
        <PriceTicket />
      </div>
    </section>
  );
}

export function KeyRules() {
  return (
    <section id="aturan" aria-labelledby="aturan-title" className="seigaiha bg-eki text-card">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id="aturan-title"
            className="font-display text-[clamp(2.25rem,6vw,4rem)] leading-[1.02] tracking-[-0.02em]"
          >
            4 aturan yang
            <br />
            paling penting
          </h2>
          <Link
            href="/gabung"
            className="inline-flex items-center gap-2 rounded-full border-2 border-card px-5 py-3 font-extrabold transition-colors hover:bg-card hover:text-eki"
          >
            Baca 11 aturan lengkap
            <Icon name="arrow" className="size-5" />
          </Link>
        </div>

        {/* Satu papan nama stasiun panjang, dibagi garis. */}
        <ul className="mt-12 grid overflow-hidden rounded-[28px] border-[3px] border-card/90 sm:grid-cols-2 lg:grid-cols-4">
          {keyRules.map((r, i) => (
            <li
              key={r.big}
              className={`flex flex-col gap-4 p-6 sm:p-7 ${i > 0 ? "border-t-[3px] border-card/90 sm:border-t-0" : ""} ${
                i % 2 === 1 ? "sm:border-l-[3px] sm:border-card/90" : ""
              } ${i >= 2 ? "sm:border-t-[3px] lg:border-t-0" : ""} ${i === 2 ? "lg:border-l-[3px]" : ""}`}
            >
              <Icon name={r.icon} className="size-8 text-pop" />
              <p className="font-display leading-none">
                <span className="tabular text-[2.6rem]">{r.big}</span>
                {r.unit ? <span className="mt-2 block text-base tracking-[0.1em] text-pop">{r.unit}</span> : null}
              </p>
              <p className="leading-relaxed text-eki-soft">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-card">
      <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:py-28">
        <h2 id="faq-title" className="font-display text-[clamp(2.25rem,6vw,4rem)] leading-[1.02] tracking-[-0.02em]">
          Yang sering ditanya
        </h2>
        <div className="mt-12 flex flex-col gap-5">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-start gap-3 [&::-webkit-details-marker]:hidden">
                <span className="relative rounded-[22px] rounded-bl-md border-[3px] border-sumi bg-white px-5 py-3.5 font-extrabold leading-snug transition-colors group-open:bg-pop-soft group-hover:bg-pop-soft">
                  {f.q}
                </span>
                <span className="mt-3 grid size-8 shrink-0 place-items-center rounded-full border-2 border-sumi transition-transform duration-300 group-open:rotate-180">
                  <Icon name="arrowDown" className="size-4" />
                </span>
              </summary>
              <div className="mt-3 flex justify-end">
                <p className="max-w-[60ch] rounded-[22px] rounded-br-md bg-sumi px-5 py-4 leading-relaxed text-card">
                  <span className="mb-1 block font-display text-sm text-pop">JTS</span>
                  {f.a}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
