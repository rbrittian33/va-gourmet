/**
 * Carbohydrate Calculator Utility for Mobile App
 * Critical for VA Gourmet - Helps diabetic patients track carb intake
 */

import { VAColors } from '../constants/colors';
import { CartItem } from '../types/menu.types';

export interface CarbLevel {
  level: 'low' | 'optimal' | 'high' | 'danger';
  color: string;
  message: string;
}

/**
 * Calculate total carbs from cart items
 */
export function calculateTotalCarbs(cartItems: CartItem[]): number {
  return cartItems.reduce((total, item) => {
    return total + item.totalCarbs * item.quantity;
  }, 0);
}

/**
 * Get carb level classification
 * Recommended: 4-6 servings per meal (60-90 grams)
 */
export function getCarbLevel(totalCarbs: number): CarbLevel {
  if (totalCarbs < 4) {
    return {
      level: 'low',
      color: VAColors.carbLow,
      message: 'Consider adding more to meet nutritional needs',
    };
  } else if (totalCarbs >= 4 && totalCarbs <= 6) {
    return {
      level: 'optimal',
      color: VAColors.carbOptimal,
      message: 'Perfect! Within recommended range',
    };
  } else if (totalCarbs > 6 && totalCarbs <= 8) {
    return {
      level: 'high',
      color: VAColors.carbHigh,
      message: 'Approaching limit - consider reducing',
    };
  } else {
    return {
      level: 'danger',
      color: VAColors.carbDanger,
      message: 'Warning: Exceeding recommended carb servings',
    };
  }
}

/**
 * Get carb badge color based on servings
 */
export function getCarbBadgeColor(carbServings: number): string {
  if (carbServings === 0) return VAColors.carbLow;
  if (carbServings <= 2) return VAColors.carbOptimal;
  if (carbServings <= 3) return VAColors.carbHigh;
  return VAColors.carbDanger;
}

/**
 * Format carb servings for display
 */
export function formatCarbServings(carbServings: number): string {
  const rounded = Math.round(carbServings * 10) / 10; // Round to 1 decimal
  return `${rounded} ${rounded === 1 ? 'carb' : 'carbs'}`;
}

/**
 * Convert carb servings to grams (1 serving ≈ 15g)
 */
export function carbServingsToGrams(servings: number): number {
  return Math.round(servings * 15);
}

/**
 * Check if total carbs are within healthy range
 */
export function isCarbsHealthy(totalCarbs: number): boolean {
  return totalCarbs >= 4 && totalCarbs <= 6;
}
