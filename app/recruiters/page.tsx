import type { Metadata } from "next";
import { StatusBadge } from "@/components/atoms/StatusBadge";
import { Callout } from "@/components/organisms/Callout";
import { CaseStudySection } from "@/components/organisms/CaseStudySection";
import { ExperienceSection } from "@/components/organisms/ExperienceSection";
import { FeatureSection } from "@/components/organisms/FeatureSection";
import { Hero } from "@/components/organisms/Hero";
import { SectionNav } from "@/components/organisms/SectionNav";
import { recruiters } from "@/content/recruiters";

export const metadata: Metadata = {
  title: recruiters.meta.title,
  description: recruiters.meta.description,
};

const sections = [
  { id: "intro", label: "Intro" },
  { id: "work", label: recruiters.work.eyebrow },
  { id: "focus", label: recruiters.focus.eyebrow },
  { id: "experience", label: recruiters.experience.eyebrow },
  { id: "status", label: recruiters.status.eyebrow },
];

export default function RecruitersPage() {
  const { hero, work, focus, experience, status } = recruiters;

  return (
    <>
      <SectionNav items={sections} />
      <Hero
        id="intro"
        badge={<StatusBadge>{hero.status}</StatusBadge>}
        tagline={hero.tagline}
        headline={hero.headline}
        intro={hero.intro}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
      />
      <CaseStudySection id="work" index={1} {...work} />
      <FeatureSection id="focus" index={2} {...focus} />
      <ExperienceSection id="experience" index={3} {...experience} />
      <Callout id="status" index={4} {...status} />
    </>
  );
}
