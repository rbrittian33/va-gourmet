# VA Gourmet Menu - Data Structure Documentation

## Overview
This documentation explains the menu data structure for the VA Gourmet ordering app at Perry Point VA Medical Center.

## Files Provided

### 1. `va_gourmet_menu_data.json`
Complete hierarchical menu structure in JSON format, ideal for:
- React Native state management
- API responses
- Complex menu navigation
- Nested category displays

### 2. `va_gourmet_menu_items.csv`
Flattened menu items in CSV format, ideal for:
- Database imports (PostgreSQL, MySQL)
- Quick prototyping
- Spreadsheet analysis
- Simple CRUD operations

## Data Structure Overview

### JSON Structure
```
{
  "restaurant_info": {...},    // Basic restaurant details
  "menu": {
    "breakfast": {...},        // Morning menu items
    "lunch_dinner": {...},     // Lunch & dinner items
    "beverages": {...},        // All beverages
    "condiments": [...]        // Available condiments
  },
  "dietary_notes": {...}       // Important nutritional info
}
```

### Key Fields

#### Item Properties
- **name**: Item display name
- **carb_servings**: Carbohydrate servings (important for diabetic patients)
- **options**: Available customization choices (array or string)
- **description**: Additional item details
- **high_sodium**: Boolean flag for high sodium items (in CSV)

#### Special Dietary Considerations
The menu includes specific sections for:
- **No Sugar Added Desserts**: Lower carb alternatives
- **Clear Liquid Diet**: For patients with specific medical needs
- **Full Liquid Diet**: Expanded liquid diet options

## Implementation Recommendations

### Database Schema Suggestion (PostgreSQL/Prisma)

```prisma
model MenuItem {
  id              String   @id @default(cuid())
  category        String   // "Breakfast", "Lunch & Dinner", etc.
  subcategory     String?  // "Hot Cereal", "Soups", etc.
  name            String
  description     String?
  carbServings    Float
  options         String[] // Array of available options
  specialNotes    String?
  highSodium      Boolean  @default(false)
  available       Boolean  @default(true)
  price           Float?   // Add when pricing is determined
  imageUrl        String?  // For future menu photos
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}

model Order {
  id          String      @id @default(cuid())
  patientId   String      // Reference to patient/user
  status      OrderStatus @default(PENDING)
  items       OrderItem[]
  totalCarbs  Float
  specialInstructions String?
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
}

model OrderItem {
  id            String   @id @default(cuid())
  orderId       String
  order         Order    @relation(fields: [orderId], references: [id])
  menuItemName  String
  quantity      Int      @default(1)
  selectedOptions String[] // Chosen customizations
  customizations String? // Free-text customizations
}

enum OrderStatus {
  PENDING
  CONFIRMED
  IN_PROGRESS
  READY
  DELIVERED
  CANCELLED
}
```

### React Native Component Structure Suggestion

```
components/
├── menu/
│   ├── MenuCategory.tsx       // Breakfast, Lunch, etc.
│   ├── MenuSubcategory.tsx    // Hot Cereal, Soups, etc.
│   ├── MenuItem.tsx           // Individual menu item
│   ├── MenuItemOptions.tsx    // Customization modal
│   └── CarbCounter.tsx        // Running carb total
├── cart/
│   ├── Cart.tsx               // Order summary
│   ├── CartItem.tsx           // Individual cart item
│   └── CarbSummary.tsx        // Total carbs display
└── order/
    ├── OrderConfirmation.tsx
    └── OrderHistory.tsx
```

### Key Features to Implement

1. **Carbohydrate Tracking**
   - Display running total of carb servings
   - Warn when exceeding recommended 4-6 servings per meal
   - Color-coded indicators (green: good, yellow: approaching limit, red: over)

2. **Dietary Filters**
   - Low sodium toggle
   - No sugar added options
   - Special diet views (Clear Liquid, Full Liquid)

3. **Customization Options**
   - Dynamic option selection (bread type, toppings, etc.)
   - Add-ons (cheese, vegetables, condiments)
   - Special instructions field

4. **Order Management**
   - Save favorite orders
   - Recent orders quick-reorder
   - Scheduled orders (for next meal)

5. **Accessibility Features**
   - Large text option (for vision-impaired veterans)
   - Voice ordering capability
   - High contrast mode

## Important Business Rules

### Carbohydrate Guidelines
- **Recommended**: 4-6 carb servings (60-90 grams) per meal
- **Target Users**: Diabetic patients require close monitoring
- **Display**: Always show running total prominently

### Contact Information
- **Inside Campus**: Extension 21022
- **Outside Campus**: (410) 842-1022
- Consider adding "Help" button that dials these numbers

### Special Considerations
1. Some items have fractional carb servings (0.5)
2. Condiments should be easily accessible but not count toward main meal limits
3. High sodium items should be clearly marked for patients with restrictions
4. Bread/wrap choices affect carb counts for sandwiches

## API Endpoints Suggestion

```
GET    /api/menu                    // Get full menu
GET    /api/menu/category/:name     // Get specific category
GET    /api/menu/search?q=          // Search menu items
POST   /api/orders                  // Create new order
GET    /api/orders/:id              // Get order details
PATCH  /api/orders/:id              // Update order status
GET    /api/orders/patient/:id      // Get patient's orders
```

## Future Enhancements

1. **Nutritional Information**
   - Expand beyond just carbs
   - Add calories, protein, fat, sodium content
   - Allergen information

2. **Meal Planning**
   - Weekly meal planner
   - Nutritional balance suggestions
   - Integration with patient care plans

3. **Kitchen Integration**
   - Real-time order status updates
   - Estimated preparation times
   - Kitchen display system (KDS)

4. **Analytics**
   - Popular items tracking
   - Dietary compliance reporting
   - Inventory management integration

## Testing Checklist

- [ ] All menu items load correctly
- [ ] Carb calculations are accurate
- [ ] Options/customizations work properly
- [ ] High sodium items are flagged
- [ ] Special diets filter correctly
- [ ] Orders save with all customizations
- [ ] Contact information dials correctly
- [ ] Accessibility features function
- [ ] Works offline (consider caching menu)
- [ ] Handles edge cases (no internet, etc.)

## Notes for Recovery Connect Integration

Since you're building this for the VA treatment facility and you have experience with Recovery Connect:

1. **Privacy Considerations**
   - HIPAA compliance for patient data
   - Secure order history
   - Anonymous ordering options if needed

2. **Recovery-Friendly Features**
   - Mindful eating reminders
   - Nutrition education integration
   - Support for structured meal times

3. **Staff Features**
   - Dietary restriction enforcement
   - Meal compliance tracking
   - Nutrition counselor dashboard

## Getting Started

1. Import the CSV into your database:
   ```sql
   COPY menu_items FROM 'va_gourmet_menu_items.csv' DELIMITER ',' CSV HEADER;
   ```

2. Or load the JSON in your React Native app:
   ```typescript
   import menuData from './va_gourmet_menu_data.json';
   ```

3. Set up your NestJS backend with Prisma (you're already familiar with this stack!)

4. Build out the React Native UI components

---

**Contact Info from Menu:**
- Inside Campus: ext. 21022
- Outside Campus: 410-842-1022

**Last Updated:** December 8, 2025
