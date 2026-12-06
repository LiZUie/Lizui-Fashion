import { useCallback } from 'react';

export type HapticPattern = 'light' | 'medium' | 'success' | 'error';

const PATTERNS: Record<HapticPattern, number | number[]> = {
  light: 8,
  medium: 14,
  success: [10, 28, 14],
  error: [22, 32, 22],
};

export function useWebHaptics() {
  const triggerHaptic = useCallback((pattern: HapticPattern = 'light') => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(PATTERNS[pattern]);
      } catch {
        // Ignore unsupported vibration contexts
      }
    }
  }, []);

  return { triggerHaptic };
}
