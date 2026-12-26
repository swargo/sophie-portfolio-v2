import type { ReactNode } from "react";
import styles from "./Icon.module.css";
import { cx } from "@/utils/cx";

export type IconName =
  | "check"
  | "alert"
  | "arrow-right"
  | "arrow-up-right"
  | "pause"
  | "play";

export interface IconProps {
  name: IconName;
  className?: string;
}

const paths: Record<IconName, ReactNode> = {
  check: (
    <>
      <circle cx="12" cy="12" r="9.25" />
      <path d="M8.5 12.25l2.25 2.25 4.75-4.75" />
    </>
  ),
  alert: (
    <>
      <circle cx="12" cy="12" r="9.25" />
      <path d="M12 7.5v5.5M12 16.5v.01" />
    </>
  ),
  "arrow-right": <path d="M4 12h15M13 6l6 6-6 6" />,
  "arrow-up-right": <path d="M7 17L17 7M8.5 7H17v8.5" />,
  pause: <path d="M9 6v12M15 6v12" />,
  play: <path d="M8 5.5v13l10.5-6.5z" />,
};

/** Decorative 1em line icon in currentColor; always hidden from assistive tech. */
export function Icon({ name, className }: IconProps) {
  return (
    <svg
      className={cx(styles.icon, className)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
