# VA Gourmet Icon Quick Reference Cheat Sheet

## 🚀 Most Used Icons - Copy & Paste Ready

### Essential Food Icons
```typescript
// Breakfast
<MaterialCommunityIcons name="egg" size={24} color="#000" />              // Eggs
<MaterialCommunityIcons name="coffee" size={24} color="#000" />           // Coffee
<MaterialCommunityIcons name="cake-layered" size={24} color="#000" />     // Pancakes
<MaterialCommunityIcons name="baguette" size={24} color="#000" />         // Toast/Bread
<MaterialCommunityIcons name="bowl-mix" size={24} color="#000" />         // Cereal/Oatmeal
<MaterialCommunityIcons name="food-steak" size={24} color="#000" />       // Bacon
<MaterialCommunityIcons name="food-hot-dog" size={24} color="#000" />     // Sausage

// Lunch & Dinner
<MaterialCommunityIcons name="hamburger" size={24} color="#000" />        // Burgers/Sandwiches
<MaterialCommunityIcons name="pizza" size={24} color="#000" />            // Pizza
<MaterialCommunityIcons name="leaf" size={24} color="#000" />             // Salads
<MaterialCommunityIcons name="bowl-mix" size={24} color="#000" />         // Soup
<MaterialCommunityIcons name="french-fries" size={24} color="#000" />     // Fries
<MaterialCommunityIcons name="food-drumstick" size={24} color="#000" />   // Chicken
<MaterialCommunityIcons name="cheese" size={24} color="#000" />           // Cheese/Grilled Cheese

// Drinks
<MaterialCommunityIcons name="coffee" size={24} color="#000" />           // Coffee
<MaterialCommunityIcons name="tea" size={24} color="#000" />              // Tea
<MaterialCommunityIcons name="cup-water" size={24} color="#000" />        // Milk/Water
<MaterialCommunityIcons name="fruit-citrus" size={24} color="#000" />     // Juice/Lemonade

// Desserts
<MaterialCommunityIcons name="cookie" size={24} color="#000" />           // Cookies
<MaterialCommunityIcons name="ice-cream" size={24} color="#000" />        // Ice Cream
<MaterialCommunityIcons name="cupcake" size={24} color="#000" />          // Desserts/Sweets
```

### Navigation Icons
```typescript
<MaterialCommunityIcons name="home" size={24} color="#000" />             // Home
<MaterialCommunityIcons name="cart" size={24} color="#000" />             // Shopping Cart
<MaterialCommunityIcons name="history" size={24} color="#000" />          // Order History
<MaterialCommunityIcons name="account" size={24} color="#000" />          // Profile
<MaterialCommunityIcons name="cog" size={24} color="#000" />              // Settings
<MaterialCommunityIcons name="magnify" size={24} color="#000" />          // Search
<MaterialCommunityIcons name="help-circle" size={24} color="#000" />      // Help
<MaterialCommunityIcons name="heart" size={24} color="#E91E63" />         // Favorites
```

### Action Icons
```typescript
<MaterialCommunityIcons name="plus-circle" size={24} color="#4CAF50" />   // Add to Cart
<MaterialCommunityIcons name="minus-circle" size={24} color="#F44336" />  // Remove
<MaterialCommunityIcons name="pencil" size={24} color="#2196F3" />        // Edit
<MaterialCommunityIcons name="delete" size={24} color="#F44336" />        // Delete
<MaterialCommunityIcons name="check" size={24} color="#4CAF50" />         // Confirm
<MaterialCommunityIcons name="close" size={24} color="#757575" />         // Cancel/Close
<MaterialCommunityIcons name="share-variant" size={24} color="#2196F3" /> // Share
```

### Status Icons
```typescript
<MaterialCommunityIcons name="clock-outline" size={24} color="#FFC107" />     // Pending
<MaterialCommunityIcons name="check-circle" size={24} color="#4CAF50" />      // Confirmed
<MaterialCommunityIcons name="progress-clock" size={24} color="#2196F3" />    // In Progress
<MaterialCommunityIcons name="bell-ring" size={24} color="#4CAF50" />         // Ready
<MaterialCommunityIcons name="check-all" size={24} color="#4CAF50" />         // Delivered
<MaterialCommunityIcons name="close-circle" size={24} color="#F44336" />      // Cancelled
```

### Warning/Alert Icons
```typescript
<MaterialCommunityIcons name="alert" size={24} color="#FF5722" />         // High Sodium Warning
<MaterialCommunityIcons name="gauge-full" size={24} color="#FF5722" />    // High Carbs
<MaterialCommunityIcons name="alert-circle" size={24} color="#F44336" />  // Allergen Warning
```

### Nutrition Icons
```typescript
<MaterialCommunityIcons name="gauge" size={24} color="#FF9800" />         // Carbs Tracker
<MaterialCommunityIcons name="fire" size={24} color="#FF5722" />          // Calories
<MaterialCommunityIcons name="dumbbell" size={24} color="#F44336" />      // Protein
```

### Category/Section Icons
```typescript
<MaterialCommunityIcons name="weather-sunset-up" size={32} color="#FF9800" />     // Breakfast
<MaterialCommunityIcons name="white-balance-sunny" size={32} color="#FFC107" />   // Lunch
<MaterialCommunityIcons name="weather-night" size={32} color="#3F51B5" />         // Dinner
<MaterialCommunityIcons name="cup" size={32} color="#00BCD4" />                   // Beverages
<MaterialCommunityIcons name="cupcake" size={32} color="#E91E63" />               // Desserts
```

## 📋 Complete Import Statement

```typescript
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
```

## 🎨 Color Palette (Copy-Paste Ready)

```typescript
const colors = {
  // Primary Colors
  primary: '#003F87',      // VA Navy Blue
  secondary: '#BA0C2F',    // VA Red
  
  // Status Colors
  success: '#4CAF50',      // Green
  warning: '#FFC107',      // Yellow/Amber
  danger: '#FF5722',       // Red/Orange
  info: '#2196F3',         // Blue
  
  // Carb Levels
  carbLow: '#4CAF50',      // Good (0-3)
  carbMed: '#FFC107',      // OK (4-6)
  carbHigh: '#FF5722',     // High (7+)
  
  // Neutral
  text: '#1A1A1A',         // Near Black
  textLight: '#757575',    // Gray
  background: '#F5F5F5',   // Light Gray
  white: '#FFFFFF',
  
  // Accent
  favorite: '#E91E63',     // Pink
  disabled: '#BDBDBD',     // Light Gray
};
```

## 💡 Usage Examples

### Simple Icon
```typescript
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

<MaterialCommunityIcons 
  name="hamburger" 
  size={32} 
  color="#333" 
/>
```

### Icon with Touch
```typescript
<TouchableOpacity onPress={handleAddToCart}>
  <MaterialCommunityIcons 
    name="cart-plus" 
    size={28} 
    color="#4CAF50" 
  />
</TouchableOpacity>
```

### Icon with Badge (Cart Count)
```typescript
<View style={{ position: 'relative' }}>
  <MaterialCommunityIcons name="cart" size={28} color="#000" />
  {cartCount > 0 && (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{cartCount}</Text>
    </View>
  )}
</View>

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    right: -8,
    top: -8,
    backgroundColor: '#F44336',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
```

### Icon with Label
```typescript
<View style={{ alignItems: 'center' }}>
  <MaterialCommunityIcons name="hamburger" size={48} color="#333" />
  <Text style={{ marginTop: 8, fontSize: 14 }}>Hamburger</Text>
</View>
```

### Conditional Icon (Favorite)
```typescript
<TouchableOpacity onPress={toggleFavorite}>
  <MaterialCommunityIcons 
    name={isFavorite ? "heart" : "heart-outline"} 
    size={28} 
    color={isFavorite ? "#E91E63" : "#757575"} 
  />
</TouchableOpacity>
```

### Icon with Accessibility
```typescript
<MaterialCommunityIcons 
  name="hamburger" 
  size={32} 
  color="#333"
  accessible={true}
  accessibilityLabel="Hamburger menu item"
  accessibilityRole="image"
/>
```

## 🔍 Finding Icons

### Online Tools
1. **MaterialCommunityIcons Browser**: https://pictogrammers.com/library/mdi/
   - Search by keyword
   - Copy icon name directly
   - See all variants

2. **React Native Vector Icons Directory**: https://oblador.github.io/react-native-vector-icons/
   - Browse all icon families
   - Live preview
   - Easy copy-paste

3. **WithFrame Directory**: https://withfra.me/react-native-vector-icons/directory
   - Clean interface
   - Quick search
   - Multiple libraries

### Search Tips
- Use simple, descriptive terms: "egg", "coffee", "burger"
- Try related words: "cutlery" for fork/knife, "silverware" for utensils
- Look for "food-" prefix for food-specific icons
- Check "outline" variants for lighter styles (e.g., "heart-outline")

## 📝 Component Helper

```typescript
// IconHelper.tsx - Simple component for consistent icon usage

import React from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { StyleProp, ViewStyle } from 'react-native';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

export const Icon: React.FC<IconProps> = ({ 
  name, 
  size = 24, 
  color = '#1A1A1A',
  style 
}) => {
  return (
    <MaterialCommunityIcons 
      name={name} 
      size={size} 
      color={color}
      style={style}
    />
  );
};

// Usage:
// <Icon name="hamburger" size={32} color="#333" />
```

## 🎯 Common Mistakes to Avoid

1. **Wrong Icon Name** ❌
   ```typescript
   <MaterialCommunityIcons name="hamburger-icon" /> // Wrong
   <MaterialCommunityIcons name="hamburger" />      // Correct
   ```

2. **Inconsistent Sizes** ❌
   - Use: 16, 20, 24, 28, 32, 40, 48 (multiples of 4)
   - Avoid random sizes like 27, 33, etc.

3. **Missing Import** ❌
   ```typescript
   // Must import first!
   import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
   ```

4. **Wrong Library** ❌
   ```typescript
   import FontAwesome from 'react-native-vector-icons/FontAwesome';
   <FontAwesome name="hamburger" /> // This icon doesn't exist in FontAwesome
   
   // Use MaterialCommunityIcons for food items
   ```

## 🚀 Performance Tips

1. **Don't create new icon components in render**
   ```typescript
   // Bad ❌
   return items.map(item => 
     <MaterialCommunityIcons name={item.icon} />
   );
   
   // Good ✅
   const IconComponent = React.memo(({ name }) => (
     <MaterialCommunityIcons name={name} size={24} />
   ));
   ```

2. **Use consistent sizes** - helps with caching

3. **Preload common icons** if needed

## 🔗 Quick Links

- **Icon Explorer**: https://oblador.github.io/react-native-vector-icons/
- **MaterialCommunityIcons**: https://pictogrammers.com/library/mdi/
- **GitHub Repo**: https://github.com/oblador/react-native-vector-icons
- **NPM Package**: https://www.npmjs.com/package/react-native-vector-icons

## 📦 Installation Command (Copy-Paste)

```bash
npm install react-native-vector-icons
# or
yarn add react-native-vector-icons

# For new architecture (per-icon-set):
npm install @react-native-vector-icons/material-community-icons
```

## ⚙️ Android Setup (build.gradle)

```gradle
// android/app/build.gradle
apply from: "../../node_modules/react-native-vector-icons/fonts.gradle"
```

## ⚙️ iOS Setup (Info.plist)

```xml
<key>UIAppFonts</key>
<array>
  <string>MaterialCommunityIcons.ttf</string>
</array>
```

---

**Pro Tip for Veterans**: Consider adding a Navy anchor icon (`anchor`) to your profile section or a military star (`shield-star`) for veteran identification. Small touches like this make the app feel more personal for your target users.

**Remember**: Always test icons on both iOS and Android - some may render slightly differently!
