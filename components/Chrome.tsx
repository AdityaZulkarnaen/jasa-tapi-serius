import Image from "next/image";
import Link from "next/link";
import { navLinks, site } from "@/lib/site";
import { Icon, type IconName } from "./Icon";
import { MobileNav } from "./MobileNav";
import { Skyline } from "./Scenery";

/** Papan keberangkatan LED: info event berjalan. */
export function DepartureBoard() {
  const items = [
    "次は ハンティング",
    `NEXT TRIP: ${site.event.title} ${site.event.label}`,
    "LINK BARU UNTUK JOIN JTS SEGERA DIBAGIKAN",
    "REQUEST · CEK LABEL · TAKE · DONE · BAYAR",
    "HAPPY HUNTING!",
  ];
  const line = items.join("   ◆   ") + "   ◆   ";
  return (
    <div className="overflow-hidden border-b-2 border-sumi bg-sumi" role="region" aria-label="Info trip">
      <p className="sr-only">
        Trip berikutnya: {site.event.title} {site.event.label}. Link baru untuk join JTS segera dibagikan.
      </p>
      <div aria-hidden="true" className="marquee-track flex w-max animate-marquee py-2">
        <span className="led-text whitespace-pre font-display text-sm">{line}</span>
        <span className="led-text whitespace-pre font-display text-sm">{line}</span>
      </div>
    </div>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-sumi bg-card/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="JTS, ke beranda">
          <Image src="/jts-logo.png" alt="" width={40} height={40} className="size-10" priority />
          <span className="leading-none">
            <span className="block font-display text-xl">JTS</span>
            <span className="hidden whitespace-nowrap text-[0.7rem] min-[420px]:block font-extrabold tracking-[0.08em] text-sumi-soft">
              JASA TETAP SERIUS
            </span>
          </span>
        </Link>
        <nav aria-label="Utama" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="rounded-full px-3 py-2 text-sm font-extrabold text-sumi-soft transition-colors hover:bg-pop-soft hover:text-sumi"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <Link
            href="/gabung"
            className="inline-flex whitespace-nowrap rounded-full bg-shu px-4 py-2.5 font-display sm:px-5 text-sm text-card shadow-[0_8px_16px_-8px_rgb(184_31_26/0.7)] transition-transform duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0.5"
          >
            JOIN NOW
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="text-card">
      <div className="bg-shu">
        <Skyline className="block h-[clamp(80px,11vw,170px)] w-full" />
      </div>
      <div className="bg-sumi">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6">
          <p className="font-display text-[clamp(3rem,13vw,6rem)] leading-[0.9] text-pop">
            HAPPY
            <br />
            HUNTING!
          </p>
          <div className="mt-12 grid gap-10 border-t border-card/15 pt-10 md:grid-cols-[1fr_auto]">
            <div className="flex items-start gap-4">
              <Image src="/jts-kaiju.png" alt="Logo JTS" width={72} height={72} className="size-18" />
              <div className="text-sm leading-relaxed text-card/75">
                <p className="font-display text-lg text-card">{site.longName}</p>
                <p className="max-w-sm">
                  Jastip dari toko-toko di Jepang lewat grup WhatsApp. Info paling update ada di Instagram & FB
                  @jtserius dan YouTube JTS TV.
                </p>
                <a
                  href={site.contact.phoneHref}
                  className="mt-3 inline-flex items-center gap-2 font-extrabold text-card underline decoration-pop decoration-2 underline-offset-4"
                >
                  <Icon name="phone" className="size-4" />
                  {site.contact.phoneDisplay}
                </a>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 md:grid-cols-1">
              {site.social.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 text-sm font-extrabold text-card/85 hover:text-pop"
                  >
                    <span className="grid size-9 place-items-center rounded-full border border-card/25 transition-colors group-hover:border-pop">
                      <Icon name={s.id as IconName} className="size-[18px]" />
                    </span>
                    <span>
                      {s.label}
                      <span className="block text-xs font-medium text-card/55">{s.handle}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-12 text-xs text-card/55">© {site.longName}. Prototype redesign, belum situs resmi.</p>
        </div>
      </div>
    </footer>
  );
}
