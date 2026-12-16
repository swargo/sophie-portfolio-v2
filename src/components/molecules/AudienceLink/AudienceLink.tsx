import Link from "next/link";
import type { CSSProperties, MouseEventHandler } from "react";
import { Arrow, type ArrowDirection } from "@/components/atoms/Arrow";
import { Text } from "@/components/atoms/Text";
import { VisuallyHidden } from "@/components/atoms/VisuallyHidden";
import { cx } from "@/utils/cx";
import styles from "./AudienceLink.module.css";

export interface AudienceLinkProps {
  href: string;
  /** The visible word, e.g. "Recruiters". */
  label: string;
  /** Appended to the accessible name only, to explain the destination. */
  description: string;
  /** Left arrows lead the word, right arrows trail it. */
  arrow: ArrowDirection;
  /** Alternate float timing, so neighbouring links drift out of step. */
  variant?: "a" | "b";
  /** Delay before the entrance animation, in ms. */
  enterDelay?: number;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

/**
 * A large floating word with an arrow. Its click and focus target stretches
 * over the nearest positioned ancestor.
 */
export function AudienceLink({
  href,
  label,
  description,
  arrow,
  variant = "a",
  enterDelay = 0,
  className,
  onClick,
}: AudienceLinkProps) {
  const arrowIcon = <Arrow direction={arrow} className={styles.arrow} />;

  return (
    <Link
      href={href}
      className={cx(styles.link, className)}
      data-arrow={arrow}
      onClick={onClick}
      style={{ "--_enter-delay": `${enterDelay}ms` } as CSSProperties}
    >
      <span className={styles.enter}>
        <span className={cx(styles.float, styles[variant])}>
          {arrow === "left" && arrowIcon}
          <Text variant="display">{label}</Text>
          {arrow === "right" && arrowIcon}
        </span>
      </span>
      <VisuallyHidden>: {description}</VisuallyHidden>
    </Link>
  );
}
