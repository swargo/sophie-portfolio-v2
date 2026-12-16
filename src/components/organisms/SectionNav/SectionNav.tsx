"use client";

import { useEffect, useState } from "react";
import styles from "./SectionNav.module.css";

export interface SectionNavItem {
  /** id of the section element. */
  id: string;
  label: string;
}

export interface SectionNavProps {
  items: SectionNavItem[];
}

/**
 * Fixed column of dots marking each section; the one crossing the middle of
 * the viewport is current. Labels reveal on hover or focus, and are always
 * present for assistive technology.
 */
export function SectionNav({ items }: SectionNavProps) {
  const [current, setCurrent] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        }
      },
      // A thin band across the middle of the viewport.
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const { id } of items) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="Sections" className={styles.nav}>
      <ol role="list" className={styles.list}>
        {items.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={styles.link}
              aria-current={current === id ? "location" : undefined}
            >
              <span className={styles.label}>{label}</span>
              <span className={styles.dot} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
