import Image from "next/image";
import Link from "next/link";
import { Countdown } from "@/components/Countdown";
import { HowToBuy } from "@/components/HowToBuy";
import { Icon } from "@/components/Icon";
import { Crane, HeroScene, Petals } from "@/components/Scenery";
import { Faq, Groups, KeyRules, Pricing } from "@/components/Sections";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />
      <HowToBuy />
      <Groups />
      <Pricing />
      <KeyRules />
      <Faq />
      <ClosingCta />
    </>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="sky-dusk relative overflow-hidden border-b-2 border-sumi">
      <Petals />
      <Crane className="crane pointer-events-none absolute left-[48%] top-[6%] hidden w-20 md:block lg:left-[50%] lg:top-[9%] lg:w-24" />
      <Crane
        className="crane pointer-events-none absolute right-[4%] top-[47%] w-14 -scale-x-100 md:right-[2%] md:top-[50%] md:w-16"
        style={{ animationDelay: "-3s" }}
      />
      <p
        aria-hidden="true"
        lang="ja"
        className="pointer-events-none absolute right-3 top-6 hidden font-display text-sm tracking-[0.5em] text-sumi/40 [writing-mode:vertical-rl] xl:block"
      >
        ジャスティップ・ジャパン
      </p>
      <div className="relative z-10 mx-auto grid max-w-6xl gap-12 px-4 pt-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10 lg:pt-20">
        <div>
          <h1
            id="hero-title"
            className="font-display text-[clamp(3.4rem,13vw,6rem)] leading-[0.92] tracking-[-0.03em] text-sumi"
          >
            SIAP-SIAP
            <br />
            <span className="text-shu">DHUAR!</span>
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-sumi sm:text-xl">
            Titip belanja langsung dari toko di Jepang. Kamu request, hunter JTS datang ke tokonya, kirim foto label
            harganya, baru dibelikan setelah kamu bilang <b>TAKE</b>.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/gabung"
              className="inline-flex items-center gap-3 rounded-full bg-shu px-8 py-4 font-display text-xl text-card shadow-[0_14px_28px_-12px_rgb(184_31_26/0.75)] transition-transform duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0"
            >
              JOIN NOW
              <Icon name="arrow" className="size-6" />
            </Link>
            <Link
              href="#cara"
              className="inline-flex items-center gap-2 rounded-full border-[3px] border-sumi bg-card/70 px-6 py-3.5 font-extrabold transition-colors hover:bg-sumi hover:text-pop"
            >
              Lihat cara belanja
              <Icon name="arrowDown" className="size-5" />
            </Link>
          </div>
        </div>

        <TripTicket />
      </div>
      {/* Pemandangan: hinomaru terbit di belakang Fuji, pagoda, torii, sakura. */}
      <HeroScene className="relative -mt-6 block h-[clamp(230px,42vw,560px)] w-full sm:-mt-10 lg:-mt-[4vw]" />
    </section>
  );
}

/** Tiket trip: event, tanggal, countdown, dan cap logo JTS. */
function TripTicket() {
  return (
    <div className="relative mx-auto w-full max-w-[26rem] rotate-2 lg:mr-0">
      <div className="ticket-edge rounded-[22px] bg-card shadow-[0_28px_50px_-24px_rgb(22_19_15/0.55)]">
        <div className="flex items-center justify-between rounded-t-[22px] bg-eki px-6 py-3.5 text-card">
          <span className="font-display text-sm tracking-[0.14em]">JTS HUNTING TRIP</span>
        </div>

        <div className="px-6 pb-6 pt-5">
          <p className="text-xs font-extrabold tracking-[0.14em] text-sumi-soft">EVENT</p>
          <p className="font-display text-[1.9rem] leading-[1.05]">{site.event.title}</p>

          <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
            <div>
              <p className="text-xs font-extrabold tracking-[0.14em] text-sumi-soft">MULAI</p>
              <p className="tabular font-display text-[clamp(1.5rem,7vw,1.9rem)]">1 DEC</p>
            </div>
            <span className="grid size-10 place-items-center rounded-full bg-pop">
              <Icon name="arrow" className="size-5" />
            </span>
            <div className="text-right">
              <p className="text-xs font-extrabold tracking-[0.14em] text-sumi-soft">SELESAI</p>
              <p className="tabular whitespace-nowrap font-display text-[clamp(1.5rem,7vw,1.9rem)]">14 DEC</p>
            </div>
          </div>

          <div className="my-5 border-t-2 border-dashed border-sumi/25" />

          <Countdown start={site.event.start} end={site.event.end} />

          <p className="mt-5 text-sm leading-relaxed text-sumi-soft">
            Hunting live di grup WhatsApp. Link baru untuk join sedang disiapkan.
          </p>
        </div>
      </div>

      <Image
        src="/jts-kaiju.png"
        alt=""
        width={120}
        height={120}
        className="absolute -right-3 -top-9 size-20 rotate-12 drop-shadow-[0_8px_10px_rgb(22_19_15/0.25)] sm:-right-8 sm:-top-12 sm:size-24"
      />
    </div>
  );
}

function ClosingCta() {
  return (
    <section
      aria-labelledby="closing-title"
      className="relative overflow-hidden border-t-2 border-sumi bg-shu text-card"
    >
      <Petals />
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between lg:py-20">
        <h2
          id="closing-title"
          className="font-display text-[clamp(2rem,5.5vw,3.5rem)] leading-[1.02] tracking-[-0.02em]"
        >
          Udah tahu mau
          <br />
          titip apa?
        </h2>
        <Link
          href="/gabung"
          className="inline-flex items-center gap-3 rounded-full bg-card px-8 py-4 font-display text-xl text-shu shadow-[0_14px_28px_-12px_rgb(22_19_15/0.6)] transition-transform duration-200 ease-out hover:-translate-y-0.5"
        >
          JOIN NOW
          <Icon name="arrow" className="size-6" />
        </Link>
      </div>
    </section>
  );
}
