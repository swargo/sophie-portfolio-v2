import { Button } from "@/components/atoms/Button";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { Text } from "@/components/atoms/Text";
import styles from "./Callout.module.css";

export interface CalloutProps {
  id: string;
  index: number;
  eyebrow: string;
  heading: string;
  body: string;
  button?: { label: string; href: string; external?: boolean };
}

/** Centered closing statement, optionally with a call to action. */
export function Callout({
  id,
  index,
  eyebrow,
  heading,
  body,
  button,
}: CalloutProps) {
  const titleId = `${id}-title`;
  const number = String(index).padStart(2, "0");

  return (
    <Section id={id} labelledBy={titleId} className={styles.section}>
      <div className={styles.layout}>
        <Reveal>
          <Text variant="caption" as="p">
            <span aria-hidden="true">{number} / </span>
            {eyebrow}
          </Text>
        </Reveal>
        <Reveal index={1}>
          <Text
            variant="headline"
            as="h2"
            id={titleId}
            className={styles.heading}
          >
            {heading}
          </Text>
        </Reveal>
        <Reveal index={2}>
          <Text className={styles.body}>{body}</Text>
        </Reveal>
        {button && (
          <Reveal index={3}>
            <Button
              href={button.href}
              external={button.external}
              icon={button.external ? "arrow-up-right" : "arrow-right"}
            >
              {button.label}
            </Button>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
