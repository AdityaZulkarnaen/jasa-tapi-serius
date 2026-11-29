import type { Metadata } from "next";
import { Suspense } from "react";
import { JoinFlow, JoinFlowWithParams } from "@/components/JoinFlow";
import { Crane, Petals } from "@/components/Scenery";

export const metadata: Metadata = {
  title: "Join JTS · Aturan main & grup WhatsApp",
  description: "Pilih grup Toys & Hobbies atau Fashion & Lifestyle, baca 11 aturan main JTS, lalu masuk grup WhatsApp.",
};

export default function GabungPage() {
  return (
    <>
      <section aria-labelledby="gabung-title" className="sky-dusk relative overflow-hidden border-b-2 border-sumi">
        <Petals />
        <Crane className="crane pointer-events-none absolute right-[6%] top-[18%] hidden w-24 -scale-x-100 md:block" />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <h1
            id="gabung-title"
            className="font-display text-[clamp(2.6rem,9vw,4.75rem)] leading-[0.95] tracking-[-0.03em]"
          >
            Sebelum join,
            <br />
            <span className="text-shu">kumpulkan 4 cap.</span>
          </h1>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed">
            Pilih grupmu, baca aturan mainnya, dan cap tiap bagian. Begitu kartumu lengkap, tombol ke grup
            WhatsApp terbuka.
          </p>
        </div>
      </section>
      <Suspense fallback={<JoinFlow initialGroup={null} />}>
        <JoinFlowWithParams />
      </Suspense>
    </>
  );
}
