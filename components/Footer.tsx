import Link from "next/link";
import { profile } from "@/lib/data";
import { WalSecMark } from "./brand/WalSecMark";
import { Scallops } from "./ui/Scallops";

/**
 * Contact, set as the back of the card the home page opens with: a short
 * message and one action on the left, the address block with every way to
 * reach him on the right, the mark as the stamp, the imprint at the foot.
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
    <footer id="contact" aria-labelledby="contact-title" className="wrap pb-[var(--margin)] pt-24 sm:pt-40">
      <div className="mx-auto max-w-[1376px] text-field">
        <Scallops count={12} className="hidden sm:block" />
        <Scallops count={6} className="sm:hidden" />
      </div>
      <div className="mx-auto -mt-px max-w-[1376px] bg-field px-6 pb-8 pt-6 text-field-ink sm:px-12 sm:pb-10 sm:pt-8">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 id="contact-title" className="t-display text-head">
              Contact
            </h2>
            <p className="mt-6 max-w-[34ch]">Write to me about SOC Analyst and blue-team roles in the UAE.</p>
            <a href={`mailto:${profile.email}`} className="btn-ink mt-8">
              Email me
            </a>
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
