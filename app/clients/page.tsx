import type { Metadata } from "next";
import { ComingSoonTemplate } from "@/components/templates/ComingSoonTemplate";

export const metadata: Metadata = {
  title: "For clients",
};

export default function ClientsPage() {
  return (
    <ComingSoonTemplate
      tone="dark"
      eyebrow="For clients"
      title="Websites that look beautiful and simply work."
      body="This section is in progress. Check back soon."
    />
  );
}
