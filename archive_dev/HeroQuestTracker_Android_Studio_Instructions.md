# HeroQuest Tracker - Android Studio Build Instructions

Complete guide to building your HeroQuest Tracker Android app from the provided source files.

---

## Prerequisites

Before you begin, ensure you have the following installed:

| Requirement | Version | Download Link |
|-------------|---------|---------------|
| Android Studio | Hedgehog (2023.1.1) or newer | https://developer.android.com/studio |
| JDK | 17 or higher | Bundled with Android Studio |
| Android SDK | API 34 (Android 14) | Via Android Studio SDK Manager |

---

## Step 1: Install Android Studio

1. Download Android Studio from https://developer.android.com/studio
2. Run the installer and follow the setup wizard
3. Choose "Standard" installation when prompted
4. Wait for the initial SDK components to download

---

## Step 2: Extract Your Project Files

1. Locate the `HeroQuestTracker_Android.zip` file you uploaded
2. Extract it to a location on your computer (e.g., `C:\Projects\HeroQuestTracker` or `~/Projects/HeroQuestTracker`)
3. You should see a folder structure like this:

```
HeroQuestTracker/
├── app/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/heroquesttracker/
│   │       ├── res/
│   │       └── AndroidManifest.xml
│   ├── build.gradle.kts
│   └── proguard-rules.pro
├── gradle/
│   └── wrapper/
├── build.gradle.kts
├── settings.gradle.kts
├── gradle.properties
└── README.md
```

---

## Step 3: Open the Project in Android Studio

1. Launch Android Studio
2. On the Welcome screen, click **"Open"**
3. Navigate to your extracted `HeroQuestTracker` folder
4. Select the **root folder** (the one containing `build.gradle.kts` and `settings.gradle.kts`)
5. Click **"OK"**

---

## Step 4: Initial Project Setup

When you first open the project, Android Studio will:

1. **Detect the Gradle project** - Click "OK" if prompted to trust the project
2. **Sync Gradle files** - Wait for this to complete (watch the progress bar at the bottom)
3. **Download dependencies** - This may take several minutes on first run

### If Gradle Sync Fails:

**Problem: JDK Version Mismatch**
1. Go to **File → Project Structure → SDK Location**
2. Ensure JDK location points to JDK 17+
3. Or go to **File → Settings → Build, Execution, Deployment → Build Tools → Gradle**
4. Set "Gradle JDK" to **17** or higher

**Problem: Missing SDK**
1. Go to **File → Settings → Appearance & Behavior → System Settings → Android SDK**
2. In the "SDK Platforms" tab, check **Android 14.0 (API 34)**
3. In the "SDK Tools" tab, ensure these are installed:
   - Android SDK Build-Tools 34
   - Android SDK Platform-Tools
   - Android Emulator
4. Click **"Apply"** and wait for downloads

---

## Step 5: Configure SDK Versions (If Needed)

Your project targets these SDK versions:
- **Minimum SDK**: 26 (Android 8.0 Oreo)
- **Target SDK**: 34 (Android 14)
- **Compile SDK**: 34

If you need to modify these, edit `app/build.gradle.kts`:

```kotlin
android {
    namespace = "com.heroquesttracker"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.heroquesttracker"
        minSdk = 26
        targetSdk = 34
        versionCode = 1
        versionName = "1.0"
        // ...
    }
}
```

---

## Step 6: Set Up an Emulator or Device

### Option A: Create an Android Emulator

1. Go to **Tools → Device Manager**
2. Click **"Create Device"**
3. Select a phone (e.g., **Pixel 6**)
4. Click **"Next"**
5. Select a system image:
   - Choose **API 34** (Android 14)
   - If not downloaded, click the download icon next to it
6. Click **"Next"**, then **"Finish"**
7. Click the **Play button** next to your new emulator to start it

### Option B: Use a Physical Android Device

1. On your Android device:
   - Go to **Settings → About Phone**
   - Tap **"Build Number"** 7 times to enable Developer Options
   - Go to **Settings → Developer Options**
   - Enable **"USB Debugging"**
2. Connect your device via USB cable
3. Accept the debugging prompt on your device
4. Your device should appear in Android Studio's device dropdown

---

## Step 7: Build and Run the App

### Method 1: Run Directly (Recommended for Testing)

1. Select your device/emulator from the dropdown in the toolbar
2. Click the **green Play button** (▶) or press **Shift + F10**
3. Wait for the build to complete
4. The app will install and launch automatically

### Method 2: Build APK (For Distribution)

1. Go to **Build → Build Bundle(s) / APK(s) → Build APK(s)**
2. Wait for the build to complete
3. Click **"locate"** in the notification that appears
4. The APK will be at: `app/build/outputs/apk/debug/app-debug.apk`

### Method 3: Build Signed Release APK (For Play Store)

1. Go to **Build → Generate Signed Bundle / APK**
2. Select **"APK"** and click **"Next"**
3. Create a new keystore or use existing:
   - Click **"Create new..."**
   - Choose a location and password
   - Fill in the certificate information
   - Click **"OK"**
4. Select **"release"** build variant
5. Click **"Finish"**
6. The signed APK will be at: `app/release/app-release.apk`

---

## Step 8: Understanding the Project Structure

```
app/src/main/java/com/heroquesttracker/
├── data/
│   ├── database/
│   │   └── AppDatabase.kt          # Room database setup
│   ├── model/
│   │   ├── GameData.kt             # Data classes (Character, Monster, etc.)
│   │   └── DefaultGameData.kt      # Default game configuration
│   └── repository/
│       └── GameRepository.kt       # Data access layer
├── ui/
│   ├── components/
│   │   └── CommonComponents.kt     # Reusable UI components
│   ├── screens/
│   │   ├── about/AboutTab.kt       # About screen
│   │   ├── character/CharacterTab.kt # Character management
│   │   ├── combat/CombatTab.kt     # Combat tracking
│   │   └── config/ConfigTab.kt     # Settings & configuration
│   ├── theme/
│   │   └── Theme.kt                # App colors and styling
│   └── MainScreen.kt               # Main navigation screen
├── viewmodel/
│   └── MainViewModel.kt            # State management
├── MainActivity.kt                 # App entry point
└── HeroQuestApplication.kt         # Application class
```

---

## Step 9: Common Build Issues & Solutions

### Issue: "SDK location not found"

**Solution:** Create a `local.properties` file in the project root:
```properties
sdk.dir=C\:\\Users\\YourName\\AppData\\Local\\Android\\Sdk
```
(Use forward slashes on Mac/Linux: `/Users/YourName/Library/Android/sdk`)

### Issue: "Unresolved reference" errors

**Solution:**
1. Go to **File → Sync Project with Gradle Files**
2. If that fails, go to **File → Invalidate Caches / Restart**
3. Choose **"Invalidate and Restart"**

### Issue: "minSdk version should not be declared"

**Solution:** This project uses Kotlin DSL. Ensure your `app/build.gradle.kts` has:
```kotlin
defaultConfig {
    minSdk = 26  // Use = not minSdkVersion()
}
```

### Issue: Compose compiler version mismatch

**Solution:** Ensure Kotlin and Compose compiler versions match in `app/build.gradle.kts`:
```kotlin
composeOptions {
    kotlinCompilerExtensionVersion = "1.5.1"
}
```

### Issue: "Failed to find Build Tools revision"

**Solution:**
1. Go to **File → Settings → Android SDK → SDK Tools**
2. Check "Show Package Details"
3. Install the required Build Tools version (34.0.0)

---

## Step 10: Making Changes to the App

### Modifying Default Game Data

Edit `app/src/main/java/com/heroquesttracker/data/model/DefaultGameData.kt`:

```kotlin
// Add a new monster
val DEFAULT_MONSTERS = listOf(
    Monster(name = "Goblin", hitXP = 1, killXP = 3, ...),
    Monster(name = "YourNewMonster", hitXP = 2, killXP = 5, gold = 10, ...)
)

// Add a new hero class
val DEFAULT_HEROES = listOf(
    HeroClass(className = "YourNewClass", attack = 3, defend = 3, body = 6, mind = 5, ...)
)
```

### Changing Colors/Theme

Edit `app/src/main/java/com/heroquesttracker/ui/theme/Theme.kt`:

```kotlin
val Amber600 = Color(0xFFD97706)  // Primary color
val Stone700 = Color(0xFF44403C)  // Text color
// Add your custom colors here
```

### Adding New Features

1. Add data classes in `data/model/`
2. Add UI in `ui/screens/`
3. Add business logic in `viewmodel/MainViewModel.kt`
4. Update `MainScreen.kt` for navigation

---

## Step 11: Testing Your App

### Run Unit Tests
```bash
./gradlew test
```

### Run Instrumented Tests
```bash
./gradlew connectedAndroidTest
```

### Debug the App
1. Set breakpoints by clicking in the gutter next to line numbers
2. Click the **Debug button** (bug icon) instead of Run
3. Use the Debug panel to inspect variables and step through code

---

## Step 12: Preparing for Release

### 1. Update Version Numbers

In `app/build.gradle.kts`:
```kotlin
defaultConfig {
    versionCode = 2        // Increment for each release
    versionName = "1.1"    // User-visible version
}
```

### 2. Update App Name (Optional)

In `app/src/main/res/values/strings.xml`:
```xml
<string name="app_name">HeroQuest Tracker</string>
```

### 3. Add App Icon (Optional)

1. Right-click `res` folder → **New → Image Asset**
2. Select your icon image
3. Follow the wizard to generate all icon sizes

### 4. Enable ProGuard/R8 (Recommended for Release)

In `app/build.gradle.kts`:
```kotlin
buildTypes {
    release {
        isMinifyEnabled = true
        proguardFiles(
            getDefaultProguardFile("proguard-android-optimize.txt"),
            "proguard-rules.pro"
        )
    }
}
```

---

## Quick Reference Commands

| Action | Command/Shortcut |
|--------|------------------|
| Run app | Shift + F10 |
| Debug app | Shift + F9 |
| Build APK | Build → Build APK(s) |
| Sync Gradle | Ctrl + Shift + O |
| Rebuild project | Ctrl + Shift + F9 |
| Clean project | Build → Clean Project |
| Invalidate caches | File → Invalidate Caches |

---

## Additional Resources

- **Android Studio Documentation**: https://developer.android.com/studio/intro
- **Jetpack Compose Guide**: https://developer.android.com/jetpack/compose
- **Kotlin Documentation**: https://kotlinlang.org/docs/home.html
- **Room Database Guide**: https://developer.android.com/training/data-storage/room

---

## Support

If you encounter issues not covered in this guide:

1. Check the Android Studio event log (View → Tool Windows → Event Log)
2. Review the Build output panel for specific error messages
3. Search the error message on Stack Overflow
4. Consult the official Android documentation

---

*Created for HeroQuest Tracker Android App - Rev 3*
*Author: Corrupt Sintax (dj.sintax@gmail.com)*
*Developed with: Claude.ai*
