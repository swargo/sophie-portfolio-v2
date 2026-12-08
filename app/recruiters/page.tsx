import type { Metadata } from "next";
import { ComingSoonTemplate } from "@/components/templates/ComingSoonTemplate";

export const metadata: Metadata = {
  title: "For recruiters & hiring managers",
};

export default function RecruitersPage() {
  return (
    <ComingSoonTemplate
      tone="light"
      eyebrow="For recruiters & hiring managers"
      title="UX engineering: design systems, component libraries, Figma and AI."
      body="This section is in progress. Check back soon."
    />
  );
}
