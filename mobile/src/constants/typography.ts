/**
 * VA Gourmet Design System - Typography
 * Accessible typography system for veterans
 */

export const VATypography = {
  // Font Sizes (accessible for veterans)
  h1: 32,      // Screen titles
  h2: 28,      // Section headers
  h3: 24,      // Subsection headers
  h4: 20,      // Card titles
  body: 16,    // Body text (minimum for accessibility)
  caption: 14, // Labels, small text
  button: 18,  // Button text

  // Font Weights
  light: '300' as const,
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,

  // Line Heights
  lineHeightTight: 1.2,
  lineHeightNormal: 1.5,
  lineHeightLoose: 1.8,
};

export default VATypography;
