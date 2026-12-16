import { Tag } from "@/components/atoms/Tag";
import styles from "./ExperienceItem.module.css";

export interface ExperienceItemProps {
  /** Company or school. */
  organization: string;
  /** Job title or degree. */
  title: string;
  period: string;
  current?: boolean;
}

/** One compact line of a résumé: when, where, and what. */
export function ExperienceItem({
  organization,
  title,
  period,
  current = false,
}: ExperienceItemProps) {
  return (
    <div className={styles.item}>
      <p className={styles.period}>{period}</p>
      <h3 className={styles.organization}>{organization}</h3>
      <p className={styles.title}>
        {title}
        {current && <Tag>Current</Tag>}
      </p>
    </div>
  );
}
