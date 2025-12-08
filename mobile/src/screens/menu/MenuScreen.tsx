import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { MenuItemCard } from '../../components/shared/MenuItemCard';
import { CarbCounter } from '../../components/shared/CarbCounter';
import { EmptyState } from '../../components/shared/EmptyState';
import { useCart } from '../../contexts/CartContext';
import { MenuItem, MenuCategory } from '../../types/menu.types';
import { VAColors } from '../../constants/colors';
import { VASpacing, VABorderRadius } from '../../constants/spacing';
import { VATypography } from '../../constants/typography';
import { Icons } from '../../constants/icons';

// Mock menu data (in production, this would come from API)
const MOCK_MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    category: 'Breakfast',
    subcategory: 'Hot Cereal',
    name: 'Oatmeal',
    description: 'Warm oatmeal with optional toppings',
    carbServings: 1,
    highSodium: false,
    available: true,
    price: null,
    imageUrl: null,
    options: [
      { id: 1, menuItemId: 1, optionName: 'Brown Sugar', optionType: 'topping', additionalCarbs: 1, additionalPrice: 0 },
      { id: 2, menuItemId: 1, optionName: 'Raisins', optionType: 'topping', additionalCarbs: 1, additionalPrice: 0 },
    ],
  },
  {
    id: 2,
    category: 'Breakfast',
    subcategory: 'Hot Entrees',
    name: 'Two Eggs',
    description: 'Choose your preferred style',
    carbServings: 0,
    highSodium: false,
    available: true,
    price: null,
    imageUrl: null,
    options: [
      { id: 3, menuItemId: 2, optionName: 'Scrambled', optionType: 'style', additionalCarbs: 0, additionalPrice: 0 },
      { id: 4, menuItemId: 2, optionName: 'Fried', optionType: 'style', additionalCarbs: 0, additionalPrice: 0 },
    ],
  },
  {
    id: 3,
    category: 'Lunch & Dinner',
    subcategory: 'Grill',
    name: 'Cheeseburger',
    description: 'Juicy beef patty with cheese on a bun',
    carbServings: 2,
    highSodium: true,
    available: true,
    price: null,
    imageUrl: null,
  },
  {
    id: 4,
    category: 'Lunch & Dinner',
    subcategory: 'Salads',
    name: 'Garden Greens',
    description: 'Fresh mixed greens with your choice of protein',
    carbServings: 0,
    highSodium: false,
    available: true,
    price: null,
    imageUrl: null,
    options: [
      { id: 5, menuItemId: 4, optionName: 'Grilled Chicken', optionType: 'protein', additionalCarbs: 0, additionalPrice: 0 },
      { id: 6, menuItemId: 4, optionName: 'Tuna Salad', optionType: 'protein', additionalCarbs: 0, additionalPrice: 0 },
    ],
  },
  {
    id: 5,
    category: 'Beverages',
    subcategory: 'Milk',
    name: '1% Milk',
    description: null,
    carbServings: 1,
    highSodium: false,
    available: true,
    price: null,
    imageUrl: null,
  },
];

const CATEGORIES: MenuCategory[] = ['Breakfast', 'Lunch & Dinner', 'Beverages', 'Desserts'];

interface MenuScreenProps {
  navigation: any;
}

export const MenuScreen: React.FC<MenuScreenProps> = ({ navigation }) => {
  const { totalCarbs } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('Breakfast');
  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(null);

  const filteredItems = MOCK_MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const handleItemPress = (item: MenuItem) => {
    setSelectedMenuItem(item);
    // In full implementation, navigate to ItemDetailModal
    // navigation.navigate('ItemDetail', { item });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={VAColors.surface} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>VA Gourmet</Text>
          <Text style={styles.headerSubtitle}>Perry Point VA Medical Center</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
          <Icon name={Icons.cart} size={28} color={VAColors.primary} />
        </TouchableOpacity>
      </View>

      {/* Carb Counter */}
      <CarbCounter totalCarbs={totalCarbs} showDetails />

      {/* Category Tabs */}
      <View style={styles.categoriesContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={CATEGORIES}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.categoriesList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.categoryTab,
                selectedCategory === item && styles.categoryTabActive,
              ]}
              onPress={() => setSelectedCategory(item)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.categoryTabText,
                  selectedCategory === item && styles.categoryTabTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Menu Items List */}
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <MenuItemCard item={item} onPress={() => handleItemPress(item)} />
        )}
        contentContainerStyle={styles.menuList}
        ListEmptyComponent={
          <EmptyState
            icon="food-off"
            title="No items available"
            message={`No ${selectedCategory} items are available at this time.`}
          />
        }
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: VASpacing.md,
    backgroundColor: VAColors.surface,
    borderBottomWidth: 1,
    borderBottomColor: VAColors.divider,
  },
  headerTitle: {
    fontSize: VATypography.h3,
    fontWeight: VATypography.bold,
    color: VAColors.primary,
  },
  headerSubtitle: {
    fontSize: VATypography.caption,
    color: VAColors.textSecondary,
    marginTop: 2,
  },
  categoriesContainer: {
    backgroundColor: VAColors.surface,
    borderBottomWidth: 1,
    borderBottomColor: VAColors.divider,
  },
  categoriesList: {
    paddingHorizontal: VASpacing.md,
    paddingVertical: VASpacing.sm,
    gap: VASpacing.sm,
  },
  categoryTab: {
    paddingHorizontal: VASpacing.md,
    paddingVertical: VASpacing.sm,
    borderRadius: VABorderRadius.round,
    backgroundColor: VAColors.background,
    marginRight: VASpacing.sm,
  },
  categoryTabActive: {
    backgroundColor: VAColors.primary,
  },
  categoryTabText: {
    fontSize: VATypography.body,
    fontWeight: VATypography.semibold,
    color: VAColors.textSecondary,
  },
  categoryTabTextActive: {
    color: VAColors.textWhite,
  },
  menuList: {
    paddingVertical: VASpacing.md,
  },
});
