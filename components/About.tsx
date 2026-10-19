import { profile } from "@/lib/data";
import { WalSecMark } from "./brand/WalSecMark";

/**
 * About as a short letter in the first person, signed. The page's one
 * centred moment: the heading over a narrow reading column.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="wrap pt-24 sm:pt-40">
      <h2 id="about-title" className="t-display mx-auto max-w-[24ch] text-center text-head">
        A SOC analyst who can also write the tooling
      </h2>
      <div className="mx-auto mt-16 max-w-[36rem]">
        <WalSecMark className="h-11 w-auto" />
        <div className="mt-7 space-y-5 text-body leading-[1.55]">
          {profile.letter.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="mt-10 text-lead font-semibold">{profile.name}</p>
        <p className="text-small text-muted">
          {profile.role}, {profile.location}
        </p>
      </div>
    </section>
  );
}
