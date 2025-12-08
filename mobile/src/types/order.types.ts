export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'IN_PROGRESS' | 'READY' | 'DELIVERED' | 'CANCELLED';
export type MealType = 'BREAKFAST' | 'LUNCH' | 'DINNER';

export interface Order {
  id: number;
  orderNumber: string;
  status: OrderStatus;
  mealType: MealType | null;
  totalCarbs: number;
  specialInstructions: string | null;
  deliveryLocation: string | null;
  scheduledFor: string | null;
  createdAt: string;
  items: OrderItem[];
}

export interface OrderItem {
  id: number;
  orderId: number;
  menuItemId: number | null;
  menuItemName: string;
  quantity: number;
  carbServings: number;
  selectedOptions: string[];
  itemNotes: string | null;
}
