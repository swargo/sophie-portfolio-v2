import Image, { type StaticImageData } from "next/image";
import { MediaPlaceholder } from "@/components/atoms/MediaPlaceholder";
import { TagList } from "@/components/molecules/TagList";
import styles from "./CaseStudyCard.module.css";

export interface CaseStudyCardProps {
  title: string;
  company: string;
  period: string;
  summary: string;
  /** A headline number, e.g. { value: "1,300+", label: "files migrated" }. */
  metric?: { value: string; label: string };
  tags: string[];
  image?: StaticImageData;
  imageAlt?: string;
  /** Spans the full width with media beside the text. */
  featured?: boolean;
}

export function CaseStudyCard({
  title,
  company,
  period,
  summary,
  metric,
  tags,
  image,
  imageAlt = "",
  featured = false,
}: CaseStudyCardProps) {
  return (
    <article className={styles.card} data-featured={featured ? "" : undefined}>
      <div className={styles.media}>
        {image ? (
          <Image
            className={styles.image}
            src={image}
            alt={imageAlt}
            sizes={
              featured
                ? "(min-width: 56em) 50vw, 100vw"
                : "(min-width: 48em) 50vw, 100vw"
            }
            placeholder="blur"
          />
        ) : (
          <MediaPlaceholder />
        )}
      </div>
      <div className={styles.body}>
        <p className={styles.meta}>
          {company} <span aria-hidden="true">·</span>
          <span className={styles.period}> {period}</span>
        </p>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.summary}>{summary}</p>
        {metric && (
          <p className={styles.metric}>
            <span className={styles.metricValue}>{metric.value}</span>
            <span className={styles.metricLabel}>{metric.label}</span>
          </p>
        )}
        <TagList tags={tags} className={styles.tags} />
      </div>
    </article>
  );
}
