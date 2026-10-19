/**
 * A row of semicircular scallops: the cut edge of a printed card or sheet.
 * Fills with currentColor, so set the text colour to the panel's colour.
 * `flip` turns it over for a bottom edge.
 */
export function Scallops({ count, flip, className }: { count: number; flip?: boolean; className?: string }) {
  const w = count * 100;
  let d = "M0,50";
  for (let i = 0; i < count; i++) d += ` A50,50 0 0 1 ${(i + 1) * 100},50`;
  return (
    <svg
      viewBox={`0 0 ${w} 50`}
      className={`block h-auto w-full ${flip ? "rotate-180" : ""} ${className ?? ""}`}
      aria-hidden
      focusable="false"
    >
      <path d={`${d} Z`} fill="currentColor" />
    </svg>
  );
}
