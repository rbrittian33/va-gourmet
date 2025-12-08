# VA Gourmet Mobile App

React Native mobile application for VA Gourmet Food Ordering System.

## Setup

```bash
# Install dependencies
npm install

# For iOS (Mac only)
cd ios && pod install && cd ..
```

## Running the App

```bash
# Start Metro bundler
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## Demo Login

```
Patient ID: DEMO001
Password: password
```

## Project Structure

```
src/
├── components/       # Reusable UI components
│   └── shared/      # Shared components (CarbBadge, MenuItemCard, etc.)
├── screens/         # App screens
│   ├── auth/        # Authentication screens
│   ├── menu/        # Menu browsing screens
│   ├── cart/        # Shopping cart screens
│   └── orders/      # Order management screens
├── navigation/      # Navigation setup
├── contexts/        # React Context providers (Auth, Cart)
├── constants/       # Design system (colors, typography, spacing, icons)
├── utils/           # Utility functions (carb calculator)
└── types/           # TypeScript type definitions
```

## Key Features

### Carbohydrate Tracking
- Real-time carb calculation
- Color-coded warnings (Green/Yellow/Red)
- Recommended range: 4-6 servings per meal
- Progress bar visualization

### VA Design System
- Official VA colors (Navy Blue #003F87)
- Accessible typography (16pt minimum)
- Large touch targets (44×44pt minimum)
- High contrast support

### Offline Support
- Cart persisted in AsyncStorage
- Auth tokens stored locally
- Menu data cached for offline viewing

## Important Notes

### Dependencies

The app requires:
- React Native 0.72+
- React Navigation 6+
- AsyncStorage for data persistence
- Vector Icons for Material Community Icons

### Mock Data

Currently, the app uses mock menu data. To connect to the real backend:

1. Update `src/services/api.ts` with your backend URL
2. Replace mock data in contexts with API calls
3. Implement proper error handling for network requests

### TypeScript

The app is written in TypeScript with strict mode enabled. All components are properly typed.

## Testing

```bash
# Run tests
npm test

# Watch mode
npm run test:watch
```

## Building for Production

### iOS
```bash
cd ios
xcodebuild -workspace VAGourmet.xcworkspace -scheme VAGourmet archive
```

### Android
```bash
cd android
./gradlew assembleRelease
```

## Accessibility

The app follows WCAG 2.1 AA standards:
- Proper accessibility labels on all interactive elements
- Color contrast ratio of 4.5:1 minimum
- Large touch targets
- Screen reader support

## Contact

For help:
- Inside Campus: ext. 21022
- Outside Campus: 410-842-1022
