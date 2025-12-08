import React from 'react';
import { View, Text, SafeAreaView, StyleSheet } from 'react-native';
import { EmptyState } from '../../components/shared/EmptyState';
import { VAColors } from '../../constants/colors';
import { VASpacing } from '../../constants/spacing';
import { VATypography } from '../../constants/typography';

interface OrdersScreenProps {
  navigation: any;
}

export const OrdersScreen: React.FC<OrdersScreenProps> = ({ navigation }) => {
  // In production, fetch orders from API

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders</Text>
      </View>

      <EmptyState
        icon="clipboard-list-outline"
        title="No orders yet"
        message="Your order history will appear here once you place your first order"
        actionLabel="Browse Menu"
        onAction={() => navigation.navigate('Menu')}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: VAColors.background,
  },
  header: {
    padding: VASpacing.md,
    backgroundColor: VAColors.surface,
    borderBottomWidth: 1,
    borderBottomColor: VAColors.divider,
  },
  headerTitle: {
    fontSize: VATypography.h3,
    fontWeight: VATypography.bold,
    color: VAColors.textPrimary,
  },
});
