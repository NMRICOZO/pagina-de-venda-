import {
  GUARANTEED_PRIZE_INDEX,
  ROULETTE_FULL_SPINS,
  ROULETTE_SEGMENTS,
  ROULETTE_SESSION_KEY,
} from '../data/promoRouletteConfig';

export type RouletteSessionStatus = 'shown' | 'closed' | 'revealed' | 'clicked';

export interface StorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

/**
 * Normalizes any degree value into the range [0, 360).
 */
export function normalizeDegrees(degrees: number): number {
  const mod = degrees % 360;
  return mod < 0 ? mod + 360 : mod;
}

/**
 * Returns the center angle (in degrees clockwise from 12 o'clock) of a wheel segment.
 */
export function getSegmentCenterAngle(
  segmentIndex: number,
  segmentCount: number = ROULETTE_SEGMENTS.length
): number {
  const sliceAngle = 360 / segmentCount;
  return segmentIndex * sliceAngle + sliceAngle / 2;
}

/**
 * Computes the final cumulative clockwise rotation (in degrees) so that after
 * `fullSpins` complete revolutions, the top pointer (12 o'clock / 0 deg) points
 * directly at the center of `targetIndex`.
 */
export function calculateSpinTargetRotation(
  currentRotation: number,
  targetIndex: number = GUARANTEED_PRIZE_INDEX,
  segmentCount: number = ROULETTE_SEGMENTS.length,
  fullSpins: number = ROULETTE_FULL_SPINS
): number {
  const safeSpins = Math.max(4, Math.floor(fullSpins));
  const targetCenter = getSegmentCenterAngle(targetIndex, segmentCount);
  const desiredMod = normalizeDegrees(360 - targetCenter);
  const currentMod = normalizeDegrees(currentRotation);
  const deltaToTarget = normalizeDegrees(desiredMod - currentMod);
  return currentRotation + safeSpins * 360 + deltaToTarget;
}

/**
 * Given a wheel clockwise rotation in degrees, returns the index of the segment
 * currently positioned under the top (12 o'clock) pointer.
 */
export function getSegmentIndexAtPointer(
  rotationDeg: number,
  segmentCount: number = ROULETTE_SEGMENTS.length
): number {
  const sliceAngle = 360 / segmentCount;
  const wheelAngleUnderPointer = normalizeDegrees(360 - normalizeDegrees(rotationDeg));
  return Math.floor(wheelAngleUnderPointer / sliceAngle) % segmentCount;
}

/**
 * Builds an SVG path for a pie slice measured clockwise from 12 o'clock.
 */
export function describeWheelSlicePath(
  cx: number,
  cy: number,
  radius: number,
  startDegClockwiseFromTop: number,
  endDegClockwiseFromTop: number
): string {
  const startRad = ((startDegClockwiseFromTop - 90) * Math.PI) / 180;
  const endRad = ((endDegClockwiseFromTop - 90) * Math.PI) / 180;
  const x1 = cx + radius * Math.cos(startRad);
  const y1 = cy + radius * Math.sin(startRad);
  const x2 = cx + radius * Math.cos(endRad);
  const y2 = cy + radius * Math.sin(endRad);
  const largeArcFlag = endDegClockwiseFromTop - startDegClockwiseFromTop > 180 ? 1 : 0;

  return `M ${cx} ${cy} L ${x1.toFixed(3)} ${y1.toFixed(3)} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2.toFixed(3)} ${y2.toFixed(3)} Z`;
}

/**
 * Checks whether the promotional roulette can still be auto-shown in the current session.
 * Once it has been shown, closed, revealed, or clicked in this session, it will not open again.
 */
export function canAutoShowRoulette(
  storage: StorageLike | null | undefined,
  key: string = ROULETTE_SESSION_KEY
): boolean {
  if (!storage) return true;
  try {
    const existing = storage.getItem(key);
    return !existing;
  } catch {
    return true;
  }
}

/**
 * Persists the roulette session status safely without throwing in private/restricted browsers.
 */
export function markRouletteSessionStatus(
  storage: StorageLike | null | undefined,
  status: RouletteSessionStatus,
  key: string = ROULETTE_SESSION_KEY
): void {
  if (!storage) return;
  try {
    storage.setItem(key, status);
  } catch {
    // Ignore storage quota or Safari private-mode exceptions gracefully
  }
}

/**
 * Initial resting rotation (157.5 deg) puts 15% OFF cleanly under the top pointer
 * and leaves the golden 50% OFF slice visible on the lower-right before spinning.
 */
export const INITIAL_WHEEL_ROTATION_DEG = 157.5;
