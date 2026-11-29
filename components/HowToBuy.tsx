import { site, steps } from "@/lib/site";
import { Hanko } from "./Hanko";
import { Icon } from "./Icon";

/** Kartu stamp rally: setiap langkah belanja adalah satu stasiun dengan cap-nya sendiri. */
export function HowToBuy() {
  return (
    <section id="cara" aria-labelledby="cara-title" className="relative overflow-hidden bg-card">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 id="cara-title" className="font-display text-[clamp(2.25rem,6vw,4rem)] leading-[1.02] tracking-[-0.02em]">
              Cara belanja di JTS
            </h2>
            <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-sumi-soft">
              Semua by request. Kamu sudah tahu mau barang apa, hunter kami yang datang ke tokonya di Jepang.
              Kumpulkan 6 cap ini dan barangmu sampai.
            </p>
          </div>
          <p className="font-display text-sm tracking-[0.2em] text-rail" aria-hidden="true">
            スタンプラリー
          </p>
        </div>

        <ol className="relative mt-14 grid gap-0 lg:mt-20 lg:grid-cols-6 lg:gap-4">
          {/* Jalur kereta: vertikal di HP, horizontal di desktop. */}
          <span
            aria-hidden="true"
            className="absolute left-[27px] top-4 bottom-4 w-1.5 rounded-full bg-rail lg:left-6 lg:right-6 lg:top-[27px] lg:bottom-auto lg:h-1.5 lg:w-auto"
          />
          {steps.map((step, i) => {
            const isDone = step.icon === "done";
            return (
              <li key={step.title} className="relative grid grid-cols-[56px_1fr] gap-x-5 pb-10 last:pb-0 lg:grid-cols-1 lg:pb-0">
                {/* Nomor stasiun ala papan JR */}
                <span className="relative z-10 grid size-14 place-items-center rounded-xl border-[3px] border-rail bg-card text-center leading-none">
                  <span>
                    <span className="block text-[0.6rem] font-extrabold tracking-[0.1em] text-rail">JTS</span>
                    <span className="tabular block font-display text-xl">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                </span>

                <div className="lg:mt-6">
                  <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                    {isDone ? (
                      <Hanko label="DONE" sub="済" size="md" rotate={-14} />
                    ) : (
                      <span className="grid size-24 shrink-0 place-items-center rounded-full border-2 border-dashed border-sumi/35 text-eki">
                        <Icon name={step.icon} className="size-9" />
                      </span>
                    )}
                    <div>
                      <h3 className="font-display text-2xl leading-tight">{step.title}</h3>
                      <p className="mt-0.5 font-display text-xs tracking-[0.18em] text-shu" lang="ja" aria-hidden="true">
                        {step.kana}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 max-w-[34ch] text-[0.95rem] leading-relaxed text-sumi-soft">{step.body}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <ChatExample />
      </div>
    </section>
  );
}

/** Contoh percakapan di grup, ilustratif. */
function ChatExample() {
  const yen = 4980;
  const rp = yen * site.sampleRate;
  const fmt = (n: number) => n.toLocaleString("id-ID");
  return (
    <figure className="seigaiha bg-eki mt-20 grid gap-10 rounded-[28px] p-5 text-card sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:p-12">
      <figcaption>
        <p className="font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.05]">
          Kayak gini
          <br />
          kejadiannya.
        </p>
        <p className="mt-4 max-w-[40ch] leading-relaxed text-eki-soft">
          Hunter baru membelikan barang setelah kamu bilang TAKE dari foto labelnya. Barang yang beda atau
          kemahalan? Cukup jangan di-TAKE.
        </p>
        <p className="mt-6 text-xs font-extrabold tracking-[0.12em] text-eki-soft/80">
          CONTOH ILUSTRASI · KURS CONTOH {site.sampleRate}
        </p>
      </figcaption>

      <div className="flex flex-col gap-3 rounded-2xl bg-[#ece5d8] p-4 text-sumi sm:p-6">
        <Bubble side="right" who="Kamu">
          <b>Request:</b> figure kaiju edisi toko, di Akihabara. Kira-kira ¥4.980.
        </Bubble>
        <Bubble side="left" who="Hunter JTS">
          <PriceCard yen={yen} />
          <span className="mt-2 block">Ketemu! Ini barang &amp; labelnya.</span>
        </Bubble>
        <Bubble side="right" who="Kamu">
          <b className="font-display text-lg text-shu">TAKE!</b>
        </Bubble>
        <Bubble side="left" who="Hunter JTS">
          <span className="flex items-center gap-3">
            <Hanko label="DONE" size="sm" rotate={-8} trigger="static" />
            <span>
              Tagihan: ¥{fmt(yen)} × {site.sampleRate} ={" "}
              <b className="tabular whitespace-nowrap">Rp{fmt(rp)}</b>. Lunasi dalam 1×24 jam ya!
            </span>
          </span>
        </Bubble>
      </div>
    </figure>
  );
}

function Bubble({ side, who, children }: { side: "left" | "right"; who: string; children: React.ReactNode }) {
  const right = side === "right";
  return (
    <div className={`flex ${right ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-[0.95rem] leading-snug shadow-[0_1px_2px_rgb(22_19_15/0.12)] ${
          right ? "rounded-br-md bg-[#d7f7c5]" : "rounded-bl-md bg-white"
        }`}
      >
        <span className={`mb-1 block text-xs font-extrabold ${right ? "text-rail" : "text-eki"}`}>{who}</span>
        {children}
      </div>
    </div>
  );
}

/** Kartu harga POP toko Jepang, digambar sebagai pengganti foto label. */
function PriceCard({ yen }: { yen: number }) {
  return (
    <span className="relative block w-56 max-w-full -rotate-2 rounded-lg border-[3px] border-shu bg-pop px-4 pb-3 pt-2 text-sumi">
      <span className="block text-xs font-extrabold tracking-[0.1em]" lang="ja">
        店舗限定 · TOKO EDITION
      </span>
      <span className="tabular block font-display text-4xl leading-none text-shu">
        ¥{yen.toLocaleString("en-US")}
      </span>
      <span className="mt-1 block text-[0.7rem] font-extrabold" lang="ja">
        税込 (sudah termasuk pajak)
      </span>
    </span>
  );
}
