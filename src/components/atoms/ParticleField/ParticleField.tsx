"use client";

import { useEffect, useRef } from "react";
import styles from "./ParticleField.module.css";

export interface ParticleFieldProps {
  /** Particles per 10,000 px² of canvas. */
  density?: number;
  /** Upper bound regardless of canvas size. */
  maxParticles?: number;
  /** Gently push particles away from a fine pointer (mouse, trackpad). */
  interactive?: boolean;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  speed: number;
  heading: number;
  /** Extra velocity from the pointer; decays back to zero. */
  pushX: number;
  pushY: number;
  twinkleRate: number;
  twinklePhase: number;
}

const WANDER = 0.6; // radians/s of random heading drift
const POINTER_RADIUS = 120; // px
const POINTER_STRENGTH = 90; // px/s at the pointer's center
const PUSH_DECAY = 0.94; // per frame at 60fps
const EDGE = 8; // px beyond the edge before wrapping

const random = (min: number, max: number) => min + Math.random() * (max - min);

function createParticle(width: number, height: number): Particle {
  return {
    x: random(0, width),
    y: random(0, height),
    radius: random(0.8, 2),
    alpha: random(0.3, 0.75),
    speed: random(4, 14),
    heading: random(0, Math.PI * 2),
    pushX: 0,
    pushY: 0,
    twinkleRate: random(0.3, 0.9),
    twinklePhase: random(0, Math.PI * 2),
  };
}

/**
 * Decorative field of slowly drifting dots, drawn in the canvas's CSS `color`.
 * Animates only when motion is allowed; otherwise renders a single still frame.
 */
export function ParticleField({
  density = 0.9,
  maxParticles = 140,
  interactive = true,
  className,
}: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");

    let width = 0;
    let height = 0;
    let color = "#fff";
    let particles: Particle[] = [];
    let frame = 0;
    let lastTime = 0;
    const pointer = { x: -Infinity, y: -Infinity };

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas!.width = Math.round(width * ratio);
      canvas!.height = Math.round(height * ratio);
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      color = getComputedStyle(canvas!).color;

      // Keep existing particles where possible so a resize doesn't "reset" the field.
      const target = Math.min(
        maxParticles,
        Math.round(((width * height) / 10_000) * density),
      );
      particles = particles.slice(0, target);
      for (const p of particles) {
        p.x = Math.min(p.x, width);
        p.y = Math.min(p.y, height);
      }
      while (particles.length < target) {
        particles.push(createParticle(width, height));
      }

      if (reducedMotion.matches) draw(0);
    }

    function step(seconds: number, time: number) {
      const decay = Math.pow(PUSH_DECAY, seconds * 60);

      for (const p of particles) {
        p.heading += random(-WANDER, WANDER) * seconds;

        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0 && distance < POINTER_RADIUS) {
          const force = (1 - distance / POINTER_RADIUS) ** 2 * POINTER_STRENGTH;
          p.pushX += (dx / distance) * force * seconds * 4;
          p.pushY += (dy / distance) * force * seconds * 4;
        }
        p.pushX *= decay;
        p.pushY *= decay;

        p.x += (Math.cos(p.heading) * p.speed + p.pushX) * seconds;
        p.y += (Math.sin(p.heading) * p.speed + p.pushY) * seconds;

        if (p.x < -EDGE) p.x = width + EDGE;
        else if (p.x > width + EDGE) p.x = -EDGE;
        if (p.y < -EDGE) p.y = height + EDGE;
        else if (p.y > height + EDGE) p.y = -EDGE;
      }

      draw(time);
    }

    function draw(time: number) {
      context!.clearRect(0, 0, width, height);
      context!.fillStyle = color;
      for (const p of particles) {
        const twinkle = Math.sin(time * p.twinkleRate + p.twinklePhase) * 0.15;
        context!.globalAlpha = Math.max(0, Math.min(1, p.alpha + twinkle));
        context!.beginPath();
        context!.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        context!.fill();
      }
      context!.globalAlpha = 1;
    }

    function tick(now: number) {
      // Clamp so returning to a background tab doesn't teleport particles.
      const seconds = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      step(seconds, now / 1000);
      frame = requestAnimationFrame(tick);
    }

    function start() {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) {
        draw(0);
        return;
      }
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function onPointerMove(event: PointerEvent) {
      if (!interactive || !finePointer.matches) return;
      const rect = canvas!.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    }

    function onPointerLeave() {
      pointer.x = -Infinity;
      pointer.y = -Infinity;
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    start();

    reducedMotion.addEventListener("change", start);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reducedMotion.removeEventListener("change", start);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave,
      );
    };
  }, [density, maxParticles, interactive]);

  const classes = [styles.canvas, className].filter(Boolean).join(" ");
  return <canvas ref={canvasRef} className={classes} aria-hidden="true" />;
}
