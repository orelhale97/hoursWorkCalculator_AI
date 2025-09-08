# Fix EAS Build Issues

## 🔧 **Build Failed - Solutions**

Your build failed during the prebuild phase. Here are the fixes I've applied and steps to retry:

### **✅ Fixes Applied:**

1. **Added `appVersionSource`** to `eas.json`
2. **Removed missing asset references** from `app.json`
3. **Added `versionCode`** for Android
4. **Simplified configuration** to avoid prebuild issues

### **🚀 Try Building Again:**

```bash
# Clear any cached data
eas build --platform android --profile preview --clear-cache
```

### **📋 Alternative Build Commands:**

```bash
# Try with development profile first
eas build --platform android --profile development

# Or try production profile
eas build --platform android --profile production
```

## **🔍 Common Build Issues & Solutions:**

### **1. Missing Assets**
**Problem**: References to non-existent icon/splash files
**Solution**: ✅ Removed asset references from app.json

### **2. Prebuild Phase Issues**
**Problem**: Expo prebuild failing
**Solution**: ✅ Simplified app.json configuration

### **3. Version Code Missing**
**Problem**: Android requires versionCode
**Solution**: ✅ Added versionCode: 1

### **4. App Version Source**
**Problem**: CLI warning about appVersionSource
**Solution**: ✅ Added "appVersionSource": "remote"

## **🛠️ Manual Troubleshooting Steps:**

### **Step 1: Check Build Logs**
Visit the build URL from your terminal:
```
https://expo.dev/accounts/oreljbh/projects/work-hours-calculator/builds/726c294c-8086-4132-a0ee-1aa907a7d2db
```

### **Step 2: Clean Build**
```bash
# Clear EAS cache
eas build --clear-cache

# Clear local cache
npx expo install --fix
```

### **Step 3: Try Different Profile**
```bash
# Use preview profile (simpler)
eas build --platform android --profile preview

# Or development profile
eas build --platform android --profile development
```

### **Step 4: Check Dependencies**
```bash
# Ensure all dependencies are compatible
npx expo install --fix

# Check for any issues
npx expo doctor
```

## **📱 Alternative: Use Expo Build (Legacy)**

If EAS Build continues to fail, try the legacy method:

```bash
# Install legacy Expo CLI
npm install -g expo-cli

# Login
expo login

# Build APK
expo build:android
```

## **🔧 Local Build (Advanced)**

If cloud builds keep failing, you can try local builds:

```bash
# Install dependencies
npm install

# Prebuild locally
npx expo prebuild --platform android

# Build locally (requires Android Studio)
npx expo run:android --variant release
```

## **📊 Build Status Check**

```bash
# Check all your builds
eas build:list

# Check specific build
eas build:view [BUILD_ID]
```

## **🎯 Quick Fix Commands**

```bash
# 1. Clear everything and retry
eas build --platform android --profile preview --clear-cache

# 2. If that fails, try development
eas build --platform android --profile development --clear-cache

# 3. If still failing, use legacy
expo build:android
```

## **📞 Support Options**

1. **Expo Discord**: Get help from community
2. **Expo Forums**: Search for similar issues
3. **Build Logs**: Check the detailed logs in the URL provided

## **✅ Expected Result**

After applying these fixes, your build should:
- ✅ Complete successfully
- ✅ Generate APK file
- ✅ Be ready for installation

Try the build again with the updated configuration!
