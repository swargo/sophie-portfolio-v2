import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import styles from "./FeatureSection.module.css";

export interface Feature {
  heading: string;
  body: string;
}

export interface FeatureSectionProps {
  id: string;
  index: number;
  eyebrow: string;
  heading: string;
  items: Feature[];
}

/** Numbered grid of short features, each with a rule that draws in. */
export function FeatureSection({
  id,
  index,
  eyebrow,
  heading,
  items,
}: FeatureSectionProps) {
  const titleId = `${id}-title`;
  return (
    <Section id={id} labelledBy={titleId}>
      <SectionHeader
        index={index}
        eyebrow={eyebrow}
        title={heading}
        titleId={titleId}
      />
      <ul role="list" className={styles.grid}>
        {items.map((item, i) => (
          <Reveal as="li" index={i} key={item.heading} className={styles.item}>
            <span className={styles.number} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className={styles.heading}>{item.heading}</h3>
            <p className={styles.body}>{item.body}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
