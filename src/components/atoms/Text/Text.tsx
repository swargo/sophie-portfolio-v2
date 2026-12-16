import type { ElementType, ReactNode } from "react";
import styles from "./Text.module.css";
import { cx } from "@/utils/cx";

export type TextVariant = "display" | "headline" | "title" | "body" | "caption";

type TextElement = "h1" | "h2" | "h3" | "p" | "span" | "div";

export interface TextProps {
  /** Visual style. Independent of the rendered element. */
  variant?: TextVariant;
  /** Semantic element to render. Defaults to a sensible tag per variant. */
  as?: TextElement;
  id?: string;
  className?: string;
  children: ReactNode;
}

const defaultElement: Record<TextVariant, TextElement> = {
  display: "span",
  headline: "h2",
  title: "h2",
  body: "p",
  caption: "span",
};

export function Text({
  variant = "body",
  as,
  id,
  className,
  children,
}: TextProps) {
  const Component: ElementType = as ?? defaultElement[variant];

  return (
    <Component id={id} className={cx(styles.text, styles[variant], className)}>
      {children}
    </Component>
  );
}
