import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import styles from "./AboutSection.module.css";

export interface AboutSectionProps {
  id: string;
  index: number;
  eyebrow: string;
  heading: string;
  body: string;
}

export function AboutSection({
  id,
  index,
  eyebrow,
  heading,
  body,
}: AboutSectionProps) {
  const titleId = `${id}-title`;
  return (
    <Section id={id} labelledBy={titleId}>
      <div className={styles.layout}>
        <SectionHeader
          numeralPosition="above"
          index={index}
          eyebrow={eyebrow}
          title={heading}
          titleId={titleId}
        />
        <Reveal index={2}>
          <p className={styles.body}>{body}</p>
        </Reveal>
      </div>
    </Section>
  );
}
