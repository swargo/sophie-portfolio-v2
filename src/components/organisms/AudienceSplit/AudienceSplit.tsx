"use client";

import type { ArrowDirection } from "@/components/atoms/Arrow";
import { ParticleField } from "@/components/atoms/ParticleField";
import { AudienceLink } from "@/components/molecules/AudienceLink";
import { usePageTakeover } from "@/hooks/usePageTakeover";
import styles from "./AudienceSplit.module.css";

export interface AudienceOption {
  href: string;
  label: string;
  description: string;
  tone: "light" | "dark";
  arrow: ArrowDirection;
}

export interface AudienceSplitProps {
  /** Accessible name for the navigation landmark. */
  label: string;
  options: readonly [AudienceOption, AudienceOption];
}

const ENTER_STAGGER_MS = 180;

/** Keep in sync with the stacked breakpoint in AudienceSplit.module.css. */
const STACKED_QUERY = "(max-width: 48em)";

/**
 * Two full-height panels, each a single link. Choosing one floods the page
 * with its color before navigating: a wipe in the arrow's direction side by
 * side, a radial bloom when stacked.
 */
export function AudienceSplit({ label, options }: AudienceSplitProps) {
  const { overlayRef, active, takeover } = usePageTakeover();

  return (
    <nav aria-label={label} className={styles.nav}>
      <ul role="list" className={styles.list}>
        {options.map((option, index) => (
          <li
            key={option.href}
            className={styles.panel}
            data-side={index === 0 ? "start" : "end"}
            data-tone={option.tone}
            data-active={active?.href === option.href ? "" : undefined}
          >
            <AudienceLink
              href={option.href}
              label={option.label}
              description={option.description}
              arrow={option.arrow}
              variant={index === 0 ? "a" : "b"}
              enterDelay={index * ENTER_STAGGER_MS}
              className={styles.link}
              onClick={(event) =>
                takeover(event, {
                  href: option.href,
                  tone: option.tone,
                  panel: event.currentTarget.parentElement!,
                  shape: window.matchMedia(STACKED_QUERY).matches
                    ? "radial"
                    : "wipe",
                })
              }
            />
          </li>
        ))}
      </ul>
      <ParticleField className={styles.particles} />
      <div
        ref={overlayRef}
        className={styles.takeover}
        data-tone={active?.tone}
        data-active={active ? "" : undefined}
        aria-hidden="true"
      />
    </nav>
  );
}
