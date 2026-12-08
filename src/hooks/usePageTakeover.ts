"use client";

import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";

export type TakeoverShape =
  /** Grow from the panel's current bounds out to the full viewport. */
  | "wipe"
  /** Grow a circle from the pointer (or the link's center, for keyboard). */
  | "radial";

export interface TakeoverRequest {
  href: string;
  tone: "light" | "dark";
  /** Element whose bounds the wipe starts from. */
  panel: HTMLElement;
  shape: TakeoverShape;
}

interface ActiveTakeover {
  href: string;
  tone: "light" | "dark";
}

/** Reads a duration token such as "800ms" or "0.8s" in milliseconds. */
function readDuration(name: string) {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  const amount = parseFloat(value);
  if (Number.isNaN(amount)) return 0;
  return value.endsWith("ms") ? amount : amount * 1000;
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
 * the page, then the router navigates. The destination is expected to share
 * the tone's surface color, so the hand-off is seamless.
 *
 * Duration and easing come from motion tokens; when reduced motion zeroes the
 * duration, navigation happens immediately.
 */
export function usePageTakeover() {
  const router = useRouter();
  const overlayRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<Animation | null>(null);
  const [active, setActive] = useState<ActiveTakeover | null>(null);

  // Reset if this page is hidden or unmounted (including when Next preserves
  // it with <Activity>), so returning never shows a covered page.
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
    // Let new-tab / new-window clicks behave like any other link.
    if (isModifiedClick(event)) return;
    event.preventDefault();
    if (active) return;

    const duration = readDuration("--motion-duration-takeover");
    const overlay = overlayRef.current;
    if (duration === 0 || !overlay) {
      router.push(href);
      return;
    }

    const keyframes =
      shape === "wipe" ? wipeKeyframes(panel) : radialKeyframes(event);

    // Commit the tone and active panel before the first frame is drawn.
    flushSync(() => setActive({ href, tone }));

    const animation = overlay.animate(keyframes, {
      duration,
      easing: readToken("--motion-ease-emphasized") || "ease-in-out",
      fill: "forwards",
    });
    animationRef.current = animation;

    animation.finished.then(
      () => router.push(href),
      () => {
        // Cancelled (page hidden mid-animation) — nothing to do.
      },
    );
  }

  return { overlayRef, active, takeover };
}
