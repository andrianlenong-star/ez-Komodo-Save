export interface CelebrationDancePose {
  spinY: number;
  hipSway: number;
  posX: number;
  posY: number;
  tiltZ: number;
  scaleX: number;
  scaleY: number;
  auraOpacity: number;
}

function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Computes joyful full 360° spin ("berputar") + rhythmic hip wiggle ("goyang pinggul")
 * parameters for happy (correct letter) and victory (word solved) mascot states.
 */
export function computeCelebrationDance(
  phase: number,
  mode: 'happy' | 'victory',
): CelebrationDancePose {
  const isVictory = mode === 'victory';
  const safePhase = Math.max(0, phase);

  // Full 360° spin early in each cycle, then hold front-facing while wiggling hips
  const cycleDuration = isVictory ? 1.55 : 1.95;
  const spinDuration = isVictory ? 0.68 : 0.78;
  const cycleTime = safePhase % cycleDuration;

  const freq = isVictory ? 11.4 : 9.6;
  const hipWave = Math.sin(safePhase * freq);
  const hop = Math.abs(Math.sin(safePhase * freq * 0.5));
  const clapBeat = Math.abs(Math.sin(safePhase * (isVictory ? 12.8 : 10.8)));

  let spinY: number;
  if (cycleTime < spinDuration) {
    // Smooth cubic ease-in-out full 360-degree turn around the Y axis
    const t = cycleTime / spinDuration;
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    spinY = eased * Math.PI * 2;
  } else {
    // Subtle playful hip-twist while smiling & clapping straight at the player
    spinY = hipWave * (isVictory ? 0.16 : 0.12);
  }

  const hipSway = hipWave * (isVictory ? 0.28 : 0.22);
  const posX = hipWave * (isVictory ? 0.11 : 0.08);
  const posY = 0.02 + hop * (isVictory ? 0.24 : 0.16);
  // Counter-tilt shoulders opposite the swinging hips for natural "goyang pinggul"
  const tiltZ = -hipWave * (isVictory ? 0.13 : 0.1);
  const scaleY = 0.96 + hop * 0.09 + clapBeat * 0.025;
  const scaleX = 1.04 - hop * 0.05 + clapBeat * 0.025;
  const auraOpacity = isVictory ? 0.78 : 0.54;

  return {
    spinY,
    hipSway,
    posX,
    posY,
    tiltZ,
    scaleX,
    scaleY,
    auraOpacity,
  };
}

/**
 * Computes horizontal vertex displacement along the mascot card for hip wiggle:
 * - Feet stay strictly anchored on the ground shadow (normY <= 0.06 -> 0).
 * - Waist/hips (normY ≈ 0.36) get peak left-right swing.
 * - Upper torso/head (normY ≈ 0.72) gets a subtle counter-sway for lively dance feel.
 */
export function computeHipWiggleVertexOffsetX(
  normY: number,
  hipSway: number,
): number {
  if (Math.abs(hipSway) < 1e-5) return 0;
  const anchorMask = smoothstep(0.06, 0.22, normY);
  const hipPeak = Math.exp(-Math.pow((normY - 0.36) / 0.21, 2));
  const upperCounter = -0.24 * Math.exp(-Math.pow((normY - 0.74) / 0.16, 2));
  return anchorMask * (hipPeak + upperCounter) * hipSway;
}
