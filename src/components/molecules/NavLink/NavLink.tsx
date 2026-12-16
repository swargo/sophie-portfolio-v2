"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import styles from "./NavLink.module.css";
import { cx } from "@/utils/cx";

export interface NavLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

/** Navigation link that marks itself as the current page. */
export function NavLink({ href, className, children }: NavLinkProps) {
  const pathname = usePathname();
  const isCurrent = pathname === href;

  return (
    <Link
      href={href}
      className={cx(styles.link, className)}
      aria-current={isCurrent ? "page" : undefined}
    >
      {children}
    </Link>
  );
}
