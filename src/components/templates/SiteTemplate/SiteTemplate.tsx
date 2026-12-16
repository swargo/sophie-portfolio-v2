import type { ReactNode } from "react";
import { SkipLink } from "@/components/atoms/SkipLink";
import styles from "./SiteTemplate.module.css";

export interface SiteTemplateProps {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}

const MAIN_ID = "main";

/** Standard page frame: skip link, header, main landmark, footer. */
export function SiteTemplate({ header, footer, children }: SiteTemplateProps) {
  return (
    <div className={styles.frame}>
      <SkipLink targetId={MAIN_ID} />
      {header}
      <main id={MAIN_ID} tabIndex={-1} className={styles.main}>
        {children}
      </main>
      {footer}
    </div>
  );
}
