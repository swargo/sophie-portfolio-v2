import type { CSSProperties, ReactNode } from "react";
import { Button } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Icon } from "@/components/atoms/Icon";
import { ParticleField } from "@/components/atoms/ParticleField";
import { Text } from "@/components/atoms/Text";
import { WordReveal } from "@/components/atoms/WordReveal";
import styles from "./Hero.module.css";

interface Cta {
  label: string;
  href: string;
}

export interface HeroProps {
  id: string;
  tagline: string;
  headline: string;
  /** Shown above the tagline, e.g. a status badge. */
  badge?: ReactNode;
  intro?: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  checklist?: string[];
}

/**
 * Opening section: the headline rises word by word, then the rest settles
 * in, and the whole opening recedes as the reader scrolls on.
 */
export function Hero({
  id,
  tagline,
  headline,
  badge,
  intro,
  primaryCta,
  secondaryCta,
  checklist = [],
}: HeroProps) {
  const titleId = `${id}-title`;
  const words = headline.split(/\s+/).length;
  const hasActions = primaryCta || secondaryCta;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={styles.hero}
      // Follow-on content starts once the headline is mostly in place.
      style={{ "--_words": words } as CSSProperties}
    >
      <ParticleField className={styles.particles} density={0.45} />
      <Container className={styles.inner}>
        {badge && <div className={styles.badge}>{badge}</div>}
        <Text variant="caption" as="p" className={styles.tagline}>
          {tagline}
        </Text>
        <WordReveal
          as="h1"
          id={titleId}
          text={headline}
          className={styles.headline}
        />
        {intro && <p className={styles.intro}>{intro}</p>}
        {(hasActions || checklist.length > 0) && (
          <div className={styles.details}>
            {hasActions && (
              <div className={styles.actions}>
                {primaryCta && (
                  <Button href={primaryCta.href} icon="arrow-right">
                    {primaryCta.label}
                  </Button>
                )}
                {secondaryCta && (
                  <Button href={secondaryCta.href} variant="secondary">
                    {secondaryCta.label}
                  </Button>
                )}
              </div>
            )}
            {checklist.length > 0 && (
              <ul role="list" className={styles.checklist}>
                {checklist.map((item, index) => (
                  <li
                    key={item}
                    className={styles.checkItem}
                    style={{ "--_index": index } as CSSProperties}
                  >
                    <Icon name="check" className={styles.checkIcon} />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </Container>
      <span className={styles.cue} aria-hidden="true">
        Scroll
        <span className={styles.cueLine} />
      </span>
    </section>
  );
}
