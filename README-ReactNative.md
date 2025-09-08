# Work Hours Calculator - React Native

A React Native version of the Work Hours Calculator app for tracking daily work hours.

## Features

- ✅ Separate hours and minutes input fields
- ✅ Auto-focus navigation between fields
- ✅ Select all text on focus for easy replacement
- ✅ Automatic data persistence with AsyncStorage
- ✅ Start/End time tracking
- ✅ Total hours calculation
- ✅ Session history
- ✅ Clear all functionality

## Prerequisites

Before running this React Native app, make sure you have:

1. **Node.js** (version 16 or higher)
2. **React Native CLI**: `npm install -g react-native-cli`
3. **Android Studio** (for Android development)
4. **Xcode** (for iOS development - macOS only)

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install iOS dependencies (iOS only):**
   ```bash
   cd ios && pod install && cd ..
   ```

## Running the App

### Android
```bash
npm run android
```

### iOS
```bash
npm run ios
```

### Start Metro Bundler
```bash
npm start
```

## Key Changes from Web Version

### 1. **Storage**
- Replaced `localStorage` with `@react-native-async-storage/async-storage`
- All storage operations are now asynchronous

### 2. **Components**
- `<div>` → `<View>`
- `<input>` → `<TextInput>`
- `<button>` → `<TouchableOpacity>`
- `<span>` → `<Text>`
- `<label>` → `<Text>`

### 3. **Styling**
- CSS → `StyleSheet.create()`
- Flexbox properties adapted for React Native
- Removed web-specific properties

### 4. **User Interactions**
- `onClick` → `onPress`
- `onChange` → `onChangeText`
- Added `keyboardType="numeric"` for number inputs
- Added `selectTextOnFocus={true}` for text selection

### 5. **Layout**
- Added `SafeAreaView` for proper mobile layout
- Added `ScrollView` for scrollable content
- Responsive design adapted for mobile screens

## Project Structure

```
├── App.js                 # Main app component
├── index.js              # App entry point
├── app.json              # App configuration
├── package.json          # Dependencies and scripts
└── README-ReactNative.md # This file
```

## Dependencies

- **react-native**: Core React Native framework
- **@react-native-async-storage/async-storage**: For data persistence

## Development

The app maintains all the functionality of the web version:

- **Time Input**: Separate hours and minutes fields with auto-navigation
- **Session Management**: Start/End time tracking
- **Data Persistence**: Automatic saving to device storage
- **Total Calculation**: Automatic hours calculation
- **Session History**: List of all completed sessions

## Building for Production

### Android
```bash
cd android
./gradlew assembleRelease
```

### iOS
1. Open `ios/WorkHoursCalculatorRN.xcworkspace` in Xcode
2. Select "Generic iOS Device" as target
3. Product → Archive

## Troubleshooting

### Common Issues

1. **Metro bundler issues**: Clear cache with `npx react-native start --reset-cache`
2. **Android build issues**: Clean with `cd android && ./gradlew clean`
3. **iOS build issues**: Clean with `cd ios && xcodebuild clean`

### AsyncStorage Issues
If you encounter AsyncStorage issues, make sure you've installed the package:
```bash
npm install @react-native-async-storage/async-storage
```

## Platform Differences

- **Android**: Uses Material Design principles
- **iOS**: Follows iOS Human Interface Guidelines
- **Text Selection**: Uses `selectTextOnFocus` prop instead of manual selection
- **Keyboard**: Numeric keyboard for time inputs
- **Storage**: AsyncStorage instead of localStorage

The app provides a native mobile experience while maintaining all the functionality of the original web version.
