import type { ComponentProps } from "react";
import styles from "@/components/atoms/Input/Input.module.css";
import localStyles from "./TextArea.module.css";
import { cx } from "@/utils/cx";

export type TextAreaProps = ComponentProps<"textarea">;

export function TextArea({ className, ...props }: TextAreaProps) {
  return (
    <textarea
      className={cx(styles.control, localStyles.textarea, className)}
      {...props}
    />
  );
}
