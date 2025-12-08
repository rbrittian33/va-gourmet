import React, { createContext, useState, useContext, ReactNode } from 'react';
import { CartItem, MenuItem } from '../types/menu.types';
import { calculateTotalCarbs } from '../utils/carbCalculator';

interface CartContextData {
  cartItems: CartItem[];
  totalCarbs: number;
  addToCart: (menuItem: MenuItem, quantity: number, selectedOptions: string[], notes?: string) => void;
  removeFromCart: (index: number) => void;
  updateQuantity: (index: number, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
}

const CartContext = createContext<CartContextData>({} as CartContextData);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const totalCarbs = calculateTotalCarbs(cartItems);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (
    menuItem: MenuItem,
    quantity: number,
    selectedOptions: string[],
    notes?: string
  ) => {
    // Calculate total carbs including options
    let totalItemCarbs = menuItem.carbServings;

    selectedOptions.forEach((optionName) => {
      const option = menuItem.options?.find((opt) => opt.optionName === optionName);
      if (option) {
        totalItemCarbs += option.additionalCarbs;
      }
    });

    const newItem: CartItem = {
      menuItem,
      quantity,
      selectedOptions,
      totalCarbs: totalItemCarbs,
      notes,
    };

    setCartItems((prev) => [...prev, newItem]);
  };

  const removeFromCart = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const updateQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(index);
      return;
    }

    setCartItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalCarbs,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
