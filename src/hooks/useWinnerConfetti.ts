"use client";
import { useEffect } from "react";
import confetti from "canvas-confetti";

const DURATION = 3000;

/**
 * Fires confetti from both sides of the screen for 3s whenever `trigger` becomes truthy.
 */
export function useWinnerConfetti(trigger: unknown, colors: string[]) {
  useEffect(() => {
    if (!trigger) return;

    const animationEnd = Date.now() + DURATION;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };
    const randomInRange = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        clearInterval(interval);
        return;
      }

      const particleCount = 50 * (timeLeft / DURATION);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors,
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors,
      });
    }, 250);

    return () => clearInterval(interval);
    // colors are static constants; only re-run when the winner changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger]);
}
