import Link from "next/link";
import { Container } from "@/components/atoms/Container";
import { VisuallyHidden } from "@/components/atoms/VisuallyHidden";
import { NavLink } from "@/components/molecules/NavLink";
import styles from "./SiteHeader.module.css";

export interface SiteHeaderNavItem {
  label: string;
  href: string;
  /** Hide on narrow screens to keep the bar uncluttered. */
  collapsible?: boolean;
}

export interface SiteHeaderProps {
  brand: { name: string; role: string; href: string };
  items: SiteHeaderNavItem[];
}

/** Sticky, translucent top bar. Its bottom rule fades in once the page scrolls. */
export function SiteHeader({ brand, items }: SiteHeaderProps) {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link href={brand.href} className={styles.brand}>
          <span className={styles.name}>{brand.name}</span>
          <VisuallyHidden>, </VisuallyHidden>
          <span className={styles.role}>{brand.role}</span>
        </Link>
        <nav aria-label="Main">
          <ul role="list" className={styles.list}>
            {items.map((item) => (
              <li
                key={item.href}
                data-collapsible={item.collapsible ? "" : undefined}
              >
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
