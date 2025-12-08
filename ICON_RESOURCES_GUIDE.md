# VA Gourmet Menu - Icon Resources & Mapping Guide

## 🎨 Best Free Icon Resources for Your App

### 1. **React Native Vector Icons** (RECOMMENDED)
**Best choice for React Native apps**
- **Install**: `npm install react-native-vector-icons`
- **Documentation**: https://github.com/oblador/react-native-vector-icons
- **Icon Explorer**: https://oblador.github.io/react-native-vector-icons/
- **Icon Sets Included**:
  - **MaterialCommunityIcons** (3,695+ icons) - BEST for food
  - **FontAwesome** (Free: 1,500 icons, Pro: 5,000+)
  - **Ionicons** (1,300+ icons)
  - **MaterialIcons** (932 icons)

**Why this is best**: 
- Native support for React Native
- Easy to use and style
- Huge variety of food-related icons
- Works offline
- Zero cost

### 2. **Icons8** (Great for custom needs)
- **Website**: https://icons8.com/icons/set/food
- **Free tier**: Unlimited use with attribution
- **Pro**: $19.90/month - no attribution needed
- **Formats**: PNG, SVG, PDF
- **Styles**: Material, iOS, Fluent, Color, 3D

### 3. **Flaticon** (Massive library)
- **Website**: https://www.flaticon.com/free-icons/restaurant-menu
- **Free tier**: 10 downloads/day with attribution
- **Premium**: $8.25/month - unlimited, no attribution
- **Icons Available**: 12,314 restaurant/menu icons
- **Formats**: SVG, PNG, EPS, PSD

### 4. **Vecteezy** (High quality vectors)
- **Website**: https://www.vecteezy.com/free-vector/food-menu-icon
- **Free**: Attribution required
- **Pro**: $14/month
- **Focus**: High-quality vector illustrations

### 5. **IconScout** (All-in-one)
- **Website**: https://iconscout.com/icons/food-menu
- **Free**: 738,161 food menu icons
- **Formats**: SVG, PNG, Figma, Adobe XD, Sketch
- **License**: Free with attribution

## 📱 Recommended Setup for Your App

### Installation & Setup

```bash
# Install React Native Vector Icons
npm install react-native-vector-icons

# For newer versions, install per-icon-set:
npm install @react-native-vector-icons/fontawesome6
npm install @react-native-vector-icons/material-community-icons
```

### Usage Example

```typescript
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

// In your component:
<MaterialCommunityIcons name="coffee" size={24} color="#000" />
<FontAwesome name="cutlery" size={24} color="#000" />
```

## 🍳 Icon Mapping for VA Gourmet Menu Items

### BREAKFAST ITEMS

#### Hot Cereal
```typescript
{
  "Oatmeal": {
    icon: "bowl-mix",
    library: "MaterialCommunityIcons",
    fallback: "bowl"
  },
  "Grits": {
    icon: "bowl",
    library: "MaterialCommunityIcons",
    fallback: "food"
  },
  "Cream of Wheat": {
    icon: "bowl-mix-outline",
    library: "MaterialCommunityIcons",
    fallback: "bowl"
  }
}
```

#### Cold Cereal
```typescript
{
  "Cheerios": {
    icon: "grain",
    library: "MaterialCommunityIcons",
    fallback: "bowl"
  },
  "Corn Flakes": {
    icon: "barley",
    library: "MaterialCommunityIcons",
    fallback: "grain"
  },
  "Raisin Bran": {
    icon: "fruit-grapes",
    library: "MaterialCommunityIcons",
    fallback: "grain"
  }
}
```

#### Eggs & Breakfast Entrees
```typescript
{
  "Two Eggs": {
    icon: "egg",
    library: "MaterialCommunityIcons",
    fallback: "circle"
  },
  "Scrambled Eggs": {
    icon: "egg-fried",
    library: "MaterialCommunityIcons",
    fallback: "egg"
  },
  "Fried Egg": {
    icon: "egg-fried",
    library: "MaterialCommunityIcons",
    fallback: "egg"
  },
  "Pancakes": {
    icon: "cake-layered",
    library: "MaterialCommunityIcons",
    fallback: "food"
  },
  "French Toast": {
    icon: "baguette",
    library: "MaterialCommunityIcons",
    fallback: "food"
  },
  "Breakfast Sandwich": {
    icon: "hamburger",
    library: "MaterialCommunityIcons",
    fallback: "food"
  }
}
```

#### Sides
```typescript
{
  "Bacon": {
    icon: "food-steak",
    library: "MaterialCommunityIcons",
    fallback: "food"
  },
  "Sausage": {
    icon: "food-hot-dog",
    library: "MaterialCommunityIcons",
    fallback: "food"
  },
  "Breakfast Potatoes": {
    icon: "potato",
    library: "MaterialCommunityIcons",
    fallback: "food"
  }
}
```

#### Bakery
```typescript
{
  "Toast": {
    icon: "toaster",
    library: "MaterialCommunityIcons",
    fallback: "food"
  },
  "Bagel": {
    icon: "food-croissant",
    library: "MaterialCommunityIcons",
    fallback: "circle-outline"
  },
  "English Muffin": {
    icon: "baguette",
    library: "MaterialCommunityIcons",
    fallback: "food"
  }
}
```

#### Fruits
```typescript
{
  "Banana": {
    icon: "food-apple",
    library: "MaterialCommunityIcons",
    fallback: "fruit-cherries"
  },
  "Apple Slices": {
    icon: "food-apple",
    library: "MaterialCommunityIcons",
    fallback: "apple"
  },
  "Grapes": {
    icon: "fruit-grapes",
    library: "MaterialCommunityIcons",
    fallback: "circle-multiple"
  },
  "Orange": {
    icon: "fruit-citrus",
    library: "MaterialCommunityIcons",
    fallback: "circle"
  },
  "Fresh Fruit Cup": {
    icon: "food-apple",
    library: "MaterialCommunityIcons",
    fallback: "bowl"
  }
}
```

#### Yogurt
```typescript
{
  "Yogurt (all flavors)": {
    icon: "cup",
    library: "MaterialCommunityIcons",
    fallback: "glass-cocktail"
  }
}
```

### LUNCH & DINNER ITEMS

#### Soups
```typescript
{
  "Soup (all varieties)": {
    icon: "bowl-mix",
    library: "MaterialCommunityIcons",
    fallback: "bowl"
  }
}
```

#### Salads
```typescript
{
  "Chef Salad": {
    icon: "food-variant",
    library: "MaterialCommunityIcons",
    fallback: "leaf"
  },
  "Caesar Salad": {
    icon: "leaf",
    library: "MaterialCommunityIcons",
    fallback: "food"
  },
  "Garden Greens": {
    icon: "leaf",
    library: "MaterialCommunityIcons",
    fallback: "spa"
  }
}
```

#### Sandwiches & Deli
```typescript
{
  "Sandwich (generic)": {
    icon: "hamburger",
    library: "MaterialCommunityIcons",
    fallback: "food"
  },
  "Ham": {
    icon: "food-steak",
    library: "MaterialCommunityIcons",
    fallback: "food"
  },
  "Turkey": {
    icon: "food-turkey",
    library: "MaterialCommunityIcons",
    fallback: "food-steak"
  },
  "Roast Beef": {
    icon: "food-steak",
    library: "MaterialCommunityIcons",
    fallback: "food"
  }
}
```

#### Grill Items
```typescript
{
  "Hamburger": {
    icon: "hamburger",
    library: "MaterialCommunityIcons",
    fallback: "food"
  },
  "Cheeseburger": {
    icon: "hamburger",
    library: "MaterialCommunityIcons",
    fallback: "food"
  },
  "Hot Dog": {
    icon: "food-hot-dog",
    library: "MaterialCommunityIcons",
    fallback: "food"
  },
  "Grilled Cheese": {
    icon: "cheese",
    library: "MaterialCommunityIcons",
    fallback: "hamburger"
  },
  "Chicken Tenders": {
    icon: "food-drumstick",
    library: "MaterialCommunityIcons",
    fallback: "food"
  },
  "Grilled Chicken": {
    icon: "food-drumstick",
    library: "MaterialCommunityIcons",
    fallback: "food-turkey"
  },
  "Quesadilla": {
    icon: "tortilla",
    library: "MaterialCommunityIcons",
    fallback: "circle"
  }
}
```

#### Pizza
```typescript
{
  "Pizza": {
    icon: "pizza",
    library: "MaterialCommunityIcons",
    fallback: "circle-slice-8"
  }
}
```

#### Sides
```typescript
{
  "French Fries": {
    icon: "french-fries",
    library: "MaterialCommunityIcons",
    fallback: "potato"
  },
  "Mashed Potatoes": {
    icon: "food-variant",
    library: "MaterialCommunityIcons",
    fallback: "bowl"
  },
  "Macaroni and Cheese": {
    icon: "pasta",
    library: "MaterialCommunityIcons",
    fallback: "bowl"
  },
  "Baby Carrots": {
    icon: "carrot",
    library: "MaterialCommunityIcons",
    fallback: "food"
  },
  "Side Salad": {
    icon: "leaf",
    library: "MaterialCommunityIcons",
    fallback: "bowl"
  }
}
```

#### Desserts
```typescript
{
  "Cookie": {
    icon: "cookie",
    library: "MaterialCommunityIcons",
    fallback: "circle"
  },
  "Ice Cream": {
    icon: "ice-cream",
    library: "MaterialCommunityIcons",
    fallback: "cone"
  },
  "Pudding": {
    icon: "cup",
    library: "MaterialCommunityIcons",
    fallback: "bowl"
  },
  "Gelatin": {
    icon: "cup-outline",
    library: "MaterialCommunityIcons",
    fallback: "bowl"
  }
}
```

### BEVERAGES

```typescript
{
  "Coffee": {
    icon: "coffee",
    library: "MaterialCommunityIcons",
    fallback: "cup"
  },
  "Hot Tea": {
    icon: "tea",
    library: "MaterialCommunityIcons",
    fallback: "cup"
  },
  "Iced Tea": {
    icon: "cup",
    library: "MaterialCommunityIcons",
    fallback: "glass-cocktail"
  },
  "Milk": {
    icon: "cup-water",
    library: "MaterialCommunityIcons",
    fallback: "glass-mug"
  },
  "Orange Juice": {
    icon: "fruit-citrus",
    library: "MaterialCommunityIcons",
    fallback: "glass-cocktail"
  },
  "Apple Juice": {
    icon: "food-apple",
    library: "MaterialCommunityIcons",
    fallback: "glass-cocktail"
  },
  "Water": {
    icon: "water",
    library: "MaterialCommunityIcons",
    fallback: "glass-cocktail"
  },
  "Lemonade": {
    icon: "fruit-citrus",
    library: "MaterialCommunityIcons",
    fallback: "glass-cocktail"
  }
}
```

### CATEGORY/SECTION ICONS

```typescript
{
  "Breakfast": {
    icon: "weather-sunset-up",
    library: "MaterialCommunityIcons",
    fallback: "white-balance-sunny"
  },
  "Lunch": {
    icon: "white-balance-sunny",
    library: "MaterialCommunityIcons",
    fallback: "weather-sunny"
  },
  "Dinner": {
    icon: "weather-night",
    library: "MaterialCommunityIcons",
    fallback: "moon-waning-crescent"
  },
  "Beverages": {
    icon: "cup",
    library: "MaterialCommunityIcons",
    fallback: "glass-cocktail"
  },
  "Desserts": {
    icon: "cupcake",
    library: "MaterialCommunityIcons",
    fallback: "cookie"
  },
  "Hot Entrees": {
    icon: "fire",
    library: "MaterialCommunityIcons",
    fallback: "flame"
  },
  "Cold Items": {
    icon: "snowflake",
    library: "MaterialCommunityIcons",
    fallback: "fridge"
  }
}
```

### APP NAVIGATION ICONS

```typescript
{
  "Home/Menu": {
    icon: "home",
    library: "MaterialCommunityIcons",
    fallback: "home-outline"
  },
  "Cart/Order": {
    icon: "cart",
    library: "MaterialCommunityIcons",
    fallback: "shopping"
  },
  "History": {
    icon: "history",
    library: "MaterialCommunityIcons",
    fallback: "clock-outline"
  },
  "Profile": {
    icon: "account",
    library: "MaterialCommunityIcons",
    fallback: "account-circle"
  },
  "Settings": {
    icon: "cog",
    library: "MaterialCommunityIcons",
    fallback: "settings"
  },
  "Help": {
    icon: "help-circle",
    library: "MaterialCommunityIcons",
    fallback: "information"
  },
  "Search": {
    icon: "magnify",
    library: "MaterialCommunityIcons",
    fallback: "search"
  }
}
```

### SPECIAL INDICATORS

```typescript
{
  "High Sodium": {
    icon: "alert",
    library: "MaterialCommunityIcons",
    color: "#FF5722",
    fallback: "alert-circle"
  },
  "Vegetarian": {
    icon: "leaf",
    library: "MaterialCommunityIcons",
    color: "#4CAF50",
    fallback: "spa"
  },
  "Carbs": {
    icon: "gauge",
    library: "MaterialCommunityIcons",
    fallback: "speedometer"
  },
  "Calories": {
    icon: "fire",
    library: "MaterialCommunityIcons",
    color: "#FF9800",
    fallback: "flame"
  },
  "Favorite": {
    icon: "heart",
    library: "MaterialCommunityIcons",
    color: "#E91E63",
    fallback: "heart-outline"
  },
  "Add to Cart": {
    icon: "plus-circle",
    library: "MaterialCommunityIcons",
    color: "#2196F3",
    fallback: "plus"
  }
}
```

## 🔧 Implementation Helper Component

```typescript
// IconMapper.tsx
import React from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

interface IconMapperProps {
  itemName: string;
  size?: number;
  color?: string;
}

// Icon mapping object
const iconMap: Record<string, string> = {
  // Breakfast
  'Oatmeal': 'bowl-mix',
  'Grits': 'bowl',
  'Cream of Wheat': 'bowl-mix-outline',
  'Cheerios': 'grain',
  'Corn Flakes': 'barley',
  'Two Eggs': 'egg',
  'Pancakes': 'cake-layered',
  'French Toast': 'baguette',
  'Bacon': 'food-steak',
  'Sausage': 'food-hot-dog',
  'Toast': 'toaster',
  'Bagel': 'food-croissant',
  
  // Lunch & Dinner
  'Hamburger': 'hamburger',
  'Pizza': 'pizza',
  'Salad': 'leaf',
  'Soup': 'bowl-mix',
  'Sandwich': 'hamburger',
  'French Fries': 'french-fries',
  'Chicken': 'food-drumstick',
  
  // Beverages
  'Coffee': 'coffee',
  'Tea': 'tea',
  'Milk': 'cup-water',
  'Juice': 'fruit-citrus',
  
  // Desserts
  'Cookie': 'cookie',
  'Ice Cream': 'ice-cream',
  'Pudding': 'cup',
  
  // Default fallback
  'default': 'silverware-fork-knife'
};

export const IconMapper: React.FC<IconMapperProps> = ({ 
  itemName, 
  size = 24, 
  color = '#000' 
}) => {
  // Find best match for icon
  const getIconName = (): string => {
    // Exact match
    if (iconMap[itemName]) {
      return iconMap[itemName];
    }
    
    // Partial match
    const lowerName = itemName.toLowerCase();
    for (const [key, value] of Object.entries(iconMap)) {
      if (lowerName.includes(key.toLowerCase())) {
        return value;
      }
    }
    
    // Default fallback
    return iconMap['default'];
  };

  return (
    <MaterialCommunityIcons 
      name={getIconName()} 
      size={size} 
      color={color} 
    />
  );
};

// Usage:
// <IconMapper itemName="Oatmeal" size={32} color="#333" />
```

## 📦 Alternative: Custom Icon Pack

If you want completely custom icons that match perfectly:

### Option 1: Commission Custom Icons
- **Fiverr**: $20-100 for icon set
- **99designs**: Custom icon contests
- **Dribbble**: Hire designers

### Option 2: Create Your Own
- **Figma**: Free design tool
- **IcoMoon**: Convert SVGs to icon fonts
- **Fontello**: Create custom icon fonts

## 🎨 Color Scheme Suggestions

### VA/Military Theme
```typescript
const colors = {
  primary: '#003F87',      // Navy Blue (VA brand)
  secondary: '#BA0C2F',    // Red (VA brand)
  success: '#4CAF50',      // Green (good carbs)
  warning: '#FFC107',      // Yellow (moderate carbs)
  danger: '#FF5722',       // Red (high carbs/sodium)
  neutral: '#757575',      // Gray
  background: '#F5F5F5',   // Light gray
  text: '#1A1A1A',         // Near black
};
```

## 📱 Accessibility Notes

1. **Icon + Text**: Always pair icons with text labels for clarity
2. **Size**: Minimum 24x24pt for touch targets
3. **Contrast**: Ensure 4.5:1 contrast ratio for important icons
4. **Alternative Text**: Provide `accessibilityLabel` for screen readers

```typescript
<MaterialCommunityIcons 
  name="hamburger" 
  size={24} 
  color="#333"
  accessibilityLabel="Hamburger menu item"
/>
```

## 🚀 Quick Start Checklist

- [ ] Install react-native-vector-icons
- [ ] Configure for iOS (Info.plist)
- [ ] Configure for Android (build.gradle)
- [ ] Test icon rendering
- [ ] Import icon mapping JSON
- [ ] Create IconMapper component
- [ ] Style icons to match app theme
- [ ] Add accessibility labels
- [ ] Test on both platforms

## 💡 Pro Tips

1. **Cache Icons**: Icons are cached automatically by the library
2. **Bundle Size**: Only import icon sets you use
3. **Custom Fonts**: Can add your own icon fonts if needed
4. **Icon Size**: Keep consistent sizes (24, 32, 48) for visual harmony
5. **Semantic Naming**: Use descriptive names in your icon map

---

**For Your Veteran-Focused App:**
Consider adding military insignia icons for personalization (with proper permissions). The Navy anchor could be a nice touch in your profile section since you're a veteran building for veterans.

**Resources:**
- MaterialCommunityIcons Browser: https://pictogrammers.com/library/mdi/
- React Native Vector Icons Directory: https://oblador.github.io/react-native-vector-icons/
- Icon Testing Playground: https://withfra.me/react-native-vector-icons/directory

Good luck with the build! 🚀
