import type { CaseStudy } from "@/lib/data";

// "Offensive security" → "offensive security", but "SOC platform" and "OT/ICS" keep their capitals
const lowerFirst = (p: string) => (/^[A-Z][a-z]/.test(p) ? p.charAt(0).toLowerCase() + p.slice(1) : p);

/** "Coursework (CSEC2003D) · Offensive security" + year → "Coursework (CSEC2003D), offensive security, 2025–26" */
export const contextLine = (c: CaseStudy) =>
  [c.category.split(" · ").map((p, i) => (i ? lowerFirst(p) : p)).join(", "), c.year].filter(Boolean).join(", ");
