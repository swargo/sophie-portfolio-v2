import type { ElementType, ReactNode } from "react";
import styles from "./Text.module.css";

export type TextVariant = "display" | "title" | "body" | "caption";

type TextElement = "h1" | "h2" | "h3" | "p" | "span" | "div";

export interface TextProps {
  /** Visual style. Independent of the rendered element. */
  variant?: TextVariant;
  /** Semantic element to render. Defaults to a sensible tag per variant. */
  as?: TextElement;
  className?: string;
  children: ReactNode;
}

const defaultElement: Record<TextVariant, TextElement> = {
  display: "span",
  title: "h2",
  body: "p",
  caption: "span",
};

export function Text({ variant = "body", as, className, children }: TextProps) {
  const Component: ElementType = as ?? defaultElement[variant];
  const classes = [styles.text, styles[variant], className]
    .filter(Boolean)
    .join(" ");

  return <Component className={classes}>{children}</Component>;
}
