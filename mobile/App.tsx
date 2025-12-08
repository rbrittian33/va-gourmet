/**
 * VA Gourmet Mobile App
 * Food Ordering System for Perry Point VA Medical Center
 * Serving our veterans with pride and style!
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { AuthProvider } from './src/contexts/AuthContext';
import { CartProvider } from './src/contexts/CartContext';
import { AppNavigator } from './src/navigation/AppNavigator';
import { VAColors } from './src/constants/colors';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <StatusBar barStyle="dark-content" backgroundColor={VAColors.surface} />
        <AppNavigator />
      </CartProvider>
    </AuthProvider>
  );
}
