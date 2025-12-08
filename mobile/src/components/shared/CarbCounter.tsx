import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getCarbLevel, formatCarbServings, carbServingsToGrams } from '../../utils/carbCalculator';
import { VAColors } from '../../constants/colors';
import { VASpacing, VABorderRadius } from '../../constants/spacing';
import { VATypography } from '../../constants/typography';

interface CarbCounterProps {
  totalCarbs: number;
  showDetails?: boolean;
}

export const CarbCounter: React.FC<CarbCounterProps> = ({ totalCarbs, showDetails = true }) => {
  const carbLevel = getCarbLevel(totalCarbs);

  return (
    <View style={[styles.container, { backgroundColor: carbLevel.color }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Total Carbs</Text>
        <Text style={styles.carbValue}>{formatCarbServings(totalCarbs)}</Text>
      </View>

      {showDetails && (
        <>
          <Text style={styles.grams}>({carbServingsToGrams(totalCarbs)}g)</Text>
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${Math.min((totalCarbs / 10) * 100, 100)}%`,
                    backgroundColor: VAColors.surface,
                  },
                ]}
              />
            </View>
          </View>
          <Text style={styles.message}>{carbLevel.message}</Text>
          <Text style={styles.recommendation}>
            Recommended: 4-6 servings (60-90g) per meal
          </Text>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: VASpacing.md,
    borderRadius: VABorderRadius.large,
    marginHorizontal: VASpacing.md,
    marginVertical: VASpacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: VASpacing.xs,
  },
  title: {
    fontSize: VATypography.h4,
    fontWeight: VATypography.bold,
    color: VAColors.textWhite,
  },
  carbValue: {
    fontSize: VATypography.h2,
    fontWeight: VATypography.bold,
    color: VAColors.textWhite,
  },
  grams: {
    fontSize: VATypography.caption,
    color: VAColors.textWhite,
    marginBottom: VASpacing.sm,
    opacity: 0.9,
  },
  progressContainer: {
    marginVertical: VASpacing.sm,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: VABorderRadius.small,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: VABorderRadius.small,
  },
  message: {
    fontSize: VATypography.body,
    fontWeight: VATypography.semibold,
    color: VAColors.textWhite,
    marginTop: VASpacing.sm,
  },
  recommendation: {
    fontSize: VATypography.caption,
    color: VAColors.textWhite,
    marginTop: VASpacing.xs,
    opacity: 0.9,
  },
});
