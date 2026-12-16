"use client";

import { useLayoutEffect } from "react";

export interface PageToneProps {
  tone: "light" | "dark";
}

/**
 * Extends a page's tone to <html>, so the canvas around the page (overscroll,
 * the area behind the browser UI) matches it. The layout effect cleanup runs
 * when the page unmounts *or* is hidden for back/forward caching, so a page
 * that's no longer visible can never set the tone for the one that is.
 */
export function PageTone({ tone }: PageToneProps) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.pageTone = tone;
    return () => {
      if (root.dataset.pageTone === tone) delete root.dataset.pageTone;
    };
  }, [tone]);

  return null;
}
