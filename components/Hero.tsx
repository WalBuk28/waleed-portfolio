import Link from "next/link";
import { caseStudies, education, profile } from "@/lib/data";

const flagship = caseStudies[0];
const withRepo = caseStudies.filter((c) => c.repos?.length).length;

/**
 * The first screen is one object: a card in the WalSec green, the signal,
 * set on the dark field. It answers the 10-second question (who, which role,
 * one line of proof) and offers one action: the flagship case study.
 */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="wrap flex items-center pb-4 pt-[calc(var(--nav-h)+1rem)] sm:pt-[calc(var(--nav-h)+3rem)] lg:min-h-[100svh] lg:pb-12 lg:pt-[calc(var(--nav-h)+1rem)]"
    >
      <div className="mx-auto flex w-full max-w-[64rem] flex-col justify-between gap-10 bg-field p-5 text-field-ink [container-type:inline-size] sm:p-10 lg:min-h-[62svh]">
        <h1 id="hero-title" className="t-display text-[20.8cqw] sm:whitespace-nowrap sm:text-[12.6cqw]">
          Signal through <br className="sm:hidden" />
          the noise
        </h1>

        <div className="grid gap-6 text-lead sm:grid-cols-2 sm:gap-10">
          <p className="font-bold leading-[1.15]">
            {profile.name}
            <br />
            {profile.role}
            <br />
            <span className="font-normal">{profile.location}</span>
          </p>
          <p className="max-w-[30ch] leading-[1.25]">{profile.pitch}</p>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <p className="text-small font-semibold">
            {education.result}, {education.degree}
            <br />
            {caseStudies.length} case studies, {withRepo} with public repos
          </p>
          <div className="flex flex-col gap-x-10 gap-y-5 sm:flex-row sm:items-center">
            <Link href={`/work/${flagship.slug}`} className="btn-ink">
              Read the A-TIOC case study
            </Link>
            <a href="#work" className="link self-start font-semibold sm:self-auto">
              All {caseStudies.length} case studies
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
