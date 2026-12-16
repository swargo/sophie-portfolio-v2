import type { ReactNode } from "react";
import { Container } from "@/components/atoms/Container";
import styles from "./Section.module.css";
import { cx } from "@/utils/cx";

export interface SectionProps {
  id: string;
  /** id of the element that names this section (usually its heading). */
  labelledBy: string;
  className?: string;
  children: ReactNode;
}

/**
 * A viewport-height page section: one "chapter" of a scrolling page.
 */
export function Section({ id, labelledBy, className, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cx(styles.section, className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
