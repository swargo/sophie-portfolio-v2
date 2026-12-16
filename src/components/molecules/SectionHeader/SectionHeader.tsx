import { Reveal } from "@/components/atoms/Reveal";
import { Text } from "@/components/atoms/Text";
import styles from "./SectionHeader.module.css";

export interface SectionHeaderProps {
  /** 1-based position on the page; shown as a large outlined numeral. */
  index?: number;
  /** Heading level; use 1 when this is the page's main heading. */
  level?: 1 | 2;
  /**
   * Where the numeral sits: behind the header's far end, or stacked above it
   * (for narrow header columns, where it would run through the title).
   */
  numeralPosition?: "end" | "above";
  eyebrow: string;
  title: string;
  /** Referenced by the section's aria-labelledby. */
  titleId: string;
  description?: string;
}

export function SectionHeader({
  index,
  level = 2,
  numeralPosition = "end",
  eyebrow,
  title,
  titleId,
  description,
}: SectionHeaderProps) {
  const number = index === undefined ? null : String(index).padStart(2, "0");

  return (
    <div className={styles.header} data-numeral={numeralPosition}>
      {number && (
        <span className={styles.numeral} aria-hidden="true">
          {number}
        </span>
      )}
      <Reveal>
        <Text variant="caption" as="p">
          {number && <span aria-hidden="true">{number} / </span>}
          {eyebrow}
        </Text>
      </Reveal>
      <Reveal index={1}>
        <Text variant="title" as={level === 1 ? "h1" : "h2"} id={titleId}>
          {title}
        </Text>
      </Reveal>
      {description && (
        <Reveal index={2}>
          <Text className={styles.description}>{description}</Text>
        </Reveal>
      )}
    </div>
  );
}
