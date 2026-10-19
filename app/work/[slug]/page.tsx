import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, profile } from "@/lib/data";
import { SiteChrome } from "@/components/SiteChrome";
import { Footer } from "@/components/Footer";
import { FlowDiagram } from "@/components/case/FlowDiagram";
import { KillChain } from "@/components/case/KillChain";
import { architectureSteps } from "@/components/case/steps";
import { contextLine } from "@/components/case/context";
import { EvidenceBlock } from "@/components/evidence/Evidence";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return { title: "Case study not found" };
  const path = `/work/${study.slug}`;
  return {
    title: study.title,
    description: study.summary,
    // The page's own tags, not the site-wide security keywords.
    keywords: [...study.tags, profile.name, profile.cvName],
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      siteName: "WalSec",
      title: study.title,
      description: study.summary,
    },
    twitter: {
      card: "summary_large_image",
      title: study.title,
      description: study.summary,
    },
  };
}

/** One row of the report: its heading in the left third, the body in the right two-thirds. */
function Row({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="wrap grid gap-5 pt-16 sm:pt-24 md:grid-cols-12 md:gap-x-[var(--gutter)]">
      <h2 id={id} className="text-lead font-bold leading-tight md:col-span-3">
        {title}
      </h2>
      <div className="min-w-0 md:col-span-9 lg:col-span-8 lg:col-start-5">{children}</div>
    </section>
  );
}

/**
 * A case study as the opened case file: the cover (context, title, links),
 * then the report in the order the content rules set: problem, what I did,
 * evidence, result with its method, limitations, links.
 */
export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  const idx = caseStudies.findIndex((c) => c.slug === slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];
  const limitations = study.sections.filter((s) => s.heading === "Limitations");
  const work = study.sections.filter((s) => s.heading !== "Limitations");
  const hasEvidence = !!(study.architecture || study.killChain || study.evidence?.length);

  return (
    <>
      <SiteChrome />
      <main id="main" className="pt-[var(--nav-h)]">
        <article>
          <header className="wrap pt-8 sm:pt-12">
            <Link href="/#work" className="link text-small">
              All case studies
            </Link>
            <p className="mt-8 w-fit bg-paper px-5 pb-2 pt-3 text-small sm:px-7 sm:[clip-path:polygon(0_100%,0.75rem_0,calc(100%-0.75rem)_0,100%_100%)]">
              {contextLine(study)}
            </p>
            <div className="grid gap-x-[var(--gutter)] gap-y-8 bg-paper px-5 pb-10 pt-8 sm:px-10 sm:pb-14 sm:pt-10 lg:grid-cols-12 lg:px-14">
              <div className="lg:col-span-7">
              <h1 className="t-display max-w-[20ch] text-head">{study.title}</h1>
              <p className="mt-6 max-w-[44ch] text-lead">{study.tagline}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
                {study.repos?.map((repo) => (
                  <a key={repo} href={repo} target="_blank" rel="noopener noreferrer" className="btn">
                    {study.repos!.length > 1 ? `Code: ${repo.split("/").pop()}` : "Code on GitHub"}
                  </a>
                ))}
                {study.repoNote && (
                  <>
                    <a
                      href={`mailto:${profile.email}?subject=${encodeURIComponent(`${study.title}: demo request`)}`}
                      className="btn"
                    >
                      Request a demo
                    </a>
                    <p className="text-muted">{study.repoNote}</p>
                  </>
                )}
              </div>
              </div>
              <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
                <h2 className="text-small text-muted">Summary</h2>
                <p className="mt-2">{study.summary}</p>
              </div>
            </div>
          </header>

          <Row id="context" title="Context">
            <p className="max-w-[62ch]">{study.context}</p>
          </Row>

          <Row id="problem" title="The problem">
            <p className="max-w-[62ch]">{study.problem}</p>
          </Row>

          <Row id="what-i-did" title="What I did">
            <p className="max-w-[62ch]">{study.approach}</p>
            <p className="mt-5 max-w-[62ch] text-small text-muted">Tools: {study.stack.join(", ")}.</p>
            <div className="mt-12 space-y-10">
              {work.map((s) => (
                <div key={s.heading}>
                  <h3 className="font-bold">{s.heading}</h3>
                  <p className="mt-2 max-w-[62ch]">{s.body}</p>
                  {s.bullets && (
                    <ul className="mt-4 max-w-[62ch] list-disc space-y-2 pl-5">
                      {s.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </Row>

          {hasEvidence && (
            <Row id="evidence" title="Evidence">
              <div className="space-y-14">
                {study.architecture && (
                  <FlowDiagram
                    caption={study.architecture.title}
                    steps={architectureSteps(study.architecture.nodes)}
                  />
                )}
                {study.killChain && <KillChain stages={study.killChain} />}
                {study.evidence?.map((e) => (
                  <EvidenceBlock key={e.caption} item={e} />
                ))}
              </div>
            </Row>
          )}

          <Row id="result" title="Result">
            <p className="max-w-[62ch]">{study.outcome}</p>
            {study.metrics.length > 0 && (
              <dl className="mt-10 grid gap-x-[var(--gutter)] gap-y-6 sm:grid-cols-2">
                {study.metrics.map((m) => (
                  <div key={m.label} className="bg-paper p-5">
                    <dt className="text-small text-muted">{m.label}</dt>
                    <dd className="t-display mt-2 text-lead tabular-nums">{m.value}</dd>
                    {m.sub && <dd className="mt-3 text-small">{m.sub}</dd>}
                  </div>
                ))}
              </dl>
            )}
          </Row>

          {limitations.length > 0 && (
            <Row id="limitations" title="Limitations">
              {limitations.map((s) => (
                <p key={s.heading} className="max-w-[62ch]">
                  {s.body}
                </p>
              ))}
            </Row>
          )}

          <Row id="links" title="Links">
            <ul className="space-y-3">
              {study.repos?.map((repo) => (
                <li key={repo}>
                  <a href={repo} target="_blank" rel="noopener noreferrer" className="link">
                    {repo.replace("https://", "")}
                  </a>
                </li>
              ))}
              {study.repoNote && <li className="text-muted">{study.repoNote}</li>}
              <li>
                Next case study:{" "}
                <Link href={`/work/${next.slug}`} className="link font-semibold">
                  {next.title}
                </Link>
              </li>
            </ul>
          </Row>
        </article>
      </main>
      <Footer />
    </>
  );
}
