import type { Metadata } from "next";
import { JourneyGate } from "@/experience";
import { FlatSite } from "@/components/FlatSite";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * The 2D site stays server-rendered inside the gate (SEO, no-JS, a11y);
 * the 3D journey is opt-in (/journey or ?view=3d) and needs WebGL.
 */
export default function Home() {
  return (
    <JourneyGate>
      <FlatSite />
    </JourneyGate>
  );
}
