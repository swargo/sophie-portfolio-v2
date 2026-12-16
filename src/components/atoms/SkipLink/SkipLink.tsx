import styles from "./SkipLink.module.css";

export interface SkipLinkProps {
  /** id of the element to skip to. */
  targetId: string;
  label?: string;
}

/** First focusable element on the page; hidden until focused. */
export function SkipLink({
  targetId,
  label = "Skip to content",
}: SkipLinkProps) {
  return (
    <a className={styles.link} href={`#${targetId}`}>
      {label}
    </a>
  );
}
