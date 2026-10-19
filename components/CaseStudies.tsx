import Link from "next/link";
import type { CSSProperties } from "react";
import { caseStudies, indicators, type CaseStudy } from "@/lib/data";
import { EvidenceLookup } from "./EvidenceLookup";
import { EvidenceBlock } from "./evidence/Evidence";
import { FlowDiagram } from "./case/FlowDiagram";
import { architectureSteps, killChainSteps } from "./case/steps";
import { contextLine } from "./case/context";

// The first five (the order Waleed approved) are case files of their own;
// the rest share the last folder.
const FOLDERS = 5;

function Cover({ study }: { study: CaseStudy }) {
  if (study.cover === "architecture" && study.architecture)
    return <FlowDiagram caption={study.architecture.title} steps={architectureSteps(study.architecture.nodes)} />;
  if (study.cover === "killChain" && study.killChain)
    return (
      <FlowDiagram
        caption="The attack path, reconstructed from the packet captures, with the ATT&CK technique at each stage."
        steps={killChainSteps(study.killChain)}
      />
    );
  const first = study.evidence?.[0];
  return first ? <EvidenceBlock item={first} /> : null;
}

/** A folder: a tab with the title, then the paper body. On tall desktop screens the folders stack as you scroll. */
function Folder({ index, title, aside, children }: { index: number; title: string; aside?: string; children: React.ReactNode }) {
  return (
    <article
      style={{ "--i": index } as CSSProperties}
      className="[@media(min-width:1024px)_and_(min-height:860px)]:sticky [@media(min-width:1024px)_and_(min-height:860px)]:top-[calc(var(--nav-h)+var(--i)*4rem)]"
    >
      {/* the tab row is opaque ground, so a folder sliding over another hides what is beneath */}
      <div className="flex flex-col gap-1 bg-ground sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <h3 className="w-fit bg-paper px-5 pb-2 pt-3 text-lead font-bold leading-tight sm:px-7 sm:[clip-path:polygon(0_100%,0.75rem_0,calc(100%-0.75rem)_0,100%_100%)] lg:h-11 lg:whitespace-nowrap lg:pt-2.5">
          {title}
        </h3>
        {aside && <p className="pb-2 text-small text-muted max-sm:hidden">{aside}</p>}
      </div>
      <div className="bg-paper px-5 pb-8 pt-5 [--evi:var(--bg)] sm:px-7 lg:px-10 lg:pb-10 lg:pt-7">{children}</div>
    </article>
  );
}

export function CaseStudies() {
  const folders = caseStudies.slice(0, FOLDERS);
  const rest = caseStudies.slice(FOLDERS);
  return (
    <section id="work" aria-labelledby="work-title" className="wrap pt-24 sm:pt-32">
      <div className="grid gap-6 lg:grid-cols-12">
        <h2 id="work-title" className="t-display text-head lg:col-span-6">
          Ten case studies
        </h2>
        <div className="max-w-[56ch] space-y-4 lg:col-span-5 lg:col-start-8 lg:self-end">
          <p>
            Each one is written up like an incident report: the problem, what I did, the evidence, the result and
            how it was measured, and the limitations.
          </p>
          <p className="text-muted">
            Nine are university coursework or my final-year project; one is a personal build. Each page says which,
            and links its repo where it is public.
          </p>
        </div>
      </div>

      <div className="mt-14 space-y-6 [@media(min-width:1024px)_and_(min-height:860px)]:space-y-0">
        {folders.map((study, i) => (
          <Folder key={study.slug} index={i} title={study.title} aside={contextLine(study)}>
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-[var(--gutter)]">
              <div className="min-w-0 lg:col-span-7">
                <Cover study={study} />
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                <p className="text-small text-muted sm:hidden">{contextLine(study)}</p>
                <p className="mt-2 sm:mt-0">{study.summary}</p>
                <dl className="mt-6 space-y-3">
                  {study.metrics.slice(0, 3).map((m) => (
                    <div key={m.label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4">
                      <dt>{m.label}</dt>
                      <dd className="text-right font-bold tabular-nums">{m.value}</dd>
                      {m.sub && <dd className="col-span-2 text-small text-muted">{m.sub}</dd>}
                    </div>
                  ))}
                </dl>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link href={`/work/${study.slug}`} className="btn">
                    Read the case study
                  </Link>
                  {study.repos?.length ? (
                    <a href={study.repos[0]} target="_blank" rel="noopener noreferrer" className="link">
                      Code on GitHub
                    </a>
                  ) : (
                    study.repoNote && <span className="text-small text-muted">{study.repoNote}</span>
                  )}
                </div>
              </div>
            </div>
          </Folder>
        ))}

        <Folder index={FOLDERS} title={`${rest.length} more case studies`}>
          <ul className="grid gap-x-[var(--gutter)] gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((study) => (
              <li key={study.slug}>
                <Link href={`/work/${study.slug}`} className="link text-lead font-bold leading-tight">
                  {study.title}
                </Link>
                <p className="mt-2">{study.tagline}</p>
                <p className="mt-1 text-small text-muted">{contextLine(study)}</p>
              </li>
            ))}
          </ul>
        </Folder>

        <Folder index={FOLDERS + 1} title="Check an indicator">
          <EvidenceLookup />
          <details className="mt-12">
            <summary className="link w-fit cursor-pointer font-semibold">All {indicators.length} indicators</summary>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full border-collapse text-left text-small">
                <thead>
                  <tr>
                    {["Indicator", "Type", "Case study"].map((h) => (
                      <th key={h} scope="col" className="border-b border-muted/40 pb-2 pr-6 font-semibold text-muted">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {indicators.map((ind) => (
                    <tr key={ind.value}>
                      <td className="border-b border-muted/20 py-2 pr-6 align-top">
                        <code className="font-mono">{ind.value}</code>
                      </td>
                      <td className="border-b border-muted/20 py-2 pr-6 align-top">{ind.type}</td>
                      <td className="border-b border-muted/20 py-2 align-top">
                        <Link href={`/work/${ind.slug}`} className="link">
                          {caseStudies.find((c) => c.slug === ind.slug)?.title}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </Folder>
      </div>
    </section>
  );
}
