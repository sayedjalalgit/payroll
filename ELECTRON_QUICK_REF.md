# 🚀 Electron Quick Reference Card

## Setup (One-Time)

```bash
# Automated setup (Recommended)
./setup-electron.sh          # Linux/Mac
setup-electron.bat           # Windows

# Manual setup
cp package-electron.json package.json
cp next.config.electron.js next.config.js
npm install --legacy-peer-deps
```

---

## Development Commands

```bash
# Run in development (opens desktop window)
npm run electron:dev

# Run Next.js only (browser)
npm run dev

# Run Electron only (after Next.js is running)
npm run electron
```

---

## Build Commands

### Windows (.exe)
```bash
npm run electron:build:win
```
**Output:** `dist/PayrollGenerator-Setup-2.0.0.exe` (150-200MB)

### macOS (.app, .dmg)
```bash
npm run electron:build:mac
```
**Output:** `dist/PayrollGenerator-2.0.0.dmg`

### Linux (.AppImage, .deb)
```bash
npm run electron:build:linux
```
**Output:** 
- `dist/PayrollGenerator-2.0.0.AppImage`
- `dist/PayrollGenerator-2.0.0.deb`

### All Platforms
```bash
npm run electron:build
```

---

## File Structure

```
your-project/
├── electron/
│   ├── main.js              # Main process
│   └── preload.js           # Security layer
├── build/
│   ├── icon.ico             # Windows icon
│   ├── icon.icns            # macOS icon
│   └── icons/               # Linux icons
├── package.json             # Electron config
├── next.config.js           # Static export
└── dist/                    # Built apps (after build)
```

---

## Required Icons

### Windows
- `build/icon.ico` (256x256 pixels)

### macOS
- `build/icon.icns` (multiple sizes)

### Linux
- `build/icons/16x16.png`
- `build/icons/32x32.png`
- `build/icons/48x48.png`
- `build/icons/64x64.png`
- `build/icons/128x128.png`
- `build/icons/256x256.png`
- `build/icons/512x512.png`

**Create icons:** Use https://iconverticons.com/online/

---

## Common Issues

### White screen on startup
```bash
# Ensure static export exists
npm run export

# Check out/ folder exists
ls -la out/

# Rebuild
npm run electron:build
```

### Dependencies error
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Icons not showing
```bash
# Verify icons exist
ls -la build/

# Rebuild with icons
npm run electron:build
```

---

## Testing Checklist

Before building final app:

- [ ] Icons created for target platform
- [ ] Tested in development mode (`npm run electron:dev`)
- [ ] All features working
- [ ] Data saves correctly
- [ ] PDF download works
- [ ] Form validation works
- [ ] Clean build completes without errors

---

## Distribution

### Windows
1. Build: `npm run electron:build:win`
2. Find: `dist/PayrollGenerator-Setup-2.0.0.exe`
3. Distribute: Send .exe file to users
4. Install: Users double-click to install

### macOS
1. Build: `npm run electron:build:mac`
2. Find: `dist/PayrollGenerator-2.0.0.dmg`
3. Distribute: Send .dmg file to users
4. Install: Users drag to Applications folder

### Linux
1. Build: `npm run electron:build:linux`
2. Find: `dist/PayrollGenerator-2.0.0.AppImage`
3. Distribute: Send AppImage to users
4. Install: Make executable and run

---

## Keyboard Shortcuts

Default shortcuts in desktop app:

- **Ctrl/Cmd + N** - New Payslip
- **Ctrl/Cmd + Q** - Quit
- **Ctrl/Cmd + R** - Reload
- **Ctrl/Cmd + Shift + I** - DevTools (development)
- **F11** - Fullscreen

---

## File Sizes

| Platform | Size | Reason |
|----------|------|--------|
| Windows | 150-200 MB | Includes Chromium |
| macOS | 150-200 MB | Includes Chromium |
| Linux | 150-200 MB | Includes Chromium |

*Size includes entire Chromium browser engine*

---

## Environment Check

```bash
# Check Node.js version
node -v        # Should be 18+

# Check npm version
npm -v         # Should be 9+

# Check Electron
npm list electron

# Check build tools
npm list electron-builder
```

---

## Useful Commands

```bash
# Export Next.js static files
npm run export

# Pack without distributing
npm run pack

# Clean build
rm -rf dist out .next node_modules
npm install --legacy-peer-deps
npm run electron:build

# Check app size
du -sh dist/*
```

---

## Documentation

- **Full Guide:** `ELECTRON_GUIDE.md`
- **Setup Instructions:** Run `setup-electron.sh` or `setup-electron.bat`
- **Icon Requirements:** `build/ICONS_NEEDED.txt`
- **Electron Docs:** https://www.electronjs.org/docs

---

## Support

**Common Questions:**

Q: Can I use API routes?
A: No, static export doesn't support API routes. Use client-side logic instead.

Q: How do I update the app?
A: Implement auto-updater or users download new version.

Q: Can I make it smaller?
A: Use asar compression, remove unused dependencies.

Q: Do I need code signing?
A: Optional but recommended for macOS/Windows distribution.

---

## Quick Start Recap

1. **Setup:** `./setup-electron.sh`
2. **Test:** `npm run electron:dev`
3. **Create Icons:** See `build/ICONS_NEEDED.txt`
4. **Build:** `npm run electron:build:win` (or mac/linux)
5. **Distribute:** Share file from `dist/` folder

**Done! Your web app is now a desktop application! 🎉**

---

**Version:** 2.0.0  
**Updated:** February 2026
