export interface MenuItem {
  id: number;
  category: string;
  subcategory: string | null;
  name: string;
  description: string | null;
  carbServings: number;
  highSodium: boolean;
  available: boolean;
  price: number | null;
  imageUrl: string | null;
  options?: MenuItemOption[];
}

export interface MenuItemOption {
  id: number;
  menuItemId: number;
  optionName: string;
  optionType: string | null;
  additionalCarbs: number;
  additionalPrice: number;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  selectedOptions: string[];
  totalCarbs: number;
  notes?: string;
}

export type MenuCategory = 'Breakfast' | 'Lunch & Dinner' | 'Beverages' | 'Desserts';
