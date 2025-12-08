import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { OrderStatus } from '../../types/order.types';
import { VAColors } from '../../constants/colors';
import { VASpacing, VABorderRadius } from '../../constants/spacing';
import { VATypography } from '../../constants/typography';
import { Icons } from '../../constants/icons';

interface OrderStatusBadgeProps {
  status: OrderStatus;
  size?: 'small' | 'medium' | 'large';
}

const STATUS_CONFIG = {
  PENDING: {
    icon: Icons.pending,
    color: VAColors.warning,
    label: 'Pending',
  },
  CONFIRMED: {
    icon: Icons.confirmed,
    color: VAColors.success,
    label: 'Confirmed',
  },
  IN_PROGRESS: {
    icon: Icons.inProgress,
    color: VAColors.info,
    label: 'In Progress',
  },
  READY: {
    icon: Icons.ready,
    color: VAColors.success,
    label: 'Ready',
  },
  DELIVERED: {
    icon: Icons.delivered,
    color: VAColors.success,
    label: 'Delivered',
  },
  CANCELLED: {
    icon: Icons.cancelled,
    color: VAColors.danger,
    label: 'Cancelled',
  },
};

export const OrderStatusBadge: React.FC<OrderStatusBadgeProps> = ({ status, size = 'medium' }) => {
  const config = STATUS_CONFIG[status];

  const iconSize = size === 'small' ? 14 : size === 'medium' ? 18 : 24;
  const fontSize = size === 'small' ? 11 : size === 'medium' ? 14 : 16;

  return (
    <View style={[styles.badge, { backgroundColor: config.color }]}>
      <Icon name={config.icon} size={iconSize} color={VAColors.textWhite} />
      <Text style={[styles.label, { fontSize }]}>{config.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: VASpacing.sm,
    paddingVertical: VASpacing.xs,
    borderRadius: VABorderRadius.medium,
    gap: VASpacing.xs,
  },
  label: {
    color: VAColors.textWhite,
    fontWeight: VATypography.semibold,
  },
});
