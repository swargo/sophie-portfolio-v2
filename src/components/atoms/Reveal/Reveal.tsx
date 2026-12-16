import type { CSSProperties, ElementType, ReactNode } from "react";
import styles from "./Reveal.module.css";
import { cx } from "@/utils/cx";

export interface RevealProps {
  /** Position within a group; later items start revealing slightly later. */
  index?: number;
  as?: "div" | "li";
  className?: string;
  children: ReactNode;
}

/**
 * Rises in as it scrolls into view and recedes as it scrolls away, using CSS
 * scroll-driven animations. Where unsupported, content is simply visible.
 */
export function Reveal({
  index = 0,
  as = "div",
  className,
  children,
}: RevealProps) {
  const Component: ElementType = as;
  return (
    <Component
      className={cx(styles.reveal, className)}
      style={{ "--_index": index } as CSSProperties}
    >
      {children}
    </Component>
  );
}
