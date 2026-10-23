import { WHEEL_LANDING_JITTER } from "./constants";

/**
 * The rotation that lands the wheel on `winnerIndex`, at least 5 full turns past `current`.
 *
 * The pointer sits at the top. The SVG is rotated -90deg so slice 0 starts
 * at the top and slices run clockwise: slice i spans [i * sliceDeg, (i+1) * sliceDeg].
 * To bring a point inside the winning slice under the pointer we rotate to
 *   -(winnerIndex * sliceDeg + sliceDeg / 2 + jitter)
 * where jitter keeps it off the exact centre so every stop looks different,
 * and we cancel out the rotation accumulated from previous spins.
 */
export function getLandingRotation(
  current: number,
  count: number,
  winnerIndex: number,
) {
  const sliceDeg = 360 / count;
  const jitter = (Math.random() * 2 - 1) * WHEEL_LANDING_JITTER * sliceDeg;
  const currentAngle = current % 360;
  const targetAngle = -(winnerIndex * sliceDeg + sliceDeg / 2 + jitter);
  // How many degrees to add so we land correctly, plus at least 5 full spins
  const delta = (((targetAngle - currentAngle) % 360) + 360) % 360;
  const fullSpins = (5 + Math.floor(Math.random() * 3)) * 360;
  return current + fullSpins + delta;
}
