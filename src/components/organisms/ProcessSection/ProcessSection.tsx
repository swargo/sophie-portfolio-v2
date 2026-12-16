import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import styles from "./ProcessSection.module.css";

export interface ProcessStep {
  title: string;
  description: string;
}

export interface ProcessSectionProps {
  id: string;
  index: number;
  eyebrow: string;
  heading: string;
  steps: ProcessStep[];
}

/** Ordered steps along a line that fills as the list scrolls into view. */
export function ProcessSection({
  id,
  index,
  eyebrow,
  heading,
  steps,
}: ProcessSectionProps) {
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
        <ol role="list" className={styles.steps}>
          {steps.map((step, i) => (
            <Reveal as="li" index={i} key={step.title} className={styles.step}>
              <span className={styles.marker} aria-hidden="true">
                {i + 1}
              </span>
              <div className={styles.content}>
                <h3 className={styles.title}>{step.title}</h3>
                <p className={styles.description}>{step.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
