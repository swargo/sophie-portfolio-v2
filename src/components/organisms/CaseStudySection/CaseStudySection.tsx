import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import {
  CaseStudyCard,
  type CaseStudyCardProps,
} from "@/components/molecules/CaseStudyCard";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import styles from "./CaseStudySection.module.css";

export interface CaseStudySectionProps {
  id: string;
  index: number;
  eyebrow: string;
  heading: string;
  subheading?: string;
  studies: CaseStudyCardProps[];
}

/** Selected work: an optional featured study, then a two-column grid. */
export function CaseStudySection({
  id,
  index,
  eyebrow,
  heading,
  subheading,
  studies,
}: CaseStudySectionProps) {
  const titleId = `${id}-title`;
  return (
    <Section id={id} labelledBy={titleId}>
      <SectionHeader
        index={index}
        eyebrow={eyebrow}
        title={heading}
        titleId={titleId}
        description={subheading}
      />
      <ul role="list" className={styles.grid}>
        {studies.map((study, i) => (
          <Reveal
            as="li"
            index={i % 2}
            key={study.title}
            className={study.featured ? styles.featured : undefined}
          >
            <CaseStudyCard {...study} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
