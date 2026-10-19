import Link from "next/link";
import { caseStudies, skillGroups } from "@/lib/data";

const titleOf = (slug: string) => caseStudies.find((c) => c.slug === slug)?.title ?? slug;

/**
 * Skills on the green field: one giant word, then a bar per group that opens
 * to the tools and to the case studies where the work can be checked. No
 * self-ratings anywhere.
 */
export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mt-24 bg-field text-field-ink sm:mt-40">
      <div className="wrap py-20 sm:py-28">
        <div className="mx-auto max-w-[40rem] [container-type:inline-size]">
          <h2 id="skills-title" className="t-display -ml-[0.04em] text-[55cqw] leading-[0.8]">
            Skills
          </h2>
          <p className="mt-8 max-w-[52ch]">
            Deepest in threat intelligence and network forensics, with offensive testing, secure development,
            applied AI and cryptography alongside. No self-ratings: each group links to the case studies where you
            can check the work.
          </p>

          <div className="mt-8 space-y-1.5">
            {skillGroups.map((g, i) => (
              <details key={g.title} open={i === 0} className="group bg-ground text-ink">
                <summary className="flex min-h-[3.5rem] cursor-pointer list-none items-center justify-between gap-4 px-5 font-semibold [&::-webkit-details-marker]:hidden">
                  {g.title}
                  <span aria-hidden className="text-lead leading-none text-muted group-open:hidden">
                    +
                  </span>
                  <span aria-hidden className="hidden text-lead leading-none text-muted group-open:inline">
                    −
                  </span>
                </summary>
                <div className="px-5 pb-6 pt-1">
                  <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    {g.skills.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <p className="mt-5 text-small text-muted">Check it in:</p>
                  <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
                    {g.evidence.map((slug) => (
                      <li key={slug}>
                        <Link href={`/work/${slug}`} className="link">
                          {titleOf(slug)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
