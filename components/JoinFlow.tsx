"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ruleGroups, site, type GroupId } from "@/lib/site";
import { Hanko } from "./Hanko";
import { Icon } from "./Icon";

const isGroupId = (v: string | null): v is GroupId => site.groups.some((g) => g.id === v);

export function JoinFlowWithParams() {
  const params = useSearchParams();
  const g = params.get("grup");
  return <JoinFlow initialGroup={isGroupId(g) ? g : null} />;
}

export function JoinFlow({ initialGroup }: { initialGroup: GroupId | null }) {
  const [group, setGroup] = useState<GroupId | null>(initialGroup);
  const [stamped, setStamped] = useState<Record<string, boolean>>({});

  const count = ruleGroups.filter((r) => stamped[r.id]).length;
  const allStamped = count === ruleGroups.length;
  const chosen = site.groups.find((g) => g.id === group) ?? null;
  const ready = allStamped && chosen !== null;

  const missing = [
    !chosen ? "pilih grup" : null,
    !allStamped ? `kumpulkan ${ruleGroups.length - count} cap lagi` : null,
  ].filter(Boolean);

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-24 pt-10 sm:px-6 lg:grid-cols-[1fr_22rem] lg:gap-12 lg:pt-14">
      <div className="flex flex-col gap-14">
        {/* 1. Pilih grup */}
        <section aria-labelledby="pilih-title">
          <h2 id="pilih-title" className="font-display text-3xl leading-tight sm:text-4xl">
            Mau join grup yang mana?
          </h2>
          <div role="radiogroup" aria-labelledby="pilih-title" className="mt-6 grid gap-4 sm:grid-cols-2">
            {site.groups.map((g) => {
              const active = group === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setGroup(g.id)}
                  className={`flex items-center gap-4 rounded-[22px] border-[3px] p-4 text-left transition-colors duration-200 ${
                    active ? "border-sumi bg-pop" : "border-sumi/25 bg-card hover:border-sumi"
                  }`}
                >
                  <span
                    className={`grid size-7 shrink-0 place-items-center rounded-full border-[3px] ${
                      active ? "border-sumi bg-sumi" : "border-sumi/40"
                    }`}
                  >
                    {active ? <span className="size-2.5 rounded-full bg-pop" /> : null}
                  </span>
                  <span>
                    <span className="block font-display text-xl leading-tight">{g.name}</span>
                    <span className="mt-1 block text-sm leading-snug text-sumi-soft">{g.blurb}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. Aturan sebagai checkpoint rally */}
        <section aria-labelledby="aturan-title">
          <h2 id="aturan-title" className="font-display text-3xl leading-tight sm:text-4xl">
            11 aturan main JTS
          </h2>
          <p className="mt-3 max-w-[56ch] leading-relaxed text-sumi-soft">
            Baca tiap bagian, lalu tekan tombol cap kalau sudah paham. Empat cap terkumpul, pintu grup terbuka.
          </p>

          <ol className="mt-8 flex flex-col gap-6">
            {ruleGroups.map((rg) => {
              const done = !!stamped[rg.id];
              return (
                <li
                  key={rg.id}
                  className={`rounded-[28px] border-[3px] bg-card p-5 transition-colors duration-300 sm:p-7 ${
                    done ? "border-shu" : "border-sumi"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-2xl leading-tight sm:text-[1.7rem]">
                      {rg.title}
                      <span className="mt-1 block text-xs tracking-[0.2em] text-shu" lang="ja" aria-hidden="true">
                        {rg.kana}
                      </span>
                    </h3>
                    <span className="grid size-16 shrink-0 place-items-center rounded-full border-2 border-dashed border-sumi/30">
                      {done ? <Hanko label="OK" size="sm" rotate={-10} trigger="now" /> : null}
                    </span>
                  </div>

                  <ul className="mt-5 flex flex-col divide-y-2 divide-dashed divide-sumi/15">
                    {rg.rules.map((r) => (
                      <li key={r.no} className="grid grid-cols-[2.5rem_1fr] gap-3 py-4 first:pt-0 last:pb-0">
                        <span className="tabular font-display text-xl leading-tight text-eki">{r.no}.</span>
                        <div>
                          <p className="font-display leading-tight">{r.name}</p>
                          <p className="mt-1.5 max-w-[62ch] leading-relaxed text-sumi-soft">{r.text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {rg.id === "bayar" ? (
                    <p className="mt-5 rounded-2xl bg-pop-soft px-4 py-3 text-sm leading-relaxed">
                      <b>Rekening pembayaran:</b> {site.contact.bank}
                    </p>
                  ) : null}

                  <button
                    type="button"
                    aria-pressed={done}
                    onClick={() => setStamped((s) => ({ ...s, [rg.id]: !s[rg.id] }))}
                    className={`mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 font-extrabold transition-colors duration-200 ${
                      done
                        ? "border-2 border-shu bg-card text-shu hover:bg-shu/5"
                        : "bg-sumi text-card hover:bg-eki"
                    }`}
                  >
                    {done ? "Sudah dicap · batalkan" : "Paham! Cap di sini"}
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      </div>

      {/* 3. Kartu rally + pintu grup */}
      <aside aria-labelledby="kartu-title" className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-[28px] border-[3px] border-sumi bg-pop p-6">
          <h2 id="kartu-title" className="font-display text-2xl leading-tight">
            Kartu rally kamu
          </h2>
          <p className="mt-1 text-sm font-extrabold text-sumi/75" aria-live="polite">
            {count}/{ruleGroups.length} cap terkumpul
            {chosen ? ` · grup ${chosen.name}` : ""}
          </p>

          <ul className="mt-5 grid grid-cols-4 gap-2">
            {ruleGroups.map((rg) => (
              <li key={rg.id} className="flex flex-col items-center gap-1.5">
                <span className="grid size-16 place-items-center rounded-full border-2 border-dashed border-sumi/40 bg-card">
                  {stamped[rg.id] ? <Hanko label="OK" size="sm" rotate={-10} trigger="now" /> : null}
                </span>
                <span className="text-center text-[0.7rem] font-extrabold leading-tight">{rg.title}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t-2 border-dashed border-sumi/30 pt-5">
            {ready && chosen ? (
              <a
                href={chosen.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-shu px-5 py-4 text-center font-display text-lg text-card shadow-[0_14px_28px_-12px_rgb(184_31_26/0.75)] transition-transform duration-200 ease-out hover:-translate-y-0.5"
              >
                Masuk grup {chosen.name}
                <Icon name="arrow" className="size-5" />
              </a>
            ) : (
              <>
                <button
                  type="button"
                  disabled
                  className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-sumi/10 px-5 py-4 font-display text-lg text-sumi/75"
                >
                  <Icon name="lock" className="size-5" />
                  Pintu grup terkunci
                </button>
                <p className="mt-3 text-center text-sm font-extrabold text-sumi/75">
                  Tinggal {missing.join(" & ")}.
                </p>
              </>
            )}
            <p className="mt-4 text-xs leading-relaxed text-sumi/70">
              Dengan masuk grup, kamu setuju dengan 11 aturan main JTS di halaman ini.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
