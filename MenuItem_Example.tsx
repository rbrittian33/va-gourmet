// MenuItem.tsx - Example React Native Component for VA Gourmet Menu

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

interface MenuItemProps {
  name: string;
  description?: string;
  carbServings: number;
  options?: string[];
  onAddToCart: (item: CartItem) => void;
}

interface CartItem {
  name: string;
  carbServings: number;
  selectedOptions: string[];
  quantity: number;
}

export const MenuItem: React.FC<MenuItemProps> = ({
  name,
  description,
  carbServings,
  options = [],
  onAddToCart,
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    onAddToCart({
      name,
      carbServings: carbServings * quantity,
      selectedOptions,
      quantity,
    });
    
    // Reset and close
    setSelectedOptions([]);
    setQuantity(1);
    setModalVisible(false);
    
    Alert.alert('Added to Cart', `${name} added successfully`);
  };

  const toggleOption = (option: string) => {
    setSelectedOptions(prev => 
      prev.includes(option)
        ? prev.filter(o => o !== option)
        : [...prev, option]
    );
  };

  const getCarbColor = () => {
    if (carbServings === 0) return '#4CAF50'; // Green
    if (carbServings <= 2) return '#8BC34A'; // Light green
    if (carbServings <= 3) return '#FFC107'; // Yellow
    return '#FF5722'; // Red
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.itemCard}
        onPress={() => options.length > 0 ? setModalVisible(true) : handleAddToCart()}
      >
        <View style={styles.itemHeader}>
          <Text style={styles.itemName}>{name}</Text>
          <View style={[styles.carbBadge, { backgroundColor: getCarbColor() }]}>
            <Text style={styles.carbText}>{carbServings} carb</Text>
          </View>
        </View>
        {description && (
          <Text style={styles.itemDescription}>{description}</Text>
        )}
        {options.length > 0 && (
          <Text style={styles.customizeText}>Tap to customize</Text>
        )}
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView>
              <Text style={styles.modalTitle}>{name}</Text>
              
              {options.length > 0 && (
                <View style={styles.optionsSection}>
                  <Text style={styles.sectionTitle}>Customize Your Order</Text>
                  {options.map((option, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.optionItem}
                      onPress={() => toggleOption(option)}
                    >
                      <View style={[
                        styles.checkbox,
                        selectedOptions.includes(option) && styles.checkboxSelected
                      ]}>
                        {selectedOptions.includes(option) && (
                          <Text style={styles.checkmark}>✓</Text>
                        )}
                      </View>
                      <Text style={styles.optionText}>{option}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              <View style={styles.quantitySection}>
                <Text style={styles.sectionTitle}>Quantity</Text>
                <View style={styles.quantityControls}>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Text style={styles.quantityButtonText}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.quantityText}>{quantity}</Text>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => setQuantity(quantity + 1)}
                  >
                    <Text style={styles.quantityButtonText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.carbSummary}>
                <Text style={styles.carbSummaryText}>
                  Total Carbs: {carbServings * quantity}
                </Text>
              </View>
            </ScrollView>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.actionButton, styles.cancelButton]}
                onPress={() => {
                  setModalVisible(false);
                  setSelectedOptions([]);
                  setQuantity(1);
                }}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionButton, styles.addButton]}
                onPress={handleAddToCart}
              >
                <Text style={styles.addButtonText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
    marginHorizontal: 16,
  },
  itemCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    flex: 1,
  },
  carbBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  carbText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  itemDescription: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
  },
  customizeText: {
    fontSize: 12,
    color: '#2196F3',
    fontStyle: 'italic',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
    paddingTop: 24,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 24,
    paddingHorizontal: 24,
  },
  optionsSection: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#2196F3',
    borderRadius: 6,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#2196F3',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  optionText: {
    fontSize: 16,
    color: '#1A1A1A',
  },
  quantitySection: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButton: {
    width: 48,
    height: 48,
    backgroundColor: '#F5F5F5',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  quantityText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1A1A1A',
    marginHorizontal: 32,
  },
  carbSummary: {
    backgroundColor: '#F5F5F5',
    padding: 16,
    marginHorizontal: 24,
    borderRadius: 12,
    marginBottom: 16,
  },
  carbSummaryText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    textAlign: 'center',
  },
  modalActions: {
    flexDirection: 'row',
    padding: 24,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  actionButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#F5F5F5',
  },
  addButton: {
    backgroundColor: '#2196F3',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666666',
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

// Example usage in a parent component:
/*
import { MenuItem } from './components/MenuItem';
import menuData from './data/va_gourmet_menu_data.json';

const MenuScreen = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [totalCarbs, setTotalCarbs] = useState(0);

  const handleAddToCart = (item: CartItem) => {
    setCart(prev => [...prev, item]);
    setTotalCarbs(prev => prev + item.carbServings);
  };

  return (
    <ScrollView>
      <View style={styles.carbCounter}>
        <Text>Total Carbs: {totalCarbs}</Text>
        <Text>Recommended: 4-6 servings (60-90g) per meal</Text>
      </View>
      
      {menuData.menu.breakfast.hot_cereal.map((item, index) => (
        <MenuItem
          key={index}
          name={item.name}
          carbServings={item.carb_servings}
          options={item.toppings}
          onAddToCart={handleAddToCart}
        />
      ))}
    </ScrollView>
  );
};
*/
