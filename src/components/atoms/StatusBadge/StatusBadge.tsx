import type { ReactNode } from "react";
import { Icon } from "@/components/atoms/Icon";
import styles from "./StatusBadge.module.css";

export interface StatusBadgeProps {
  children: ReactNode;
}

/** Small pill with an alert icon, for live or in-progress states. */
export function StatusBadge({ children }: StatusBadgeProps) {
  return (
    <p className={styles.badge}>
      <Icon name="alert" className={styles.icon} />
      {children}
    </p>
  );
}
