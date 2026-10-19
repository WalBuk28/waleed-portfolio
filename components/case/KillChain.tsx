import type { KillStage } from "@/lib/data";

/**
 * The reconstructed kill chain as an ordered list: each stage with its
 * ATT&CK technique and what the packets showed. Order is carried by the list
 * and the stage names, not by index numbers.
 */
export function KillChain({ stages }: { stages: KillStage[] }) {
  return (
    <figure>
      <ol className="space-y-8">
        {stages.map((s) => (
          <li key={s.stage} className="grid gap-2 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-10">
            <div>
              <h3 className="text-lead font-semibold leading-tight">{s.label}</h3>
              <p className="mt-1 text-small text-muted">{s.technique}</p>
            </div>
            <p className="max-w-[62ch]">{s.detail}</p>
          </li>
        ))}
      </ol>
      <figcaption className="mt-6 text-small text-ink">
        The kill chain, reconstructed from the packet captures: from the public web server into the OT network.
      </figcaption>
    </figure>
  );
}
