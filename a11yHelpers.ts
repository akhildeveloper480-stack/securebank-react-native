// ============================================================
// SecureBank - Accessibility Utilities
// Helpers to ensure WCAG 2.1 AA compliance
// ============================================================

import { AccessibilityInfo, Platform } from 'react-native';

/**
 * Announce a message to screen readers
 * Used for dynamic content changes (e.g., balance updated, transfer completed)
 */
export const announceForAccessibility = (message: string): void => {
  AccessibilityInfo.announceForAccessibility(message);
};

/**
 * Check if screen reader is currently active
 */
export const isScreenReaderEnabled = async (): Promise<boolean> => {
  return AccessibilityInfo.isScreenReaderEnabled();
};

/**
 * Check if reduce motion is enabled
 */
export const isReduceMotionEnabled = async (): Promise<boolean> => {
  return AccessibilityInfo.isReduceMotionEnabled();
};

/**
 * Format currency for screen reader announcement
 * "$1,234.56" → "one thousand two hundred thirty four dollars and fifty six cents"
 */
export const formatCurrencyForA11y = (amount: number, currency = 'USD'): string => {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(Math.abs(amount));

  const sign = amount < 0 ? 'negative ' : '';
  return `${sign}${formatted}`;
};

/**
 * Format date for screen reader
 */
export const formatDateForA11y = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Generate accessibility label for transaction items
 */
export const getTransactionA11yLabel = (transaction: {
  type: string;
  description: string;
  amount: number;
  date: string;
  status: string;
}): string => {
  const typeLabel = transaction.type === 'credit' ? 'Deposit' : 'Payment';
  const amount = formatCurrencyForA11y(transaction.amount);
  const date = formatDateForA11y(transaction.date);

  return `${typeLabel}: ${transaction.description}, ${amount}, ${date}, status ${transaction.status}`;
};

/**
 * Check color contrast ratio (WCAG 2.1 AA)
 * Returns true if contrast ratio meets AA standard
 */
export const meetsContrastRequirement = (
  foreground: string,
  background: string,
  isLargeText = false
): boolean => {
  const fgLuminance = getRelativeLuminance(hexToRgb(foreground));
  const bgLuminance = getRelativeLuminance(hexToRgb(background));

  const lighter = Math.max(fgLuminance, bgLuminance);
  const darker = Math.min(fgLuminance, bgLuminance);
  const ratio = (lighter + 0.05) / (darker + 0.05);

  // AA requires 4.5:1 for normal text, 3:1 for large text
  return isLargeText ? ratio >= 3.0 : ratio >= 4.5;
};

/**
 * Calculate relative luminance of an RGB color
 */
function getRelativeLuminance(rgb: { r: number; g: number; b: number }): number {
  const [r, g, b] = [rgb.r, rgb.g, rgb.b].map((c) => {
    const sRGB = c / 255;
    return sRGB <= 0.03928 ? sRGB / 12.92 : Math.pow((sRGB + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Convert hex color to RGB
 */
function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return { r: 0, g: 0, b: 0 };

  return {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  };
}

/**
 * Get accessibility props for a focusable element
 */
export const getFocusableProps = (label: string, hint?: string) => ({
  accessible: true,
  accessibilityLabel: label,
  ...(hint && { accessibilityHint: hint }),
  ...Platform.select({
    ios: {},
    android: {
      importantForAccessibility: 'yes' as const,
    },
  }),
});

/**
 * Get accessibility props for decorative elements
 */
export const getDecorativeProps = () => ({
  accessible: false,
  accessibilityElementsHidden: true,
  importantForAccessibility: 'no' as const,
});

/**
 * Minimum touch target sizes per platform (in points)
 */
export const MIN_TOUCH_TARGET = {
  width: 44,
  height: 44,
};

/**
 * Live region props for dynamic content
 */
export const getLiveRegionProps = (polite = true) => ({
  accessibilityLiveRegion: (polite ? 'polite' : 'assertive') as 'polite' | 'assertive',
});
