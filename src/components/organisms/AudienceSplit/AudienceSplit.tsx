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
  /** Exactly two options: the first fills the start half, the second the end half. */
  options: readonly [AudienceOption, AudienceOption];
}

const ENTER_STAGGER_MS = 180;

/** Matches the stacked-layout breakpoint in AudienceSplit.module.css. */
const STACKED_QUERY = "(max-width: 48em)";

/**
 * Full-viewport, two-panel chooser. Each panel is entirely clickable but is
 * exposed as a single link. Panels sit side by side, and stack below 48em.
 *
 * Choosing a panel floods the page with its color before navigating: a wipe
 * in the arrow's direction side by side, a radial bloom when stacked.
 *
 * A single particle layer spans both panels and inverts against whichever
 * surface is beneath each dot.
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
              float={index === 0 ? "a" : "b"}
              enterDelay={index * ENTER_STAGGER_MS}
              stretched
              className={styles.link}
              onClick={(event) =>
                takeover(event, {
                  href: option.href,
                  tone: option.tone,
                  panel:
                    event.currentTarget.parentElement ?? event.currentTarget,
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
