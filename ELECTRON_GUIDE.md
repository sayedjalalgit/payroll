# 🖥️ Payroll Generator - Desktop Application Guide

## Transform Your Web App into a Native Desktop Application

This guide will help you convert the Next.js payroll generator into a standalone desktop application (.exe for Windows, .app for Mac, .AppImage for Linux) using Electron.js.

---

## 📋 Table of Contents

1. [What is Electron?](#what-is-electron)
2. [Quick Start](#quick-start)
3. [Project Setup](#project-setup)
4. [Development](#development)
5. [Building for Production](#building-for-production)
6. [Platform-Specific Builds](#platform-specific-builds)
7. [Features](#features)
8. [Troubleshooting](#troubleshooting)

---

## What is Electron?

Electron wraps your web application in a standalone desktop application that:
- ✅ Runs without a browser (no URL bar, looks like a native app)
- ✅ Has its own desktop icon
- ✅ Can be installed like any other software
- ✅ Works offline
- ✅ Has access to system features (file system, notifications, etc.)
- ✅ Saves data locally

**Your app will look and feel like Microsoft Word, Photoshop, or any other desktop software!**

---

## 🚀 Quick Start

### Step 1: Install Dependencies

```bash
# Install all dependencies including Electron
npm install

# Additional Electron dependencies
npm install --save-dev electron electron-builder electron-is-dev wait-on concurrently
npm install electron-store
```

### Step 2: Update Your Project Files

**Replace `package.json` with `package-electron.json`:**
```bash
cp package-electron.json package.json
```

**Replace `next.config.js` with `next.config.electron.js`:**
```bash
cp next.config.electron.js next.config.js
```

### Step 3: Run in Development Mode

```bash
npm run electron:dev
```

This will:
1. Start the Next.js development server
2. Wait for it to be ready
3. Launch Electron window
4. Open your app in a native window (no browser!)

### Step 4: Build for Production

#### Windows (.exe):
```bash
npm run electron:build:win
```

#### macOS (.app, .dmg):
```bash
npm run electron:build:mac
```

#### Linux (.AppImage, .deb):
```bash
npm run electron:build:linux
```

**Output:** Your installable application will be in the `dist` folder!

---

## 📂 Project Setup

### File Structure

After setup, your project should look like this:

```
payroll-generator-desktop/
├── electron/
│   ├── main.js           # Main Electron process
│   └── preload.js        # Preload script (security layer)
├── app/
│   ├── page.js           # Next.js pages
│   ├── layout.js
│   ├── globals.css
│   └── api/              # Note: API routes won't work in static export
├── components/
│   └── PayrollGeneratorApp.jsx
├── build/                # Build resources (icons)
│   ├── icon.ico         # Windows icon (256x256)
│   ├── icon.icns        # macOS icon
│   └── icons/           # Linux icons
├── public/
│   └── icon.png         # App icon
├── package.json         # Electron-enabled package.json
├── next.config.js       # Configured for static export
└── dist/                # Built applications (after build)
```

### Required Icons

Create icons for each platform:

#### Windows (icon.ico):
- Size: 256x256 pixels
- Location: `build/icon.ico`
- Format: .ico

#### macOS (icon.icns):
- Sizes: 16x16, 32x32, 64x64, 128x128, 256x256, 512x512, 1024x1024
- Location: `build/icon.icns`
- Format: .icns

#### Linux:
- Create multiple PNG files in `build/icons/`
- Sizes: 16x16, 32x32, 48x48, 64x64, 128x128, 256x256, 512x512

**Tool Recommendations:**
- **icon-gen**: `npm install -g icon-gen`
- **electron-icon-builder**: `npm install -g electron-icon-builder`

---

## 💻 Development

### Running in Development

```bash
npm run electron:dev
```

**What happens:**
1. Starts Next.js on `http://localhost:3000`
2. Electron loads this URL
3. You see your app in a native window
4. Hot reload works - changes update instantly!
5. DevTools available (Ctrl+Shift+I / Cmd+Option+I)

### Development Features

- ✅ **Hot Reload**: Changes update automatically
- ✅ **DevTools**: Full Chrome DevTools access
- ✅ **Menu Bar**: Custom application menu
- ✅ **Local Storage**: Data persists between sessions
- ✅ **File Dialogs**: Native save/open dialogs

### Key Differences from Web Version

| Feature | Web App | Desktop App |
|---------|---------|-------------|
| API Routes | ✅ Work | ❌ Don't work (static export) |
| File System | ❌ Limited | ✅ Full access |
| Local Storage | ✅ Browser | ✅ Electron Store (persistent) |
| Installation | ❌ No | ✅ Yes (exe/dmg/deb) |
| Updates | ✅ Instant | ✅ Auto-update possible |

### Important Note: API Routes

Since Electron uses static HTML export, **API routes don't work**. Instead:

1. **Use Client-Side Logic**: Move API logic to the component
2. **Use Electron IPC**: For advanced features
3. **Use Electron Store**: For data persistence

Example - Instead of API call:
```javascript
// ❌ This won't work in Electron:
fetch('/api/payroll/generate', { ... })

// ✅ Do this instead:
// Store data locally with electron-store
const payrollData = { ... };
window.electron.store.set('payrolls', payrollData);
```

---

## 🏗️ Building for Production

### Build Process Overview

```
Next.js App → Static Export → Electron Packaging → Installable App
```

### Build Commands

#### All Platforms:
```bash
npm run electron:build
```

#### Windows Only:
```bash
npm run electron:build:win
```
**Output:** `dist/PayrollGenerator-Setup-2.0.0.exe`

#### macOS Only:
```bash
npm run electron:build:mac
```
**Output:** 
- `dist/PayrollGenerator-2.0.0.dmg` (installer)
- `dist/PayrollGenerator-2.0.0-mac.zip` (portable)

#### Linux Only:
```bash
npm run electron:build:linux
```
**Output:**
- `dist/PayrollGenerator-2.0.0.AppImage` (universal)
- `dist/PayrollGenerator-2.0.0.deb` (Debian/Ubuntu)

### Build Configuration

Edit `package.json` → `build` section:

```json
{
  "build": {
    "appId": "com.yourcompany.payroll-generator",
    "productName": "Payroll Generator",
    "directories": {
      "output": "dist"
    },
    "files": [
      "out/**/*",
      "electron/**/*"
    ]
  }
}
```

---

## 🎯 Platform-Specific Builds

### Building on Windows

**Requirements:**
- Windows 7 or later
- Node.js 18+
- NSIS (auto-installed by electron-builder)

**Build Commands:**
```bash
# Standard installer
npm run electron:build:win

# Portable (no installation required)
electron-builder --win portable
```

**Output:**
- `PayrollGenerator-Setup-2.0.0.exe` (installer)
- Size: ~150-200 MB

### Building on macOS

**Requirements:**
- macOS 10.13 or later
- Xcode Command Line Tools
- Apple Developer ID (for code signing, optional)

**Build Commands:**
```bash
# DMG installer
npm run electron:build:mac

# Mac App Store
electron-builder --mac mas
```

**Output:**
- `PayrollGenerator-2.0.0.dmg` (installer)
- `PayrollGenerator-2.0.0-mac.zip` (portable)

### Building on Linux

**Requirements:**
- Any modern Linux distro
- Node.js 18+

**Build Commands:**
```bash
# All Linux formats
npm run electron:build:linux

# Specific formats
electron-builder --linux AppImage
electron-builder --linux deb
electron-builder --linux rpm
```

**Output:**
- `PayrollGenerator-2.0.0.AppImage` (universal)
- `PayrollGenerator-2.0.0.deb` (Debian/Ubuntu)
- `PayrollGenerator-2.0.0.rpm` (Fedora/RHEL)

### Cross-Platform Building

**Build for all platforms on single machine:**

❌ **Not recommended** - Each platform has specific requirements

✅ **Recommended approaches:**
1. Use CI/CD (GitHub Actions, CircleCI)
2. Use Docker containers
3. Build on each platform separately

---

## ✨ Desktop App Features

### 1. Native File Dialogs

Save PDF with system dialog:
```javascript
const result = await window.electron.savePdfDialog('payslip.pdf');
if (!result.canceled) {
  // Save to result.filePath
}
```

### 2. Persistent Data Storage

Save company info for reuse:
```javascript
// Save
await window.electron.store.set('companyInfo', {
  name: 'COSMOAI Technologies',
  address: '...'
});

// Retrieve
const company = await window.electron.store.get('companyInfo');
```

### 3. Application Menu

Custom menu with shortcuts:
- File → New Payslip (Ctrl/Cmd + N)
- File → Exit (Ctrl/Cmd + Q)
- Edit → Copy, Paste, etc.
- View → Zoom, Fullscreen
- Help → About

### 4. System Tray (Optional)

Add to `electron/main.js`:
```javascript
const { Tray } = require('electron');
const tray = new Tray('icon.png');
tray.setToolTip('Payroll Generator');
```

### 5. Auto-Updates (Optional)

Automatically check for updates:
```javascript
const { autoUpdater } = require('electron-updater');
autoUpdater.checkForUpdatesAndNotify();
```

---

## 🔧 Customization

### Change App Name

Edit `package.json`:
```json
{
  "name": "your-app-name",
  "productName": "Your App Display Name",
  "description": "Your app description"
}
```

### Change Window Size

Edit `electron/main.js`:
```javascript
mainWindow = new BrowserWindow({
  width: 1600,  // Change this
  height: 1000, // Change this
  minWidth: 1200,
  minHeight: 800
});
```

### Add Splash Screen

Create `splash.html` and show before main window:
```javascript
const splash = new BrowserWindow({
  width: 400,
  height: 300,
  transparent: true,
  frame: false
});
splash.loadFile('splash.html');
```

### Custom Protocol (Deep Links)

Register custom protocol for links like `payroll://open`:
```javascript
app.setAsDefaultProtocolClient('payroll');
```

---

## 🐛 Troubleshooting

### Issue 1: "electron: command not found"

**Solution:**
```bash
npm install electron --save-dev
# or
npm install -g electron
```

### Issue 2: Build fails with "Cannot find module"

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run electron:build
```

### Issue 3: White screen on startup

**Solutions:**
1. Check if Next.js exported correctly: `npm run export`
2. Check `out` folder exists
3. Verify `next.config.js` has `output: 'export'`
4. Check console: `mainWindow.webContents.openDevTools()`

### Issue 4: Icons not showing

**Solution:**
1. Verify icon files exist in `build/` folder
2. Check icon sizes are correct
3. Rebuild: `npm run electron:build`

### Issue 5: App is too large (>200MB)

**Solutions:**
1. Remove unnecessary dependencies
2. Use `--compression` flag
3. Enable asar packaging:
```json
"build": {
  "asar": true
}
```

### Issue 6: Code signing (macOS)

**Solution:**
```bash
# Get your certificate
security find-identity -v -p codesigning

# Sign manually
codesign --deep --force --sign "Developer ID" YourApp.app
```

---

## 📦 Distribution

### Windows

**Installer (.exe):**
- Users double-click
- Install wizard guides them
- Desktop shortcut created
- Start menu entry added

**Portable:**
- No installation
- Just run the .exe
- Good for USB drives

### macOS

**DMG Installer:**
- Users double-click .dmg
- Drag app to Applications folder
- Eject DMG
- Run from Applications

**App Store:**
- Requires Apple Developer account ($99/year)
- App review process
- Automatic updates

### Linux

**AppImage:**
- Universal format
- Just run the file
- No installation needed

**DEB Package:**
- For Debian/Ubuntu
- `sudo dpkg -i package.deb`
- Integrated with system

**Snap/Flatpak:**
- Universal packaging
- Auto-updates
- Sandboxed

---

## 🚀 Publishing

### 1. GitHub Releases

Configure auto-updates:
```json
"publish": {
  "provider": "github",
  "owner": "your-username",
  "repo": "payroll-generator"
}
```

Then:
```bash
npm run electron:build
# Upload to GitHub Releases
```

### 2. Auto-Updates

Users get automatic updates:
1. App checks for updates on startup
2. Downloads in background
3. Prompts to install
4. Restarts with new version

### 3. Analytics (Optional)

Track usage with Google Analytics:
```bash
npm install electron-google-analytics
```

---

## 📊 Comparison: Web vs Desktop

| Feature | Web App | Desktop App |
|---------|---------|-------------|
| Installation | ❌ No | ✅ Yes (.exe, .app) |
| Offline Use | ❌ Limited | ✅ Full |
| File System Access | ❌ Limited | ✅ Full |
| System Integration | ❌ Limited | ✅ Full |
| Updates | ✅ Instant | ✅ Auto-update |
| Distribution | ✅ Easy (URL) | ⚠️ Manual (download) |
| Size | ✅ Small | ❌ Large (150MB+) |
| Multi-platform | ✅ Any browser | ✅ Build per platform |

---

## 🎓 Best Practices

### 1. Security

- ✅ Use `contextIsolation: true`
- ✅ Use `nodeIntegration: false`
- ✅ Use preload scripts
- ❌ Don't disable web security

### 2. Performance

- ✅ Use production build
- ✅ Enable asar packaging
- ✅ Lazy load heavy modules
- ✅ Optimize images

### 3. User Experience

- ✅ Show splash screen
- ✅ Handle errors gracefully
- ✅ Save window state
- ✅ Add keyboard shortcuts

### 4. Updates

- ✅ Implement auto-updates
- ✅ Test updates thoroughly
- ✅ Version your builds
- ✅ Maintain changelog

---

## 📝 Complete Build Checklist

Before distributing:

- [ ] All icons created (Windows, Mac, Linux)
- [ ] App name and version updated
- [ ] Dependencies optimized
- [ ] Tests passed
- [ ] Code signed (if applicable)
- [ ] Build tested on target platform
- [ ] README included
- [ ] License file included
- [ ] Installation instructions written
- [ ] Privacy policy created (if collecting data)

---

## 🎉 Success!

You now have a professional desktop application that:
- ✅ Runs standalone (no browser needed)
- ✅ Has native look and feel
- ✅ Can be installed like regular software
- ✅ Works offline
- ✅ Saves data locally
- ✅ Has desktop icon
- ✅ Integrates with OS

**Your payroll generator is now a real desktop application!**

---

**Version:** 2.0.0  
**Last Updated:** February 2026  
**Platform Support:** Windows 7+, macOS 10.13+, Linux  
**Electron Version:** 28.x
