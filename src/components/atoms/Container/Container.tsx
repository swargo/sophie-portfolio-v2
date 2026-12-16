import type { ReactNode } from "react";
import styles from "./Container.module.css";
import { cx } from "@/utils/cx";

export interface ContainerProps {
  className?: string;
  children: ReactNode;
}

/** Centers content at the max content width with responsive side gutters. */
export function Container({ className, children }: ContainerProps) {
  return <div className={cx(styles.container, className)}>{children}</div>;
}
