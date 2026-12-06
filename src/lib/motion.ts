export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const EASE_EXIT = [0.25, 0.46, 0.45, 0.94] as const;

export const SPRING_HOVER = {
  type: 'spring' as const,
  stiffness: 400,
  damping: 28,
  mass: 1,
};

export const SPRING_PILL = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 32,
  mass: 1,
};

export const DURATION_TAP = 0.16;
export const DURATION_ENTER = 0.24;
export const DURATION_EXIT = 0.14;

export function staggerDelay(index: number): number {
  return Math.min(index * 0.015, 0.05);
}
