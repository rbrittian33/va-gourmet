import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getCarbBadgeColor, formatCarbServings } from '../../utils/carbCalculator';
import { VABorderRadius, VASpacing } from '../../constants/spacing';
import { VATypography } from '../../constants/typography';

interface CarbBadgeProps {
  carbServings: number;
  size?: 'small' | 'medium' | 'large';
}

export const CarbBadge: React.FC<CarbBadgeProps> = ({ carbServings, size = 'medium' }) => {
  const color = getCarbBadgeColor(carbServings);

  return (
    <View style={[styles.badge, { backgroundColor: color }, styles[size]]}>
      <Text style={[styles.text, styles[`${size}Text`]]}>
        {formatCarbServings(carbServings)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    borderRadius: VABorderRadius.large,
    paddingHorizontal: VASpacing.sm,
    paddingVertical: VASpacing.xs,
    alignSelf: 'flex-start',
  },
  text: {
    color: '#FFFFFF',
    fontWeight: VATypography.semibold,
  },
  small: {
    paddingHorizontal: VASpacing.xs,
    paddingVertical: 2,
  },
  smallText: {
    fontSize: 10,
  },
  medium: {
    paddingHorizontal: VASpacing.sm,
    paddingVertical: VASpacing.xs,
  },
  mediumText: {
    fontSize: 12,
  },
  large: {
    paddingHorizontal: VASpacing.md,
    paddingVertical: VASpacing.sm,
  },
  largeText: {
    fontSize: 14,
  },
});
