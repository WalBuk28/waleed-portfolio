"use client";

import Link from "next/link";
import { useState } from "react";
import { caseStudies, indicators, type Indicator } from "@/lib/data";

const titleOf = (slug: string) => caseStudies.find((c) => c.slug === slug)?.title ?? slug;

// Compare indicators the way an analyst types them: any case, defanged or
// not, with or without a scheme, a leading slash or a trailing path.
const norm = (v: string) =>
  v
    .trim()
    .toLowerCase()
    .replace(/\[\.\]/g, ".")
    .replace(/^h(?:tt|xx)ps?:\/\//, "")
    .replace(/^\/+|\/+$/g, "");

function find(query: string): Indicator[] {
  const q = norm(query);
  return indicators.filter((ind) =>
    [ind.value, ...(ind.aliases ?? [])].some((v) => {
      const n = norm(v);
      return n === q || q.startsWith(`${n}/`) || (/^t\d{4}$/.test(q) && n.startsWith(`${q}.`));
    }),
  );
}

/**
 * The page's one live thing: look up an indicator in the evidence published
 * on this site. Like the A-TIOC Hub, it answers from local evidence or says
 * there is none. Every indicator is also listed, each a link to its case
 * study, so the list works without JavaScript; with it, a click runs the
 * lookup instead.
 */
export function EvidenceLookup() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<{ query: string; hits: Indicator[] } | null>(null);
  const lookUp = (q: string) => q.trim() && setResult({ query: q.trim(), hits: find(q) });

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-[var(--gutter)]">
      <div className="lg:col-span-5">
        <p>
          Type an IP address, domain, CVE, ATT&amp;CK ID, file or service name. The lookup searches only the{" "}
          {indicators.length} indicators published in these case studies, and says so when it has nothing. It is
          a search of this site, not the A-TIOC Hub.
        </p>
        <form
          className="mt-6 flex flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            lookUp(query);
          }}
        >
          <label htmlFor="indicator" className="sr-only">
            Indicator
          </label>
          <input
            id="indicator"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="192.168.121.151 or T1190"
            autoComplete="off"
            spellCheck={false}
            className="min-h-[3rem] flex-1 bg-ground px-4 text-ink placeholder:text-muted focus-visible:outline-offset-0"
          />
          <button type="submit" className="btn">
            Look up
          </button>
        </form>
      </div>

      <div className="lg:col-span-6 lg:col-start-7">
        <div aria-live="polite">
        {result &&
          (result.hits.length ? (
            <ul className="space-y-5">
              {result.hits.map((hit) => (
                <li key={hit.value} className="bg-ground p-5">
                  <p className="text-small text-muted">{hit.type}</p>
                  <p className="mt-1">
                    <code className="break-words font-mono">{hit.value}</code>
                  </p>
                  <p className="mt-2">{hit.note}</p>
                  <Link href={`/work/${hit.slug}`} className="link mt-3 inline-block font-semibold">
                    {titleOf(hit.slug)}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="bg-ground p-5">
              <p className="text-muted">
                <code className="break-words font-mono">{result.query}</code>
              </p>
              <p className="mt-2 font-semibold">Insufficient local evidence.</p>
              <p className="mt-1">This indicator does not appear in any case study on this site.</p>
            </div>
          ))}
        </div>

        <p className={`text-small text-muted ${result ? "mt-8" : ""}`}>All {indicators.length} indicators on this site</p>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
          {indicators.map((ind) => (
            <li key={ind.value}>
              <a
                href={`/work/${ind.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  setQuery(ind.value);
                  lookUp(ind.value);
                }}
                className="link text-small"
              >
                <code className="font-mono">{ind.value}</code>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
