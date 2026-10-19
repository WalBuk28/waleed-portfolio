export type FlowStep = { title: string; sub?: string; strong?: boolean };

/**
 * A left-to-right sequence of steps (a data flow or an attack path) that
 * wraps on narrow screens. Rendered statically, so it is always visible. The
 * one `strong` step takes the accent. Blocks use `--evi` for their tone
 * (paper on the ground, ground inside a paper case file).
 */
export function FlowDiagram({ caption, steps }: { caption: string; steps: FlowStep[] }) {
  return (
    <figure>
      <ol className="flex flex-col sm:flex-row sm:flex-wrap sm:items-stretch sm:gap-y-3">
        {steps.map((s, i) => (
          <li key={s.title} className="flex flex-col sm:flex-row sm:items-stretch">
            <div
              className={`px-4 py-3 sm:min-w-[8.5rem] sm:max-w-[13rem] ${
                s.strong ? "bg-accent text-accent-ink" : "bg-[var(--evi,var(--paper))] text-ink"
              }`}
            >
              <p className="font-semibold leading-snug">{s.title}</p>
              {s.sub && <p className={`mt-1 text-small ${s.strong ? "" : "text-muted"}`}>{s.sub}</p>}
            </div>
            {i < steps.length - 1 && (
              <span aria-hidden className="grid h-8 place-items-center text-lead text-muted sm:h-auto sm:w-8">
                <span className="sm:hidden">↓</span>
                <span className="max-sm:hidden">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-small text-ink">{caption}</figcaption>
    </figure>
  );
}
