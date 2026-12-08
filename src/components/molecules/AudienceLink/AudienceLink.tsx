import Link from "next/link";
import type { CSSProperties, MouseEventHandler } from "react";
import { Arrow, type ArrowDirection } from "@/components/atoms/Arrow";
import { Text } from "@/components/atoms/Text";
import { VisuallyHidden } from "@/components/atoms/VisuallyHidden";
import styles from "./AudienceLink.module.css";

export interface AudienceLinkProps {
  href: string;
  /** The visible word, e.g. "Recruiters". */
  label: string;
  /** Appended to the accessible name only, to explain the destination. */
  description: string;
  /** Leading arrows point left, trailing arrows point right. */
  arrow: ArrowDirection;
  /** Two out-of-phase float cycles so neighbouring links never sync up. */
  float?: "a" | "b";
  /** Delay before the entrance animation, in ms. */
  enterDelay?: number;
  /**
   * Extend the click/focus target to the nearest positioned ancestor.
   * The ancestor must set `position: relative`.
   */
  stretched?: boolean;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export function AudienceLink({
  href,
  label,
  description,
  arrow,
  float = "a",
  enterDelay = 0,
  stretched = false,
  className,
  onClick,
}: AudienceLinkProps) {
  const classes = [styles.link, stretched && styles.stretched, className]
    .filter(Boolean)
    .join(" ");
  const arrowIcon = <Arrow direction={arrow} className={styles.arrow} />;

  return (
    <Link
      href={href}
      className={classes}
      data-arrow={arrow}
      onClick={onClick}
      style={{ "--_enter-delay": `${enterDelay}ms` } as CSSProperties}
    >
      <span className={styles.enter}>
        <span className={`${styles.float} ${styles[float]}`}>
          {arrow === "left" && arrowIcon}
          <Text variant="display">{label}</Text>
          {arrow === "right" && arrowIcon}
        </span>
      </span>
      <VisuallyHidden>: {description}</VisuallyHidden>
    </Link>
  );
}
