import styles from "./Arrow.module.css";

export type ArrowDirection = "left" | "right";

export interface ArrowProps {
  direction: ArrowDirection;
  className?: string;
}

/**
 * Decorative arrow, sized to the surrounding text (1em tall) and drawn in
 * `currentColor`. Always hidden from assistive technology — the meaning it
 * carries must be expressed in the accompanying text.
 */
export function Arrow({ direction, className }: ArrowProps) {
  const classes = [styles.arrow, className].filter(Boolean).join(" ");

  return (
    <svg
      className={classes}
      viewBox="0 0 40 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {direction === "right" ? (
        <>
          <path className={styles.shaft} d="M2 12H37" />
          <path className={styles.head} d="M27 2L37 12L27 22" />
        </>
      ) : (
        <>
          <path className={styles.shaft} d="M38 12H3" />
          <path className={styles.head} d="M13 2L3 12L13 22" />
        </>
      )}
    </svg>
  );
}
