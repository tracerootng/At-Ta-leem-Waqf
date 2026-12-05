/**
 * Lightweight, safe tactile haptic feedback utility for mobile browsers
 * supporting the Vibration API. Gracefully no-ops on desktop or unsupported devices.
 */

function canVibrate(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false;
  }
  return typeof navigator.vibrate === 'function';
}

function trigger(pattern: number | number[]): void {
  if (!canVibrate()) return;
  try {
    navigator.vibrate(pattern);
  } catch {
    // Ignore browser security restrictions if called outside a user gesture
  }
}

export const haptic = {
  /** Subtle crisp tap for links, chips, filter tabs, and slide dots */
  selection: () => trigger(8),
  /** Light tactile press for standard buttons and navigation */
  light: () => trigger(11),
  /** Noticeable press for primary CTAs, opening modals, or menu drawer */
  medium: () => trigger(18),
  /** Distinct double-tap confirmation for copy, save, download, or form submit */
  success: () => trigger([12, 42, 22]),
  /** Gentle alert pulse for validation errors */
  warning: () => trigger([18, 34, 18]),
};
