import type { Diopter } from '../types/eye';

export const MIN_POWER: Diopter = -6.0;
export const MAX_POWER: Diopter = 6.0;
export const STEP: Diopter = 0.25;

export function generateLensOptions(): Diopter[] {
  const options: Diopter[] = [];
  for (let p = MIN_POWER; p <= MAX_POWER + 0.001; p += STEP) {
    options.push(Math.round(p * 100) / 100);
  }
  return options;
}

export const LENS_OPTIONS = generateLensOptions();
