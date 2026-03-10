import type { Diopter, EyeCondition } from '../types/eye';

const BLUR_SCALE_FACTOR = 5;

export function calculateBlur(simulatedError: Diopter, lensPower: Diopter): number {
  return Math.abs(simulatedError + lensPower) * BLUR_SCALE_FACTOR;
}

export function determineDiagnosis(correctiveLens: Diopter): EyeCondition {
  if (Math.abs(correctiveLens) < 0.25) return 'emmetropia';
  if (correctiveLens < 0) return 'myopia';
  return 'hyperopia';
}

export function formatDiopter(d: Diopter): string {
  const sign = d > 0 ? '+' : '';
  return `${sign}${d.toFixed(2)}D`;
}

export function getVisualAcuity(blurPx: number): string {
  if (blurPx <= 1) return '20/20';
  if (blurPx <= 3) return '20/25';
  if (blurPx <= 5) return '20/30';
  if (blurPx <= 8) return '20/40';
  if (blurPx <= 12) return '20/50';
  if (blurPx <= 16) return '20/70';
  if (blurPx <= 22) return '20/100';
  return '20/200';
}

export function getConditionLabel(condition: EyeCondition): string {
  switch (condition) {
    case 'myopia': return 'Myopia (Nearsightedness)';
    case 'hyperopia': return 'Hyperopia (Farsightedness)';
    case 'emmetropia': return 'Emmetropia (Normal Vision)';
  }
}

export function getConditionDescription(condition: EyeCondition): string {
  switch (condition) {
    case 'myopia':
      return 'Light focuses in front of the retina, causing distant objects to appear blurry. Corrected with concave (negative) lenses that diverge light rays before they enter the eye.';
    case 'hyperopia':
      return 'Light focuses behind the retina, causing close objects to appear blurry. Corrected with convex (positive) lenses that converge light rays before they enter the eye.';
    case 'emmetropia':
      return 'Light focuses directly on the retina. No corrective lenses needed — you have perfect vision!';
  }
}

export function generateRandomError(): Diopter {
  const isMyopia = Math.random() > 0.5;
  const magnitude = Math.round((Math.random() * 3.5 + 0.5) * 4) / 4;
  return isMyopia ? -magnitude : magnitude;
}

export function getSeverity(diopter: Diopter): string {
  const abs = Math.abs(diopter);
  if (abs <= 0.25) return 'None';
  if (abs <= 1.5) return 'Mild';
  if (abs <= 3.0) return 'Moderate';
  if (abs <= 5.0) return 'High';
  return 'Severe';
}
