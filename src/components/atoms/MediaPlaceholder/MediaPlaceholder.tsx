import styles from "./MediaPlaceholder.module.css";

/** Decorative stand-in for a screenshot that hasn't been added yet. */
export function MediaPlaceholder() {
  return (
    <div className={styles.placeholder} aria-hidden="true">
      <span className={styles.label}>Screenshots coming soon</span>
    </div>
  );
}
