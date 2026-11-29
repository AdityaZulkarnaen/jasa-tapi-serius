"use client";

import { useEffect, useRef } from "react";

type HankoProps = {
  label: string;
  sub?: string;
  size?: "sm" | "md" | "lg";
  rotate?: number;
  /** "scroll": dicap saat terlihat. "now": dicap saat muncul (mis. setelah dicentang). "static": tanpa animasi. */
  trigger?: "scroll" | "now" | "static";
  className?: string;
};

const sizes = {
  sm: "size-14 text-[0.7rem]",
  md: "size-24 text-base",
  lg: "size-32 text-xl",
};

/** Stempel hanko merah. Terlihat tanpa JS; animasi hanya ditambahkan di klien. */
export function Hanko({ label, sub, size = "md", rotate = -12, trigger = "scroll", className = "" }: HankoProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || trigger === "static") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (trigger === "now") {
      el.classList.add("is-stamped");
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) return; // sudah terlihat saat load: biarkan diam

    el.classList.add("is-pending");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.remove("is-pending");
          el.classList.add("is-stamped");
          io.disconnect();
        }
      },
      { threshold: 0.9 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [trigger]);

  return (
    <div
      ref={ref}
      style={{ ["--stamp-rot" as string]: `${rotate}deg` }}
      className={`hanko relative grid shrink-0 place-items-center rounded-full ${sizes[size]} ${className}`}
      aria-label={`Cap ${label}`}
      role="img"
    >
      <span className="hanko-ring pointer-events-none absolute inset-0 rounded-full border-4 border-shu" />
      <span className="absolute inset-0 rounded-full border-[3px] border-shu mix-blend-multiply" />
      <span className="absolute inset-[9%] rounded-full border border-shu/80" />
      <span className="relative flex flex-col items-center font-display leading-none text-shu mix-blend-multiply">
        <span>{label}</span>
        {sub ? <span className="mt-1 text-[0.55em] tracking-[0.12em]">{sub}</span> : null}
      </span>
    </div>
  );
}
