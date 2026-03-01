# 💼 Payroll Generator Desktop App

Professional desktop application for generating and managing employee payslips with PDF export functionality.

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey.svg)

## ✨ Features

- 🖥️ **Native Desktop App** - Built with Electron for Windows, macOS, and Linux
- 📄 **PDF Generation** - Export professional payslips with one click
- 💾 **Local Data Storage** - All data saved securely on your computer
- 🎨 **Modern UI** - Beautiful, responsive interface built with Next.js and Tailwind CSS
- ⚡ **Offline First** - No internet connection required
- 🔒 **Secure** - Your sensitive payroll data never leaves your device
- 📊 **Auto-calculations** - Automatic HRA and PF calculations

## 🚀 For Users

### Download & Install

Download the latest installer for your platform:
- **Windows:** `PayrollGenerator-Setup-2.0.0.exe`
- **macOS:** `PayrollGenerator-2.0.0.dmg`
- **Linux:** `PayrollGenerator-2.0.0.AppImage`

### System Requirements

- **Windows:** Windows 10 or later (64-bit)
- **macOS:** macOS 10.13 or later
- **Linux:** Ubuntu 18.04+, Fedora 32+

## 💻 For Developers

### Setup

```bash
# Clone repository
git clone https://github.com/YOUR_USERNAME/payroll-generator-desktop.git
cd payroll-generator-desktop

# Install dependencies
npm install

# Run in development mode
npm run electron:dev
```

### Build for Production

```bash
# Windows
npm run electron:build:win

# macOS
npm run electron:build:mac

# Linux
npm run electron:build:linux
```

### Tech Stack

- **Frontend:** Next.js 14, React 18, Tailwind CSS
- **Desktop:** Electron 28
- **PDF Generation:** jsPDF, html2canvas
- **Data Storage:** electron-store

## 📖 Usage

1. **Company Info Tab:** Enter your company details
2. **Employee Details Tab:** Add employee information
3. **Earnings Tab:** Set salary components (auto-calculate HRA)
4. **Deductions Tab:** Configure deductions (auto-calculate PF)
5. **Generate Payslip:** Creates formatted payslip
6. **Download PDF:** Save to your computer

## 📄 License

MIT License - see LICENSE file for details.

## 📧 Contact

**COSMOAI Technologies**  
Email: hr@cosmoai.com.bd

---

Made with ❤️ by COSMOAI Technologies
