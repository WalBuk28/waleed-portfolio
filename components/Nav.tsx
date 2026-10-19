"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { navLinks, profile } from "@/lib/data";
import { WalSecMark } from "./brand/WalSecMark";

/**
 * A plain bar: the mark and wordmark, the five section links, a trigger for
 * the command palette and one action (the CV). Solid ground, no lines.
 */
export function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  // Hash links only scroll on the homepage; elsewhere route home first.
  const linkHref = (href: string) => (isHome ? href : `/${href}`);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ground">
      <nav aria-label="Main" className="wrap flex h-[var(--nav-h)] items-center justify-between gap-6">
        <a
          href={isHome ? "#top" : "/"}
          className="inline-flex items-center gap-2.5 text-lg font-bold text-ink"
        >
          <WalSecMark className="h-8 w-auto" />
          WalSec
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={linkHref(l.href)}
              className="text-base text-ink underline-offset-[0.3em] hover:underline"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <button
            onClick={onOpenPalette}
            className="hidden text-base text-muted underline-offset-[0.3em] hover:text-ink hover:underline lg:inline"
            aria-label="Search the site (Ctrl+K)"
          >
            Search
          </button>
          <a href={profile.cv} download="Muhammad_Waleed_CV.pdf" className="btn hidden sm:inline-flex">
            Download CV
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="min-h-[2.75rem] px-1 text-base font-semibold text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="bg-ground pb-6 md:hidden">
          <ul className="wrap flex flex-col">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={linkHref(l.href)}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 text-lead font-semibold text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-4">
              <a
                href={profile.cv}
                download="Muhammad_Waleed_CV.pdf"
                onClick={() => setOpen(false)}
                className="btn w-full"
              >
                Download CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
