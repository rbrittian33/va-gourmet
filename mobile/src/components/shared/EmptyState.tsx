import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { VAColors } from '../../constants/colors';
import { VASpacing, VABorderRadius } from '../../constants/spacing';
import { VATypography } from '../../constants/typography';

interface EmptyStateProps {
  icon: string;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  message,
  actionLabel,
  onAction,
}) => {
  return (
    <View style={styles.container}>
      <Icon name={icon} size={80} color={VAColors.textLight} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>

      {actionLabel && onAction && (
        <TouchableOpacity style={styles.button} onPress={onAction} activeOpacity={0.8}>
          <Text style={styles.buttonText}>{actionLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: VASpacing.xl,
  },
  title: {
    fontSize: VATypography.h3,
    fontWeight: VATypography.bold,
    color: VAColors.textPrimary,
    marginTop: VASpacing.lg,
    marginBottom: VASpacing.sm,
    textAlign: 'center',
  },
  message: {
    fontSize: VATypography.body,
    color: VAColors.textSecondary,
    textAlign: 'center',
    marginBottom: VASpacing.lg,
    lineHeight: VATypography.body * VATypography.lineHeightNormal,
  },
  button: {
    backgroundColor: VAColors.primary,
    paddingHorizontal: VASpacing.xl,
    paddingVertical: VASpacing.md,
    borderRadius: VABorderRadius.medium,
    marginTop: VASpacing.md,
  },
  buttonText: {
    fontSize: VATypography.button,
    fontWeight: VATypography.semibold,
    color: VAColors.textWhite,
  },
});
