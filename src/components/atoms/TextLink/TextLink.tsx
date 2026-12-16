import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./TextLink.module.css";
import { cx } from "@/utils/cx";

export interface TextLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

export function TextLink({ href, className, children }: TextLinkProps) {
  return (
    <Link href={href} className={cx(styles.link, className)}>
      {children}
    </Link>
  );
}
