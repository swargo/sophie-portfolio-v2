import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./TextLink.module.css";

export interface TextLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

export function TextLink({ href, className, children }: TextLinkProps) {
  const classes = [styles.link, className].filter(Boolean).join(" ");

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
