"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { navLinks } from "@/lib/site";
import { Icon } from "./Icon";

/** Menu burger untuk layar kecil. Panel turun di bawah header; tutup via tautan, Esc, atau ketuk latar. */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Tutup menu" : "Buka menu"}
        onClick={() => setOpen((v) => !v)}
        className="grid size-11 place-items-center bg-card transition-colors hover:bg-pop-soft"
      >
        <span aria-hidden="true" className="relative block h-3.5 w-5">
          <span
            className={`absolute left-0 h-[3px] w-5 rounded-full bg-sumi transition-transform duration-300 ease-out ${
              open ? "top-1.5 rotate-45" : "top-0"
            }`}
          />
          <span
            className={`absolute left-0 top-1.5 h-[3px] w-5 rounded-full bg-sumi transition-opacity duration-200 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute left-0 h-[3px] w-5 rounded-full bg-sumi transition-transform duration-300 ease-out ${
              open ? "top-1.5 -rotate-45" : "top-3"
            }`}
          />
        </span>
      </button>

      {open ? (
        <>
          <button
            type="button"
            aria-label="Tutup menu"
            tabIndex={-1}
            onClick={() => setOpen(false)}
            className="absolute inset-x-0 top-full h-[100dvh] cursor-default bg-sumi/40"
          />
          <nav
            id={panelId}
            aria-label="Menu"
            className="absolute inset-x-0 top-full border-b-2 border-sumi bg-card px-4 pb-6 pt-2 shadow-[0_24px_40px_-24px_rgb(22_19_15/0.5)] sm:px-6"
          >
            <ul className="divide-y-2 divide-dashed divide-sumi/15">
              {navLinks.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 font-display text-xl"
                  >
                    <span>
                      {n.label}
                      <span
                        className="ml-3 align-middle text-xs tracking-[0.16em] text-shu"
                        lang="ja"
                        aria-hidden="true"
                      >
                        {n.kana}
                      </span>
                    </span>
                    <Icon name="arrow" className="size-5 text-sumi-soft" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/gabung"
              onClick={() => setOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-shu px-6 py-4 font-display text-lg text-card shadow-[0_14px_28px_-12px_rgb(184_31_26/0.75)]"
            >
              JOIN NOW
              <Icon name="arrow" className="size-5" />
            </Link>
          </nav>
        </>
      ) : null}
    </div>
  );
}
