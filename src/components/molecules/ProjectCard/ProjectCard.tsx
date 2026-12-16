import Image, { type StaticImageData } from "next/image";
import { Icon } from "@/components/atoms/Icon";
import { VisuallyHidden } from "@/components/atoms/VisuallyHidden";
import { TagList } from "@/components/molecules/TagList";
import styles from "./ProjectCard.module.css";

export interface ProjectCardProps {
  name: string;
  description: string;
  image: StaticImageData;
  siteUrl: string;
  tags: string[];
}

/**
 * Screenshot in a minimal browser frame. The whole card is clickable, but the
 * only link (and its accessible name) is the project name.
 */
export function ProjectCard({
  name,
  description,
  image,
  siteUrl,
  tags,
}: ProjectCardProps) {
  const host = siteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <article className={styles.card}>
      <div className={styles.frame}>
        <div className={styles.bar} aria-hidden="true">
          <span className={styles.dots}>
            <span />
            <span />
            <span />
          </span>
          <span className={styles.url}>{host}</span>
        </div>
        <div className={styles.media}>
          <Image
            className={styles.image}
            src={image}
            alt={`Screenshot of the ${name} website`}
            sizes="(min-width: 64em) 24rem, (min-width: 40em) 50vw, 100vw"
            placeholder="blur"
          />
        </div>
      </div>
      <div className={styles.body}>
        <TagList tags={tags} />
        <h3 className={styles.name}>
          <a
            className={styles.link}
            href={siteUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {name}
            <VisuallyHidden> (opens in a new tab)</VisuallyHidden>
          </a>
        </h3>
        <p className={styles.description}>{description}</p>
        <span className={styles.visit} aria-hidden="true">
          Visit site <Icon name="arrow-up-right" className={styles.visitIcon} />
        </span>
      </div>
    </article>
  );
}
