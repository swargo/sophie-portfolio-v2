"use client";

import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";

export interface TakeoverRequest {
  href: string;
  tone: "light" | "dark";
  /** Element whose bounds a wipe starts from. */
  panel: HTMLElement;
  /** Wipe out from the panel, or bloom a circle from the pointer. */
  shape: "wipe" | "radial";
}

function readToken(name: string) {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
}

function isModifiedClick(event: MouseEvent) {
  return (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}

function wipeKeyframes(panel: HTMLElement): Keyframe[] {
  const rect = panel.getBoundingClientRect();
  const right = window.innerWidth - rect.right;
  const bottom = window.innerHeight - rect.bottom;
  return [
    { clipPath: `inset(${rect.top}px ${right}px ${bottom}px ${rect.left}px)` },
    { clipPath: "inset(0px 0px 0px 0px)" },
  ];
}

function radialKeyframes(event: MouseEvent<HTMLElement>): Keyframe[] {
  let x = event.clientX;
  let y = event.clientY;

  // Keyboard activation fires a click with no pointer position.
  if (event.detail === 0) {
    const rect = event.currentTarget.getBoundingClientRect();
    x = rect.left + rect.width / 2;
    y = rect.top + rect.height / 2;
  }

  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
  return [
    { clipPath: `circle(0px at ${x}px ${y}px)` },
    { clipPath: `circle(${radius}px at ${x}px ${y}px)` },
  ];
}

/**
 * Animated route change: a full-screen layer in the chosen tone grows over
 * the page, then the router navigates to a page with the same surface color.
 * With reduced motion the duration token is 0 and navigation is immediate.
 */
export function usePageTakeover() {
  const router = useRouter();
  const overlayRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<Animation | null>(null);
  const [active, setActive] = useState<Pick<
    TakeoverRequest,
    "href" | "tone"
  > | null>(null);

  // Reset when the page unmounts or is hidden for back/forward caching, so
  // returning never shows a covered page.
  useLayoutEffect(() => {
    return () => {
      animationRef.current?.cancel();
      animationRef.current = null;
      setActive(null);
    };
  }, []);

  function takeover(
    event: MouseEvent<HTMLAnchorElement>,
    { href, tone, panel, shape }: TakeoverRequest,
  ) {
    // Let new-tab and new-window clicks behave like any other link.
    if (isModifiedClick(event)) return;
    event.preventDefault();
    if (active) return;

    // A registered <time> token, so it always resolves to seconds.
    const duration = parseFloat(readToken("--motion-duration-takeover")) * 1000;
    const overlay = overlayRef.current;
    if (!duration || !overlay) {
      router.push(href);
      return;
    }

    const keyframes =
      shape === "wipe" ? wipeKeyframes(panel) : radialKeyframes(event);

    // Commit the tone and active panel before the first frame is drawn.
    flushSync(() => setActive({ href, tone }));

    const animation = overlay.animate(keyframes, {
      duration,
      easing: readToken("--motion-ease-emphasized"),
      fill: "forwards",
    });
    animationRef.current = animation;
    // A cancelled animation (page hidden mid-takeover) rejects; ignore it.
    animation.finished.then(
      () => router.push(href),
      () => {},
    );
  }

  return { overlayRef, active, takeover };
}
