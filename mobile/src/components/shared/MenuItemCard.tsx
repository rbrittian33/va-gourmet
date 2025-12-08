import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { MenuItem } from '../../types/menu.types';
import { CarbBadge } from './CarbBadge';
import { VAColors } from '../../constants/colors';
import { VASpacing, VABorderRadius } from '../../constants/spacing';
import { VATypography } from '../../constants/typography';

interface MenuItemCardProps {
  item: MenuItem;
  onPress: () => void;
  showAddButton?: boolean;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({
  item,
  onPress,
  showAddButton = true,
}) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.iconContainer}>
        <Icon name="silverware-fork-knife" size={32} color={VAColors.primary} />
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={2}>
            {item.name}
          </Text>
          <CarbBadge carbServings={item.carbServings} size="small" />
        </View>

        {item.description && (
          <Text style={styles.description} numberOfLines={2}>
            {item.description}
          </Text>
        )}

        <View style={styles.footer}>
          {item.highSodium && (
            <View style={styles.sodiumWarning}>
              <Icon name="alert" size={14} color={VAColors.highSodium} />
              <Text style={styles.sodiumText}>High Sodium</Text>
            </View>
          )}

          {item.options && item.options.length > 0 && (
            <Text style={styles.customizable}>Customizable</Text>
          )}
        </View>
      </View>

      {showAddButton && (
        <Icon name="plus-circle" size={28} color={VAColors.success} />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: VAColors.surface,
    borderRadius: VABorderRadius.large,
    padding: VASpacing.md,
    marginHorizontal: VASpacing.md,
    marginVertical: VASpacing.sm,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: VABorderRadius.medium,
    backgroundColor: VAColors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: VASpacing.md,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: VASpacing.xs,
  },
  name: {
    fontSize: VATypography.body,
    fontWeight: VATypography.semibold,
    color: VAColors.textPrimary,
    flex: 1,
    marginRight: VASpacing.sm,
  },
  description: {
    fontSize: VATypography.caption,
    color: VAColors.textSecondary,
    marginBottom: VASpacing.xs,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: VASpacing.sm,
  },
  sodiumWarning: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sodiumText: {
    fontSize: 11,
    color: VAColors.highSodium,
    fontWeight: VATypography.semibold,
  },
  customizable: {
    fontSize: 11,
    color: VAColors.info,
    fontStyle: 'italic',
  },
});
