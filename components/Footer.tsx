import Link from "next/link";
import { profile, education } from "@/lib/data";
import { WalSecMark } from "./brand/WalSecMark";

/** Twelve semicircular scallops (six on a phone) along the top edge of the card. */
function Scallops({ count, className }: { count: number; className?: string }) {
  const w = count * 100;
  let d = "M0,50";
  for (let i = 0; i < count; i++) d += ` A50,50 0 0 1 ${(i + 1) * 100},50`;
  return (
    <svg viewBox={`0 0 ${w} 50`} className={`block h-auto w-full ${className ?? ""}`} aria-hidden focusable="false">
      <path d={`${d} Z`} fill="currentColor" />
    </svg>
  );
}

/**
 * The back of the card the home page opens with: the name returns, the
 * address block holds every way to reach him, the mark is the stamp.
 */
export function Footer() {
  const year = new Date().getFullYear();
  const rows: { label: string; href: string; external?: boolean; download?: string }[] = [
    { label: profile.email, href: `mailto:${profile.email}` },
    { label: "LinkedIn", href: profile.linkedin, external: true },
    { label: `GitHub: ${profile.handle}`, href: profile.github, external: true },
    { label: "Download CV (PDF)", href: profile.cv, download: "Muhammad_Waleed_CV.pdf" },
  ];

  return (
    <footer className="wrap pb-[var(--margin)] pt-24 sm:pt-32">
      <div className="mx-auto max-w-[1376px] text-field">
        <Scallops count={12} className="hidden sm:block" />
        <Scallops count={6} className="sm:hidden" />
      </div>
      <div className="mx-auto -mt-px max-w-[1376px] bg-field px-6 pb-8 pt-6 text-field-ink sm:px-12 sm:pb-10 sm:pt-8">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="t-display text-head">{profile.name}</p>
            <p className="mt-6 max-w-[34ch] text-body">
              {profile.role} in Dubai. {education.degree}, {education.result}.
            </p>
          </div>

          <div className="relative md:pr-28">
            <WalSecMark
              color="currentColor"
              className="mb-8 h-20 w-auto bg-field md:absolute md:right-0 md:top-0 md:mb-0 md:h-24"
            />
            <ul className="space-y-3 text-lead">
              {rows.map((r) => (
                <li key={r.label}>
                  <a
                    href={r.href}
                    className="link break-words font-semibold"
                    {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    {...(r.download ? { download: r.download } : {})}
                  >
                    {r.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/journey" className="link font-semibold">
                  3D version
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-16 text-center text-small">
          © {year} {profile.fullName}
        </p>
      </div>
    </footer>
  );
}
