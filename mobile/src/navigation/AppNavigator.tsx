import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

// Screens
import { LoginScreen } from '../screens/auth/LoginScreen';
import { MenuScreen } from '../screens/menu/MenuScreen';
import { CartScreen } from '../screens/cart/CartScreen';
import { OrdersScreen } from '../screens/orders/OrdersScreen';

import { VAColors } from '../constants/colors';
import { Icons } from '../constants/icons';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Main Tab Navigator
function MainTabs() {
  const { itemCount } = useCart();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: VAColors.primary,
        tabBarInactiveTintColor: VAColors.textSecondary,
        tabBarStyle: {
          backgroundColor: VAColors.surface,
          borderTopColor: VAColors.divider,
          paddingBottom: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        tabBarIcon: ({ color, size }) => {
          let iconName = Icons.menu;

          if (route.name === 'Menu') {
            iconName = Icons.menu;
          } else if (route.name === 'Cart') {
            iconName = Icons.cart;
          } else if (route.name === 'Orders') {
            iconName = Icons.orders;
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarBadge: route.name === 'Cart' && itemCount > 0 ? itemCount : undefined,
      })}
    >
      <Tab.Screen name="Menu" component={MenuScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} />
    </Tab.Navigator>
  );
}

// Main App Navigator
export function AppNavigator() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return null; // Or a loading screen
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <Stack.Screen name="Main" component={MainTabs} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
