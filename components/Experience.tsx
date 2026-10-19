import { certifications, education, experience, profile } from "@/lib/data";
import { Scallops } from "./ui/Scallops";

// "Telstra (cyber security): responded to …" → ["Telstra (cyber security)", "Responded to …"]
const splitPoint = (p: string) => {
  const i = p.indexOf(": ");
  return i < 0 ? [p, ""] : [p.slice(0, i), p.charAt(i + 2).toUpperCase() + p.slice(i + 3)];
};

function Row({ name, value, children }: { name: string; value?: string; children?: React.ReactNode }) {
  return (
    <li className="grid gap-x-6 sm:grid-cols-[minmax(0,1fr)_auto]">
      <span className="font-semibold">{name}</span>
      {value && <span className="tabular-nums sm:text-right">{value}</span>}
      {children && <div className="mt-1 text-small text-muted sm:col-span-2">{children}</div>}
    </li>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-center text-lead font-bold">{title}</h3>
      <ul className="mt-6 space-y-5">{children}</ul>
    </div>
  );
}

/**
 * Experience and credentials as one printed sheet, set like a card: groups
 * centred, names left, dates right in tabular figures. The internship is the
 * only employment; the Forage simulations are labelled as simulations.
 */
export function Experience() {
  const [job, sims] = experience;
  return (
    <section id="experience" aria-labelledby="experience-title" className="wrap pt-24 sm:pt-40">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-[var(--gutter)]">
        <div className="lg:col-span-5 lg:self-start lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
          <h2 id="experience-title" className="t-display text-head">
            Experience and credentials
          </h2>
          <p className="mt-8 max-w-[44ch]">
            A cyber security internship, virtual job simulations labelled as such, a First Class degree and the
            certifications I hold or am working towards.
          </p>
        </div>

        <div className="text-paper lg:col-span-6 lg:col-start-7">
          <Scallops count={8} />
          <div className="-my-px space-y-14 bg-paper px-6 py-12 text-ink sm:px-14 sm:py-14">
            <Group title="Experience">
              <Row name={`${job.role}, ${job.company}`} value={job.period.replace(" 2025 – ", "–")}>
                <p>{job.location}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </Row>
            </Group>

            <Group title={`${sims.role}, ${sims.period}`}>
              {sims.points.map((p) => {
                const [name, what] = splitPoint(p);
                return (
                  <Row key={name} name={name}>
                    {what}
                  </Row>
                );
              })}
              <li className="text-small text-muted">
                {sims.location}. {sims.kind}.
              </li>
            </Group>

            <Group title="Education">
              <Row name={education.degree} value={education.period}>
                <p>
                  {education.result}, awarded {education.awarded}. {education.school}.
                </p>
              </Row>
            </Group>

            <Group title="Certifications">
              {certifications.map((c) => (
                <Row key={c.name} name={`${c.issuer} ${c.name}`} value={c.date}>
                  {c.detail}
                </Row>
              ))}
            </Group>

            <p className="text-center">
              Based in {profile.location}
              <br />
              {profile.availability}
            </p>
          </div>
          <Scallops count={8} flip />
        </div>
      </div>
    </section>
  );
}
