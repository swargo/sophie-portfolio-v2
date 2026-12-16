import type { ComponentProps } from "react";
import styles from "./Input.module.css";
import { cx } from "@/utils/cx";

export type InputProps = ComponentProps<"input">;

export function Input({ className, ...props }: InputProps) {
  return <input className={cx(styles.control, className)} {...props} />;
}
