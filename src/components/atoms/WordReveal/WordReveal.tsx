import type { CSSProperties } from "react";
import { VisuallyHidden } from "@/components/atoms/VisuallyHidden";
import { cx } from "@/utils/cx";
import styles from "./WordReveal.module.css";

export interface WordRevealProps {
  text: string;
  as?: "h1" | "h2" | "p";
  id?: string;
  className?: string;
}

/**
 * Text whose words rise one after another on load. Assistive technology
 * reads the sentence once, intact; the animated copy is hidden from it.
 */
export function WordReveal({
  text,
  as: Component = "h1",
  id,
  className,
}: WordRevealProps) {
  return (
    <Component id={id} className={cx(styles.root, className)}>
      <VisuallyHidden>{text}</VisuallyHidden>
      <span aria-hidden="true">
        {text.split(/\s+/).map((word, index) => (
          <span key={`${word}-${index}`}>
            <span className={styles.mask}>
              <span
                className={styles.word}
                style={{ "--_index": index } as CSSProperties}
              >
                {word}
              </span>
            </span>{" "}
          </span>
        ))}
      </span>
    </Component>
  );
}
