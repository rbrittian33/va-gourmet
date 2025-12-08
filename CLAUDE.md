# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

VA Gourmet Ordering App - A mobile ordering system for the VA Gourmet dining service at Perry Point VA Medical Center. This repository contains structured menu data, database schema, and implementation guidance for building a HIPAA-compliant food ordering app for veterans in treatment facilities.

## Repository Structure

This is a **data and specification repository**, not an active codebase. It contains:

- `va_gourmet_menu_data.json` - Complete hierarchical menu structure
- `va_gourmet_menu_items.csv` - Flattened menu data for database import
- `database_schema.sql` - PostgreSQL schema with tables, indexes, triggers, and views
- `MenuItem_Example.tsx` - Sample React Native component demonstrating UI patterns
- `MENU_DOCUMENTATION.md` - Comprehensive implementation guide
- `README.md` - Project overview and quick start guide

## Menu Data Structure

### Hierarchical Organization
```
menu/
├── breakfast/
│   ├── cereal/ (hot_cereal, cold_cereal)
│   ├── hot_entrees/
│   ├── scrambled_egg_station/
│   ├── sides/
│   ├── bakery/
│   └── fruits_and_yogurt/
├── lunch_dinner/
│   ├── soups/
│   ├── entree_salad_plates/
│   ├── deli_favorites/
│   ├── from_our_grill/
│   ├── pizza/
│   ├── side_dishes/
│   └── desserts/ (regular, no_sugar_added)
├── beverages/
│   ├── milk/
│   ├── juice/
│   ├── hot_beverages/
│   └── cold_beverages/
├── condiments/
└── special_diets/
    ├── clear_liquid/
    └── full_liquid/
```

### Critical Data Fields
- **carb_servings**: Carbohydrate count per serving (critical for diabetic patients)
- **options**: Available customizations (arrays or strings)
- **high_sodium**: Boolean flag for sodium-restricted diets
- **description**: Additional item details

## Database Architecture

### Core Tables
- `menu_items` - Menu catalog with carb tracking
- `menu_item_options` - Customization options (bread types, toppings, etc.)
- `patients` - Patient profiles with dietary restrictions
- `orders` - Order management with status tracking
- `order_items` - Individual items per order with selections
- `staff` - Kitchen and dietary staff
- `order_history` - Audit trail for order status changes

### Important Views
- `menu_items_with_options` - Menu items with JSON-aggregated options
- `order_summary` - Orders with patient info and item counts

### Key Indexes
Performance-critical indexes on:
- `menu_items(category, available)`
- `orders(patient_id, status, scheduled_for)`
- `order_items(order_id)`

## Database Setup Commands

```bash
# Create database
createdb va_gourmet

# Import schema
psql va_gourmet < database_schema.sql

# Import menu items from CSV
psql va_gourmet -c "\COPY menu_items(category, subcategory, name, description, carb_servings, high_sodium) FROM 'va_gourmet_menu_items.csv' DELIMITER ',' CSV HEADER;"
```

## Critical Business Rules

### Carbohydrate Tracking (PRIMARY CONCERN)
- **Recommended range**: 4-6 carb servings (60-90 grams) per meal
- **Target users**: Diabetic patients requiring close monitoring
- **Color-coded system**:
  - Green: < 4 servings (under recommended)
  - Yellow: 4-6 servings (within range)
  - Red: > 6 servings (exceeding recommended)
- Must display running carb total prominently in UI

### Dietary Considerations
- High sodium items must be flagged for patients with restrictions
- Special diets (Clear Liquid, Full Liquid) require filtered menu views
- No Sugar Added desserts have reduced carb counts
- Condiments with carbs (jelly, syrup, BBQ sauce) must be tracked

### Contact Information
- **Inside Campus**: Extension 21022
- **Outside Campus**: (410) 842-1022

## Implementation Technology Stack

Based on Recovery Connect experience (NestJS/Prisma/React Native):

### Backend
- NestJS framework
- Prisma ORM with PostgreSQL
- JWT authentication (HIPAA-compliant)
- WebSockets for real-time order updates

### Frontend
- React Native (TypeScript)
- React Navigation
- AsyncStorage for offline caching
- See `MenuItem_Example.tsx` for component patterns

### Security Requirements
- HIPAA compliance for patient data
- Encrypted data at rest and in transit
- Authentication/authorization
- Access logging for patient information
- Proper data retention policies

## Common Development Patterns

### Loading Menu Data
```typescript
// In React Native app
import menuData from './va_gourmet_menu_data.json';

// Accessing breakfast items
const hotCereals = menuData.menu.breakfast.cereal.hot_cereal;
```

### Carb Calculation Logic
```typescript
// Color-coded carb display
const getCarbColor = (totalCarbs: number) => {
  if (totalCarbs < 4) return 'green';
  if (totalCarbs <= 6) return 'yellow';
  return 'red';
};

// Warning messages
if (totalCarbs < 4) return "Consider adding more to meet nutritional needs";
if (totalCarbs <= 6) return "Perfect! Within recommended range";
return "Warning: Exceeding recommended carb servings";
```

### Order Status Flow
```
PENDING → CONFIRMED → IN_PROGRESS → READY → DELIVERED
                    ↘ CANCELLED
```

## Accessibility Requirements

For veteran population:
- Minimum 44x44pt touch targets
- High contrast mode support
- Large text options (minimum 16pt body text)
- Simple navigation (avoid deep nesting)
- Voice ordering capability consideration

## Offline Functionality

Veterans may have poor cell service:
- Cache menu data locally with AsyncStorage
- Queue orders when offline
- Sync when connection restored
- Display clear online/offline status indicator

## Key Features to Implement

### Phase 1: Core Functionality
- Menu display by category with nested navigation
- Item customization (options, quantity)
- Shopping cart with real-time carb tracking
- Order submission
- Carbohydrate warning system

### Phase 2: Enhanced Features
- Patient authentication
- Order history and status tracking
- Favorite orders / quick reorder
- Scheduled ordering (for next meal)
- Dietary restriction filtering

### Phase 3: Advanced Features
- High sodium warnings and filters
- Full nutritional information display
- Kitchen dashboard for staff
- Real-time order status updates via WebSockets
- Staff order management interface

## Testing Strategy

### Critical Test Cases
- Carb calculations are accurate (including toppings/options)
- Options/customizations persist through order flow
- High sodium items properly flagged
- Special diet filters work correctly (Clear Liquid, Full Liquid)
- Orders save with all customizations
- Offline caching and sync functionality
- HIPAA compliance for patient data

## Notes for Implementation

### React Native Component Structure
```
components/
├── menu/
│   ├── MenuCategory.tsx
│   ├── MenuItem.tsx (see MenuItem_Example.tsx)
│   ├── MenuItemOptions.tsx
│   └── CarbCounter.tsx
├── cart/
│   ├── Cart.tsx
│   ├── CartItem.tsx
│   └── CarbSummary.tsx
└── order/
    ├── OrderConfirmation.tsx
    └── OrderHistory.tsx
```

### API Endpoints (Recommended)
```
GET    /api/menu                    # Full menu
GET    /api/menu/category/:name     # Category-specific
POST   /api/orders                  # Create order
GET    /api/orders/:id              # Order details
PATCH  /api/orders/:id              # Update status
GET    /api/orders/patient/:id      # Patient order history
```

### Prisma Schema Integration
The database_schema.sql can be converted to Prisma schema. Key models:
- MenuItem (with options relation)
- Order (with orderItems, patient relations)
- OrderItem (with menuItem relation)
- Patient (with dietary restrictions)

## Important Architectural Decisions

### Why Hierarchical JSON Structure
The nested menu structure in `va_gourmet_menu_data.json` mirrors actual menu organization, making it ideal for:
- React Native navigation (breakfast → cereal → hot/cold)
- Category-based filtering
- Intuitive UI grouping

### Why Separate CSV File
The flattened CSV structure is optimized for:
- Bulk database imports
- Quick prototyping
- Non-technical stakeholder review

### Why Denormalized Order Items
`order_items.menu_item_name` is denormalized for historical accuracy - if menu items change, historical orders retain original names.

## Recovery Connect Integration Opportunities

This project complements Recovery Connect with:
- Nutrition tracking as part of recovery journey
- Structured meal times supporting recovery routine
- Mindful eating features
- Data sharing with counselors (with patient consent)
- Cross-platform synergy for dual-using facilities

## Project Context

**Organization**: Nexus Integrations LLC / Recovery Connect
**Developer**: Russ (GM2, USN Veteran)
**Target Market**: VA Medical Centers (1,255+ facilities nationwide)
**Pilot Location**: Perry Point VA Medical Center

This is designed to scale beyond Perry Point to all VA facilities with treatment programs.
