# Work Hours Calculator - Expo

A React Native Expo app for tracking daily work hours.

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

1. **Node.js** (version 16 or higher)
2. **Expo CLI**: `npm install -g @expo/cli`
3. **Expo Go app** on your phone (download from App Store/Google Play)

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm start
```

### 3. Run on Your Device
- **iOS**: Press `i` in the terminal or scan QR code with Camera app
- **Android**: Press `a` in the terminal or scan QR code with Expo Go app
- **Web**: Press `w` in the terminal

## Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator
- `npm run web` - Run in web browser

## Project Structure

```
├── App.js                 # Main app component
├── app.json              # Expo configuration
├── package.json          # Dependencies and scripts
├── babel.config.js       # Babel configuration
└── assets/               # App icons and splash screen
    ├── icon.png
    ├── splash.png
    ├── adaptive-icon.png
    └── favicon.png
```

## Key Benefits of Expo

### 🚀 **Easy Setup**
- No need to install Android Studio or Xcode
- No complex native configuration
- Works on any device with Expo Go app

### 📱 **Cross-Platform**
- Run on iOS, Android, and Web
- Single codebase for all platforms
- Automatic platform-specific optimizations

### 🔧 **Development Tools**
- Hot reloading
- Remote debugging
- Easy testing on real devices

### 📦 **Built-in Features**
- AsyncStorage for data persistence
- StatusBar management
- Asset management
- Push notifications (if needed)

## Running on Different Platforms

### **Physical Device (Recommended)**
1. Install **Expo Go** app on your phone
2. Run `npm start`
3. Scan the QR code with Expo Go app
4. App loads instantly on your device!

### **iOS Simulator**
1. Install Xcode
2. Run `npm run ios`
3. App opens in iOS Simulator

### **Android Emulator**
1. Install Android Studio
2. Set up Android emulator
3. Run `npm run android`
4. App opens in Android emulator

### **Web Browser**
1. Run `npm run web`
2. App opens in your default browser

## Data Persistence

The app uses **AsyncStorage** to save your work sessions:
- Data persists between app restarts
- Works offline
- Automatically syncs when app reopens

## Building for Production

### **Expo Build Service (EAS)**
```bash
# Install EAS CLI
npm install -g eas-cli

# Configure project
eas build:configure

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios
```

### **Local Builds**
```bash
# Eject to bare React Native (if needed)
expo eject
```

## Troubleshooting

### **Common Issues**

1. **Metro bundler issues**: Clear cache with `expo start --clear`
2. **QR code not working**: Make sure phone and computer are on same WiFi
3. **App not loading**: Check Expo Go app is up to date

### **Development Tips**

- Use **Expo Go** for fastest development
- **Hot reloading** works automatically
- **Console logs** appear in terminal
- **Shake device** to open developer menu

## Platform-Specific Features

### **iOS**
- Native iOS keyboard
- iOS-style alerts
- Safe area handling

### **Android**
- Material Design elements
- Android-style alerts
- Back button handling

### **Web**
- Web-optimized layout
- Keyboard shortcuts
- Browser storage

## Next Steps

1. **Test on real device** using Expo Go
2. **Customize app icon** in assets folder
3. **Add push notifications** if needed
4. **Build for app stores** using EAS Build

The Expo version provides the same functionality as the web version but with a native mobile experience and much easier setup!
