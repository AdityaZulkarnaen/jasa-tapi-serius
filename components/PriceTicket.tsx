"use client";

import { useId, useState } from "react";
import { site } from "@/lib/site";

const toNumber = (v: string) => Number(v.replace(/[^\d]/g, "")) || 0;

/** Tiket kereta (切符) yang berfungsi sebagai kalkulator ¥ → Rp. */
export function PriceTicket() {
  const [yen, setYen] = useState("7200");
  const [rate, setRate] = useState(String(site.sampleRate));
  const yenId = useId();
  const rateId = useId();
  const total = toNumber(yen) * toNumber(rate);

  return (
    <div className="relative mx-auto w-full max-w-md -rotate-1">
      <div className="ticket-edge rounded-2xl bg-[#dff1e8] shadow-[0_18px_40px_-18px_rgb(22_19_15/0.45)]">
        <div className="flex items-center justify-between rounded-t-2xl bg-rail px-6 py-3 text-card">
          <span className="font-display text-sm tracking-[0.12em]">TIKET HITUNG HARGA</span>
          <span className="font-display text-sm" lang="ja">
            乗車券
          </span>
        </div>

        <div className="grid gap-4 px-6 py-6">
          <label htmlFor={yenId} className="block">
            <span className="text-xs font-extrabold tracking-[0.12em] text-rail">HARGA DI LABEL</span>
            <span className="mt-1 flex items-center gap-2 rounded-xl border-2 border-sumi bg-card px-4 py-2 focus-within:border-eki">
              <span className="font-display text-2xl text-sumi-soft">¥</span>
              <input
                id={yenId}
                inputMode="numeric"
                value={yen}
                onChange={(e) => setYen(e.target.value.replace(/[^\d]/g, "").slice(0, 7))}
                className="tabular w-full bg-transparent font-display text-3xl outline-none"
                aria-describedby={`${yenId}-hint`}
              />
            </span>
          </label>

          <label htmlFor={rateId} className="block">
            <span className="text-xs font-extrabold tracking-[0.12em] text-rail">KURS (CONTOH)</span>
            <span className="mt-1 flex items-center gap-2 rounded-xl border-2 border-sumi/40 bg-card px-4 py-2 focus-within:border-eki">
              <span className="whitespace-nowrap font-display text-lg text-sumi-soft">× Rp</span>
              <input
                id={rateId}
                inputMode="numeric"
                value={rate}
                onChange={(e) => setRate(e.target.value.replace(/[^\d]/g, "").slice(0, 4))}
                className="tabular w-full bg-transparent font-display text-xl outline-none"
              />
            </span>
          </label>
        </div>

        <div className="mx-6 border-t-2 border-dashed border-sumi/30" />

        <div className="px-6 pb-6 pt-5" aria-live="polite">
          <span className="text-xs font-extrabold tracking-[0.12em] text-rail">YANG KAMU BAYAR</span>
          <p className="tabular font-display text-[clamp(2.2rem,8vw,3.2rem)] leading-tight text-shu">
            Rp{total.toLocaleString("id-ID")}
          </p>
          <p id={`${yenId}-hint`} className="mt-1 text-sm text-sumi-soft">
            Ganti angkanya sesukamu buat simulasi.
          </p>
        </div>
      </div>
    </div>
  );
}
