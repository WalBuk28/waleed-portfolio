import type { Evidence } from "@/lib/data";

/**
 * Evidence blocks: real data from a case study or its public repo, drawn in
 * the site's own type and colour. Each is a <figure> whose caption says what
 * it shows and where it comes from. Blocks sit on paper inside a case file
 * and on the ground on a case page; `--evi` is the tone of their inner
 * surfaces (set by the parent, defaults to paper).
 */
export function EvidenceBlock({ item, className }: { item: Evidence; className?: string }) {
  return (
    <figure className={className}>
      <EvidenceBody item={item} />
      <figcaption className="mt-4 max-w-[62ch] text-small">
        <span className="text-ink">{item.caption}</span>{" "}
        <span className="text-muted">Source: {item.source}</span>
      </figcaption>
    </figure>
  );
}

function EvidenceBody({ item }: { item: Evidence }) {
  switch (item.kind) {
    case "image":
      return (
        // eslint-disable-next-line @next/next/no-img-element -- static export of a fixed-size capture
        <img
          src={item.src}
          width={item.width}
          height={item.height}
          alt={item.alt}
          loading="lazy"
          className="block h-auto w-full"
        />
      );
    case "severity":
      return <SeverityBars levels={item.levels} />;
    case "maturity":
      return <MaturityGrid domains={item.domains} target={item.target} />;
    case "table":
      return <EvidenceTable head={item.head} rows={item.rows} />;
    case "code":
      return (
        <pre className="overflow-x-auto bg-[var(--evi,var(--paper))] p-5 font-mono text-small leading-relaxed text-ink">
          <code>{item.code}</code>
        </pre>
      );
  }
}

function SeverityBars({ levels }: { levels: { label: string; count: number }[] }) {
  const max = Math.max(...levels.map((l) => l.count));
  return (
    <ul className="space-y-3">
      {levels.map((l) => (
        <li key={l.label} className="grid grid-cols-[5.5rem_1fr_2.5rem] items-center gap-3">
          <span className="text-body">{l.label}</span>
          <span className="block h-7 bg-[var(--evi,var(--paper))]">
            <span className="block h-full bg-accent" style={{ width: `${(l.count / max) * 100}%` }} />
          </span>
          <span className="text-right text-body font-semibold tabular-nums">{l.count}</span>
        </li>
      ))}
    </ul>
  );
}

type Domain = { name: string; params: { id: string; name: string; score: number; target: number }[] };

function MaturityGrid({ domains, target }: { domains: Domain[]; target: string }) {
  return (
    <div>
      <ul className="space-y-5">
        {domains.map((d) => {
          const met = d.params.filter((p) => p.score >= p.target).length;
          return (
            <li key={d.name}>
              <p className="flex items-baseline justify-between gap-4 text-body">
                <span className="font-semibold">{d.name}</span>
                <span className="tabular-nums text-muted">
                  {met} of {d.params.length} at {target}
                </span>
              </p>
              <span aria-hidden className="mt-2 flex flex-wrap gap-1">
                {d.params.map((p) => (
                  <span
                    key={p.id}
                    title={`${p.id} ${p.name}: ${p.score} (target ${p.target})`}
                    className={`block h-7 w-7 ${p.score >= p.target ? "bg-accent" : "bg-[var(--evi,var(--paper))]"}`}
                  />
                ))}
              </span>
            </li>
          );
        })}
      </ul>
      <p aria-hidden className="mt-4 flex items-center gap-2 text-small text-muted">
        <span className="inline-block h-3.5 w-3.5 bg-accent" /> at or above {target}
      </p>
      <details className="mt-4 text-small">
        <summary className="link cursor-pointer font-semibold">All {domains.reduce((n, d) => n + d.params.length, 0)} scores</summary>
        <EvidenceTable
          head={["Parameter", "Score", target]}
          rows={domains.flatMap((d) => d.params.map((p) => [`${p.id} ${p.name}`, String(p.score), String(p.target)]))}
          className="mt-3"
        />
      </details>
    </div>
  );
}

/** `backticks` in a cell mark literal text (indicators, test names, paths). */
function Cell({ text }: { text: string }) {
  const parts = text.split("`");
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? (
          <code key={i} className="break-words font-mono text-[0.92em]">
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}

function EvidenceTable({ head, rows, className }: { head: string[]; rows: string[][]; className?: string }) {
  return (
    <div className={`overflow-x-auto ${className ?? ""}`}>
      <table className="w-full border-collapse text-left text-small">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="border-b border-muted/40 pb-2 pr-6 align-bottom font-semibold text-muted">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.join("|")}>
              {r.map((cell, i) => (
                <td key={i} className="border-b border-muted/20 py-2.5 pr-6 align-top tabular-nums">
                  <Cell text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
