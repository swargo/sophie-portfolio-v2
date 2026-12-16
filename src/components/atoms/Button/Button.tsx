import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/atoms/Icon";
import { VisuallyHidden } from "@/components/atoms/VisuallyHidden";
import styles from "./Button.module.css";
import { cx } from "@/utils/cx";

interface CommonProps {
  variant?: "primary" | "secondary";
  /** Trailing icon; nudges on hover. */
  icon?: IconName;
  className?: string;
  children: ReactNode;
}

interface LinkButtonProps extends CommonProps {
  href: string;
  /** Opens in a new tab and says so to assistive technology. */
  external?: boolean;
}

interface NativeButtonProps extends CommonProps {
  href?: undefined;
  type?: "button" | "submit";
  disabled?: boolean;
}

export type ButtonProps = LinkButtonProps | NativeButtonProps;

/**
 * Pill button. Renders a link when given an `href` (internal routes use
 * next/link), otherwise a native <button>. On hover, the inverse fill
 * sweeps across.
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", icon, className, children } = props;
  const classes = cx(styles.button, styles[variant], className);

  const content = (
    <>
      <span className={styles.label}>{children}</span>
      {icon && <Icon name={icon} className={styles.icon} />}
    </>
  );

  if (props.href !== undefined) {
    if (props.external) {
      return (
        <a
          className={classes}
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
          <VisuallyHidden> (opens in a new tab)</VisuallyHidden>
        </a>
      );
    }
    return (
      <Link className={classes} href={props.href}>
        {content}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      type={props.type ?? "button"}
      disabled={props.disabled}
    >
      {content}
    </button>
  );
}
