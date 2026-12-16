import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import {
  ExperienceItem,
  type ExperienceItemProps,
} from "@/components/molecules/ExperienceItem";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { TagList } from "@/components/molecules/TagList";
import styles from "./ExperienceSection.module.css";

export interface ExperienceSectionProps {
  id: string;
  index: number;
  eyebrow: string;
  heading: string;
  roles: ExperienceItemProps[];
  education?: ExperienceItemProps[];
  toolkit?: { heading: string; items: string[] };
}

/** A résumé at a glance: roles, education, and tools. Deliberately brief. */
export function ExperienceSection({
  id,
  index,
  eyebrow,
  heading,
  roles,
  education = [],
  toolkit,
}: ExperienceSectionProps) {
  const titleId = `${id}-title`;
  const rows = [...roles, ...education];

  return (
    <Section id={id} labelledBy={titleId}>
      <SectionHeader
        index={index}
        eyebrow={eyebrow}
        title={heading}
        titleId={titleId}
      />
      <ol role="list" className={styles.list}>
        {rows.map((row, i) => (
          <Reveal as="li" index={i} key={`${row.organization}-${row.title}`}>
            <ExperienceItem {...row} />
          </Reveal>
        ))}
      </ol>
      {toolkit && (
        <Reveal className={styles.toolkit}>
          <h3 className={styles.toolkitHeading}>{toolkit.heading}</h3>
          <TagList tags={toolkit.items} />
        </Reveal>
      )}
    </Section>
  );
}
