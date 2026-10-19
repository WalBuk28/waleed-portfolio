"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { caseStudies, navLinks, profile } from "@/lib/data";

type Item = {
  id: string;
  label: string;
  hint: string;
  action: () => void;
  keywords: string;
};

export function CommandPalette({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const go = (fn: () => void) => {
    setOpen(false);
    setQuery("");
    fn();
  };

  const items: Item[] = useMemo(() => {
    const jump = (href: string) => () => {
      if (window.location.pathname !== "/") {
        router.push(`/${href}`);
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
    };
    return [
      ...navLinks.map((l) => ({
        id: `nav-${l.href}`,
        label: l.label,
        hint: "Section",
        action: jump(l.href),
        keywords: l.label.toLowerCase(),
      })),
      ...caseStudies.map((c) => ({
        id: `work-${c.slug}`,
        label: c.title,
        hint: "Case study",
        action: () => router.push(`/work/${c.slug}`),
        keywords: [c.title, c.slug, c.category, ...c.tags].join(" ").toLowerCase(),
      })),
      {
        id: "email",
        label: "Email Waleed",
        hint: "Contact",
        action: () => {
          window.location.href = `mailto:${profile.email}`;
        },
        keywords: "email contact hire mail",
      },
      {
        id: "github",
        label: `GitHub: ${profile.handle}`,
        hint: "External",
        action: () => window.open(profile.github, "_blank"),
        keywords: "github code repo source",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        hint: "External",
        action: () => window.open(profile.linkedin, "_blank"),
        keywords: "linkedin connect",
      },
    ];
  }, [router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) => it.label.toLowerCase().includes(q) || it.keywords.includes(q)
    );
  }, [items, query]);

  // Global shortcut + focus management
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  useEffect(() => {
    if (open) {
      setActive(0);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setQuery(""); // a closed palette forgets its query, however it was closed
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setActive(0), [query]);

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const it = filtered[active];
      if (it) go(it.action);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]" onClick={() => setOpen(false)}>
      <div className="absolute inset-0 bg-ground/80" />
      <div
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onListKey}
        className="relative w-full max-w-lg bg-paper"
        role="dialog"
        aria-modal="true"
        aria-label="Search the site"
      >
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Jump to a section, case study or contact"
          className="w-full bg-ground px-5 py-4 text-ink outline-none placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent"
          aria-label="Search"
        />

        <ul className="max-h-[52vh] overflow-y-auto p-2">
          {filtered.length === 0 && <li className="px-3 py-8 text-center text-muted">No matches for “{query}”</li>}
          {filtered.map((it, i) => (
            <li key={it.id}>
              <button
                onMouseEnter={() => setActive(i)}
                onClick={() => go(it.action)}
                className={`flex min-h-[2.75rem] w-full items-baseline justify-between gap-4 px-3 py-2 text-left ${
                  active === i ? "bg-ground" : ""
                }`}
              >
                <span className={active === i ? "font-semibold" : ""}>{it.label}</span>
                <span className="flex-none text-small text-muted">{it.hint}</span>
              </button>
            </li>
          ))}
        </ul>

        <p className="flex justify-between gap-4 px-5 pb-4 pt-2 text-small text-muted">
          <span>Arrow keys to move, Enter to open</span>
          <span>Esc to close</span>
        </p>
      </div>
    </div>
  );
}
