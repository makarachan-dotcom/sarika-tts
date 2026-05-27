import type { Metadata } from "next";
import { StudioWorkspace } from "@/components/studio/StudioWorkspace";

export const metadata: Metadata = {
  title: "Studio",
  description: "Compose, tune, and synthesise Khmer-first speech in your browser.",
};

export default function StudioPage() {
  return <StudioWorkspace />;
}
