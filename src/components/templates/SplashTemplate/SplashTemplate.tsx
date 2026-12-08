import type { ReactNode } from "react";
import { VisuallyHidden } from "@/components/atoms/VisuallyHidden";
import styles from "./SplashTemplate.module.css";

export interface SplashTemplateProps {
  /** Page heading. Announced to assistive technology; not shown visually. */
  heading: string;
  children: ReactNode;
}

/** Full-viewport page with no chrome — the content is the page. */
export function SplashTemplate({ heading, children }: SplashTemplateProps) {
  return (
    <main className={styles.main}>
      <VisuallyHidden as="h1">{heading}</VisuallyHidden>
      {children}
    </main>
  );
}
