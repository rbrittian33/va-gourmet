/**
 * VA Gourmet Design System - Colors
 * Official VA Brand Colors for Perry Point VA Medical Center
 */

export const VAColors = {
  // Primary Brand Colors
  primary: '#003F87',        // VA Navy Blue (primary buttons, headers)
  secondary: '#BA0C2F',      // VA Red (accents, alerts)

  // Status Colors
  success: '#4CAF50',        // Green (confirmations, good status)
  warning: '#FFC107',        // Amber (warnings, moderate carbs)
  danger: '#FF5722',         // Red-Orange (errors, high carbs/sodium)
  info: '#2196F3',           // Blue (information, in-progress)

  // Carbohydrate Level Indicators (CRITICAL)
  carbLow: '#4CAF50',        // 0-3 servings (under recommended)
  carbOptimal: '#8BC34A',    // 4-6 servings (optimal range)
  carbHigh: '#FFC107',       // 7-8 servings (approaching limit)
  carbDanger: '#FF5722',     // 9+ servings (over limit)

  // Text Colors
  textPrimary: '#1A1A1A',    // Primary text (near black)
  textSecondary: '#757575',  // Secondary text (gray)
  textLight: '#BDBDBD',      // Light text (disabled states)
  textWhite: '#FFFFFF',      // White text (on dark backgrounds)

  // Background Colors
  background: '#F5F5F5',     // App background (light gray)
  surface: '#FFFFFF',        // Cards, modals (white)
  divider: '#E0E0E0',        // Borders, dividers

  // Accent Colors
  favorite: '#E91E63',       // Pink (favorites, hearts)
  highlight: '#FFF59D',      // Light yellow (selected items)
  overlay: 'rgba(0, 0, 0, 0.5)', // Modal overlays

  // Category Colors (for visual organization)
  breakfast: '#FF9800',      // Orange
  lunch: '#2196F3',          // Blue
  dinner: '#673AB7',         // Purple
  beverages: '#00BCD4',      // Cyan
  desserts: '#E91E63',       // Pink

  // High Sodium Warning
  highSodium: '#FF5722',     // Red-Orange (matches danger)
};

export default VAColors;
