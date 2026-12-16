import type { ReactNode } from "react";
import styles from "./StatusBadge.module.css";

export interface StatusBadgeProps {
  children: ReactNode;
}

/** Small pill with a softly pulsing dot, for live or in-progress states. */
export function StatusBadge({ children }: StatusBadgeProps) {
  return (
    <p className={styles.badge}>
      <span className={styles.dot} aria-hidden="true" />
      {children}
    </p>
  );
}
