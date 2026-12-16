import type { Metadata } from "next";
import { AboutSection } from "@/components/organisms/AboutSection";
import { Callout } from "@/components/organisms/Callout";
import { FeatureSection } from "@/components/organisms/FeatureSection";
import { Hero } from "@/components/organisms/Hero";
import { ProcessSection } from "@/components/organisms/ProcessSection";
import { SectionNav } from "@/components/organisms/SectionNav";
import { TemplatesSection } from "@/components/organisms/TemplatesSection";
import { WorkSection } from "@/components/organisms/WorkSection";
import { clients } from "@/content/clients";

export const metadata: Metadata = {
  title: clients.meta.title,
  description: clients.meta.description,
};

const sections = [
  { id: "intro", label: "Intro" },
  { id: "about", label: clients.about.eyebrow },
  { id: "services", label: clients.services.eyebrow },
  { id: "work", label: clients.work.eyebrow },
  { id: "templates", label: clients.templates.eyebrow },
  { id: "process", label: clients.process.eyebrow },
  { id: "get-started", label: clients.cta.eyebrow },
];

export default function ClientsPage() {
  const { hero, about, services, work, templates, process, cta } = clients;

  return (
    <>
      <SectionNav items={sections} />
      <Hero id="intro" {...hero} />
      <AboutSection id="about" index={1} {...about} />
      <FeatureSection id="services" index={2} {...services} />
      <WorkSection id="work" index={3} {...work} />
      <TemplatesSection id="templates" index={4} {...templates} />
      <ProcessSection id="process" index={5} {...process} />
      <Callout id="get-started" index={6} {...cta} />
    </>
  );
}
