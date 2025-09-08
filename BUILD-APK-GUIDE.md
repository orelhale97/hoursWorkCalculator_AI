# How to Generate APK from Expo App

## Method 1: EAS Build (Recommended)

### Prerequisites
1. **Expo Account**: Create account at [expo.dev](https://expo.dev)
2. **Node.js**: Version 16 or higher
3. **EAS CLI**: Install globally

### Step 1: Install EAS CLI
```bash
npm install -g eas-cli
```

### Step 2: Login to Expo
```bash
eas login
```
Enter your Expo account credentials.

### Step 3: Configure Build Settings
```bash
eas build:configure
```
This creates the `eas.json` file with build configurations.

### Step 4: Build APK

#### For Testing/Preview:
```bash
eas build --platform android --profile preview
```

#### For Production:
```bash
eas build --platform android --profile production
```

### Step 5: Download APK
1. Build will start in the cloud
2. You'll get a link to track progress
3. Download the APK when build completes
4. Install on Android device

## Method 2: Expo Build (Legacy)

### Step 1: Install Expo CLI
```bash
npm install -g expo-cli
```

### Step 2: Login to Expo
```bash
expo login
```

### Step 3: Build APK
```bash
expo build:android
```

### Step 4: Download APK
1. Follow the build link
2. Download when complete
3. Install on Android device

## Build Profiles Explained

### Preview Profile
- **Purpose**: Testing and internal distribution
- **Build Type**: APK
- **Signing**: Debug signing
- **Size**: Smaller file size

### Production Profile
- **Purpose**: App store or public distribution
- **Build Type**: APK or AAB
- **Signing**: Release signing
- **Size**: Optimized for production

## APK vs AAB

### APK (Android Package)
- ✅ Direct installation on devices
- ✅ Easy to share and test
- ✅ Works without Google Play Store
- ❌ Larger file size
- ❌ Not optimized for Play Store

### AAB (Android App Bundle)
- ✅ Smaller download size
- ✅ Optimized for Play Store
- ✅ Dynamic delivery
- ❌ Requires Play Store for installation

## Troubleshooting

### Common Issues

1. **Build Fails**
   ```bash
   # Clear cache and retry
   eas build --platform android --clear-cache
   ```

2. **Login Issues**
   ```bash
   # Logout and login again
   eas logout
   eas login
   ```

3. **Configuration Issues**
   ```bash
   # Reconfigure build settings
   eas build:configure
   ```

### Build Time
- **First build**: 10-15 minutes
- **Subsequent builds**: 5-10 minutes
- **Builds run in parallel**: Multiple builds can run simultaneously

## Cost Information

### EAS Build Pricing
- **Free Tier**: 30 builds per month
- **Paid Plans**: Starting at $29/month for more builds
- **Build Credits**: Pay per build option available

### Expo Build (Legacy)
- **Free Tier**: Limited builds per month
- **Paid Plans**: Available for more builds

## Testing Your APK

### Before Distribution
1. **Install on test device**
2. **Test all features**
3. **Check data persistence**
4. **Verify performance**

### Installation Methods
1. **Direct Install**: Transfer APK to device and install
2. **ADB Install**: `adb install app.apk`
3. **File Manager**: Open APK file on device

## App Signing

### Debug Signing (Preview)
- Used for testing
- Expires after 30 days
- Not suitable for distribution

### Release Signing (Production)
- Used for distribution
- Long-term validity
- Required for Play Store

## Build Optimization

### Reduce APK Size
1. **Remove unused assets**
2. **Optimize images**
3. **Use ProGuard** (automatic with EAS)
4. **Remove development dependencies**

### Performance Tips
1. **Test on real devices**
2. **Monitor build logs**
3. **Use preview builds for testing**
4. **Keep dependencies updated**

## Next Steps After Building

1. **Test APK thoroughly**
2. **Share with beta testers**
3. **Upload to Google Play Store** (if desired)
4. **Set up app updates** using EAS Update

## Example Commands

```bash
# Quick preview build
eas build --platform android --profile preview

# Production build with specific version
eas build --platform android --profile production --non-interactive

# Build with custom configuration
eas build --platform android --profile preview --local

# Check build status
eas build:list

# Download build
eas build:download [BUILD_ID]
```

Your Work Hours Calculator app will be built as a native Android APK that can be installed on any Android device!
