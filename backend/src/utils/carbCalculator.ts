/**
 * Carbohydrate Calculator Utility
 * Critical for VA Gourmet - Helps diabetic patients track carb intake
 */

export interface CarbItem {
  carbServings: number;
  quantity?: number;
}

export interface CarbLevel {
  level: 'low' | 'optimal' | 'high' | 'danger';
  color: string;
  message: string;
}

/**
 * Calculate total carbs from an array of items
 */
export function calculateTotalCarbs(items: CarbItem[]): number {
  return items.reduce((total, item) => {
    const quantity = item.quantity || 1;
    return total + Number(item.carbServings) * quantity;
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
      color: '#4CAF50', // Green
      message: 'Consider adding more to meet nutritional needs',
    };
  } else if (totalCarbs >= 4 && totalCarbs <= 6) {
    return {
      level: 'optimal',
      color: '#8BC34A', // Light Green
      message: 'Perfect! Within recommended range',
    };
  } else if (totalCarbs > 6 && totalCarbs <= 8) {
    return {
      level: 'high',
      color: '#FFC107', // Yellow/Amber
      message: 'Approaching limit - consider reducing',
    };
  } else {
    return {
      level: 'danger',
      color: '#FF5722', // Red-Orange
      message: 'Warning: Exceeding recommended carb servings',
    };
  }
}

/**
 * Get carb badge color based on servings
 */
export function getCarbBadgeColor(carbServings: number): string {
  if (carbServings === 0) return '#4CAF50'; // Green
  if (carbServings <= 2) return '#8BC34A'; // Light green
  if (carbServings <= 3) return '#FFC107'; // Yellow
  return '#FF5722'; // Red
}

/**
 * Format carb servings for display
 */
export function formatCarbServings(carbServings: number): string {
  return `${carbServings.toFixed(1)} ${carbServings === 1 ? 'carb' : 'carbs'}`;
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
