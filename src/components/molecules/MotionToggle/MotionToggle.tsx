"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "@/components/atoms/Icon";
import {
  isMotionPaused,
  isSystemReducedMotion,
  setMotionPaused,
  subscribeToMotion,
} from "@/hooks/motion";
import styles from "./MotionToggle.module.css";

const onServer = () => false;

/**
 * Stops all looping and decorative motion (WCAG 2.2.2) and remembers the
 * choice. Hidden when the OS already asks for reduced motion.
 */
export function MotionToggle() {
  const paused = useSyncExternalStore(
    subscribeToMotion,
    isMotionPaused,
    onServer,
  );
  const systemReduced = useSyncExternalStore(
    subscribeToMotion,
    isSystemReducedMotion,
    onServer,
  );

  if (systemReduced) return null;

  return (
    <button
      type="button"
      className={styles.toggle}
      aria-pressed={paused}
      onClick={() => setMotionPaused(!paused)}
    >
      <Icon name={paused ? "play" : "pause"} className={styles.icon} />
      Pause motion
    </button>
  );
}
