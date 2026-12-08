import type { ReactNode } from "react";
import styles from "./VisuallyHidden.module.css";

export interface VisuallyHiddenProps {
  as?: "span" | "h1" | "h2" | "p";
  children: ReactNode;
}

/** Content available to assistive technology but not rendered visually. */
export function VisuallyHidden({
  as: Component = "span",
  children,
}: VisuallyHiddenProps) {
  return <Component className={styles.root}>{children}</Component>;
}
