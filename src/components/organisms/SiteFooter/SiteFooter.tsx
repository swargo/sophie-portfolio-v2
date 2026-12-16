import { Arrow } from "@/components/atoms/Arrow";
import { Container } from "@/components/atoms/Container";
import { TextLink } from "@/components/atoms/TextLink";
import styles from "./SiteFooter.module.css";

interface FooterLink {
  label: string;
  href: string;
}

export interface SiteFooterProps {
  name: string;
  crossLink: FooterLink;
  homeLink: FooterLink;
}

export function SiteFooter({ name, crossLink, homeLink }: SiteFooterProps) {
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <p className={styles.copyright}>© {name}</p>
        <ul role="list" className={styles.links}>
          <li>
            <TextLink href={crossLink.href} className={styles.link}>
              {crossLink.label}
              <Arrow direction="right" />
            </TextLink>
          </li>
          <li>
            <TextLink href={homeLink.href}>{homeLink.label}</TextLink>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
