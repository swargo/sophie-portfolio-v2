import { Icon } from "@/components/atoms/Icon";
import { VisuallyHidden } from "@/components/atoms/VisuallyHidden";
import { TagList } from "@/components/molecules/TagList";
import styles from "./TemplateCard.module.css";

export interface TemplateCardProps {
  name: string;
  description: string;
  demoUrl?: string;
  tags: string[];
}

/** A row in a list of templates: name, summary, tags and demo status. */
export function TemplateCard({
  name,
  description,
  demoUrl,
  tags,
}: TemplateCardProps) {
  return (
    <article className={styles.row}>
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.description}>{description}</p>
      <TagList tags={tags} />
      <div className={styles.action}>
        {demoUrl ? (
          <a
            className={styles.link}
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View demo
            <VisuallyHidden> of the {name} (opens in a new tab)</VisuallyHidden>
            <Icon name="arrow-up-right" className={styles.icon} />
          </a>
        ) : (
          <span className={styles.soon}>Coming soon</span>
        )}
      </div>
    </article>
  );
}
