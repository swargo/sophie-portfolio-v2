/**
 * Motion preference helpers. The source of truth is the --motion-on token
 * (see tokens.css): 0 when the OS asks for reduced motion or the visitor has
 * paused motion with the on-page control.
 */

const STORAGE_KEY = "motion";
const PAUSED = "paused";
const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

/** True when motion is off for either reason. */
export function isMotionOff() {
  return (
    getComputedStyle(document.documentElement)
      .getPropertyValue("--motion-on")
      .trim() === "0"
  );
}

export function isMotionPaused() {
  return document.documentElement.dataset.motion === PAUSED;
}

export function isSystemReducedMotion() {
  return window.matchMedia(REDUCE_QUERY).matches;
}

export function setMotionPaused(paused: boolean) {
  const root = document.documentElement;
  if (paused) root.dataset.motion = PAUSED;
  else delete root.dataset.motion;
  try {
    if (paused) localStorage.setItem(STORAGE_KEY, PAUSED);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage unavailable; the choice lasts for this visit.
  }
}

/** Calls back whenever either source of the motion setting changes. */
export function subscribeToMotion(callback: () => void) {
  const media = window.matchMedia(REDUCE_QUERY);
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-motion"],
  });
  media.addEventListener("change", callback);
  return () => {
    observer.disconnect();
    media.removeEventListener("change", callback);
  };
}

/** Inlined in <head> to restore a paused choice before first paint. */
export const motionPreferenceScript = `(function(){try{if(localStorage.getItem("${STORAGE_KEY}")==="${PAUSED}")document.documentElement.dataset.motion="${PAUSED}"}catch(e){}})()`;
