#!/bin/bash

# Electron Setup Script for Payroll Generator
# This script converts the Next.js app to an Electron desktop application

echo "=============================================="
echo "  Payroll Generator - Electron Setup"
echo "=============================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed!${NC}"
    echo "Please install Node.js 18+ from: https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✅ Node.js found: $(node -v)${NC}"
echo ""

# Step 1: Backup current files
echo "📦 Step 1: Backing up current configuration..."
if [ -f "package.json" ]; then
    cp package.json package.json.backup
    echo -e "${GREEN}✅ Backed up package.json${NC}"
fi

if [ -f "next.config.js" ]; then
    cp next.config.js next.config.js.backup
    echo -e "${GREEN}✅ Backed up next.config.js${NC}"
fi
echo ""

# Step 2: Replace configuration files
echo "🔧 Step 2: Installing Electron configuration..."

if [ -f "package-electron.json" ]; then
    cp package-electron.json package.json
    echo -e "${GREEN}✅ Updated package.json for Electron${NC}"
else
    echo -e "${YELLOW}⚠️  package-electron.json not found${NC}"
fi

if [ -f "next.config.electron.js" ]; then
    cp next.config.electron.js next.config.js
    echo -e "${GREEN}✅ Updated next.config.js for Electron${NC}"
else
    echo -e "${YELLOW}⚠️  next.config.electron.js not found${NC}"
fi
echo ""

# Step 3: Create necessary directories
echo "📁 Step 3: Creating required directories..."
mkdir -p electron
mkdir -p build
mkdir -p build/icons
echo -e "${GREEN}✅ Directories created${NC}"
echo ""

# Step 4: Install dependencies
echo "📦 Step 4: Installing dependencies..."
echo "This may take several minutes..."
echo ""

npm install --legacy-peer-deps

if [ $? -eq 0 ]; then
    echo ""
    echo -e "${GREEN}✅ Dependencies installed successfully!${NC}"
else
    echo ""
    echo -e "${RED}❌ Failed to install dependencies${NC}"
    echo "Try running: npm install --legacy-peer-deps --force"
    exit 1
fi
echo ""

# Step 5: Create placeholder icons
echo "🎨 Step 5: Icon setup..."
echo ""
echo -e "${YELLOW}⚠️  IMPORTANT: You need to create application icons!${NC}"
echo ""
echo "Required icons:"
echo "  1. build/icon.ico (Windows) - 256x256 pixels"
echo "  2. build/icon.icns (macOS) - Multiple sizes"
echo "  3. build/icons/*.png (Linux) - 16x16 to 512x512"
echo ""
echo "You can create these later before building the final app."
echo ""

# Create a simple reminder file
cat > build/ICONS_NEEDED.txt << 'EOF'
Icon Requirements for Building Desktop App
===========================================

Before running the build command, you need to create:

Windows:
  - build/icon.ico (256x256 pixels, .ico format)

macOS:
  - build/icon.icns (multiple sizes, .icns format)

Linux:
  - build/icons/16x16.png
  - build/icons/32x32.png
  - build/icons/48x48.png
  - build/icons/64x64.png
  - build/icons/128x128.png
  - build/icons/256x256.png
  - build/icons/512x512.png

Tools to create icons:
  - icon-gen: npm install -g icon-gen
  - Online: https://iconverticons.com/online/

Quick icon generation:
  1. Create a 1024x1024 PNG logo
  2. Use icon-gen or online tool to convert to all formats
EOF

echo -e "${GREEN}✅ Created icon requirements file in build/ICONS_NEEDED.txt${NC}"
echo ""

# Step 6: Verify electron files exist
echo "🔍 Step 6: Verifying Electron files..."
if [ ! -f "electron/main.js" ]; then
    echo -e "${RED}❌ electron/main.js not found${NC}"
    echo "Please ensure all Electron files are in the project directory."
    exit 1
fi

if [ ! -f "electron/preload.js" ]; then
    echo -e "${RED}❌ electron/preload.js not found${NC}"
    echo "Please ensure all Electron files are in the project directory."
    exit 1
fi

echo -e "${GREEN}✅ All Electron files present${NC}"
echo ""

# Step 7: Setup complete
echo "=============================================="
echo "  ✅ Setup Complete!"
echo "=============================================="
echo ""
echo "Next steps:"
echo ""
echo "1. Development Mode:"
echo "   npm run electron:dev"
echo "   (This will open your app in a desktop window)"
echo ""
echo "2. Create Icons (before building):"
echo "   - Read: build/ICONS_NEEDED.txt"
echo "   - Create icons for your platform"
echo ""
echo "3. Build Desktop App:"
echo "   - Windows: npm run electron:build:win"
echo "   - macOS:   npm run electron:build:mac"
echo "   - Linux:   npm run electron:build:linux"
echo ""
echo "4. Output Location:"
echo "   - Built apps will be in the 'dist' folder"
echo ""
echo "For detailed instructions, see ELECTRON_GUIDE.md"
echo ""
echo "Happy building! 🚀"
echo ""
