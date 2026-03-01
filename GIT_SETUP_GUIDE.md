# 📦 Git Setup Guide for Payroll Generator Desktop App

## 🎯 Quick Setup

### Step 1: Initialize Git Repository

```bash
cd C:\Users\user\Documents\payroll_final\payroll_web

# Initialize git
git init

# Add .gitignore
# (Place the .gitignore file in your project root)

# Add all files
git add .

# First commit
git commit -m "Initial commit: Payroll Generator Desktop App v2.0.0"
```

---

## 🌐 Push to GitHub

### Option 1: Using GitHub Desktop (Easiest)

1. **Download GitHub Desktop:** https://desktop.github.com/
2. **Install and sign in** with your GitHub account
3. **Add your repository:**
   - File → Add Local Repository
   - Choose: `C:\Users\user\Documents\payroll_final\payroll_web`
4. **Publish to GitHub:**
   - Click "Publish repository"
   - Choose public or private
   - Add description: "Professional Desktop Payroll Generator with PDF Export"
   - Click "Publish"

### Option 2: Using Command Line

```bash
# 1. Create repository on GitHub.com first
# Go to: https://github.com/new
# Name: payroll-generator-desktop
# Description: Professional Desktop Payroll Generator with PDF Export
# Choose: Public or Private
# DON'T initialize with README (you already have files)

# 2. Link local repo to GitHub
git remote add origin https://github.com/YOUR_USERNAME/payroll-generator-desktop.git

# 3. Push to GitHub
git branch -M main
git push -u origin main
```

---

## 📋 What Gets Pushed to Git

### ✅ INCLUDED (Committed):
```
✅ Source code:
   - components/
   - app/
   - electron/
   - public/

✅ Configuration:
   - package.json
   - next.config.js
   - tailwind.config.js
   - postcss.config.js
   - fix-paths.js

✅ Documentation:
   - README.md
   - LICENSE (if you add one)
```

### ❌ EXCLUDED (Ignored):
```
❌ Dependencies:
   - node_modules/ (100+ MB)

❌ Build artifacts:
   - .next/
   - out/
   - dist/

❌ Electron builds:
   - *.exe files
   - *.dmg files
   - *.AppImage files

❌ IDE files:
   - .vscode/
   - .idea/

❌ Environment:
   - .env files
```

---

## 📝 Create a README.md

Create a `README.md` file in your project root:

```markdown
# 💼 Payroll Generator Desktop App

Professional desktop application for generating and managing employee payslips with PDF export functionality.

## ✨ Features

- 🖥️ **Native Desktop App** - Windows, macOS, Linux support
- 📄 **PDF Generation** - Export professional payslips
- 💾 **Local Data Storage** - All data saved on your computer
- 🎨 **Modern UI** - Beautiful, responsive interface
- ⚡ **Offline First** - No internet required
- 🔒 **Secure** - Your data stays on your device

## 🚀 For Users

### Download & Install

1. Download the latest installer from [Releases](https://github.com/YOUR_USERNAME/payroll-generator-desktop/releases)
2. Run the installer
3. Launch "Payroll Generator" from your desktop

### System Requirements

- **Windows:** 10 or later
- **macOS:** 10.13 or later  
- **Linux:** Ubuntu 18.04+, Fedora 32+

## 💻 For Developers

### Setup Development Environment

\`\`\`bash
# Clone repository
git clone https://github.com/YOUR_USERNAME/payroll-generator-desktop.git
cd payroll-generator-desktop

# Install dependencies
npm install

# Run in development mode
npm run electron:dev
\`\`\`

### Build for Production

\`\`\`bash
# Windows
npm run electron:build:win

# macOS
npm run electron:build:mac

# Linux
npm run electron:build:linux
\`\`\`

### Tech Stack

- **Frontend:** Next.js 14, React 18, Tailwind CSS
- **Desktop:** Electron 28
- **PDF Generation:** jsPDF, html2canvas
- **Data Storage:** electron-store

### Project Structure

\`\`\`
payroll-generator-desktop/
├── app/              # Next.js app directory
├── components/       # React components
├── electron/         # Electron main process
├── public/           # Static assets
├── out/              # Built Next.js files (generated)
├── dist/             # Electron builds (generated)
└── package.json      # Dependencies & scripts
\`\`\`

## 📖 Usage

1. **Company Info Tab:** Enter your company details
2. **Employee Details Tab:** Add employee information
3. **Earnings Tab:** Set salary components
4. **Deductions Tab:** Configure deductions
5. **Generate Payslip:** Creates formatted payslip
6. **Download PDF:** Save to your computer

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start Next.js dev server
- `npm run electron:dev` - Run desktop app in dev mode
- `npm run electron:build:win` - Build Windows installer
- `npm run build` - Build Next.js for production
- `npm run lint` - Run ESLint

### Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with Next.js and Electron
- UI styled with Tailwind CSS
- PDF generation powered by jsPDF

## 📧 Contact

**COSMOAI Technologies**  
Email: hr@cosmoai.com.bd

---

Made with ❤️ by COSMOAI Technologies
\`\`\`

---

## 🔄 Daily Git Workflow

### Making Changes

\`\`\`bash
# Check status
git status

# Add changed files
git add .

# Commit with message
git commit -m "Added new feature: automatic tax calculation"

# Push to GitHub
git push
\`\`\`

### Good Commit Messages

✅ **Good:**
- "Added PDF download functionality"
- "Fixed CSS loading issue in production build"
- "Updated company info form validation"
- "Improved payslip layout design"

❌ **Bad:**
- "fixed stuff"
- "updates"
- "asdf"
- "commit"

---

## 🏷️ Creating Releases

### Option 1: GitHub Web Interface

1. Go to your GitHub repository
2. Click "Releases" → "Create a new release"
3. Tag version: `v2.0.0`
4. Release title: `Payroll Generator v2.0.0`
5. Description:
   \`\`\`markdown
   ## What's New
   - Initial release
   - Full desktop application
   - PDF export functionality
   - Local data storage
   
   ## Download
   - Windows: PayrollGenerator-Setup-2.0.0.exe
   - macOS: PayrollGenerator-2.0.0.dmg
   - Linux: PayrollGenerator-2.0.0.AppImage
   \`\`\`
6. **Upload installer files** from `dist/` folder
7. Click "Publish release"

### Option 2: Command Line

\`\`\`bash
# Create and push tag
git tag -a v2.0.0 -m "Release version 2.0.0"
git push origin v2.0.0

# Then upload files manually on GitHub
\`\`\`

---

## 🌳 Branching Strategy

### Simple Project (Recommended for Solo Developer)

\`\`\`
main (production-ready code)
\`\`\`

Just work on `main` branch, commit regularly.

### Team Project

\`\`\`
main (production)
  ↓
develop (development)
  ↓
feature/new-feature (feature branches)
\`\`\`

\`\`\`bash
# Create feature branch
git checkout -b feature/pdf-improvements

# Work on feature...
git add .
git commit -m "Improved PDF generation quality"

# Merge back to main
git checkout main
git merge feature/pdf-improvements
git push
\`\`\`

---

## 🔐 Private vs Public Repository

### Make Public If:
✅ You want to share with others
✅ Open source contribution
✅ Portfolio project
✅ Free hosting on GitHub Pages

### Make Private If:
❌ Contains sensitive data
❌ Company proprietary code
❌ Not ready for public release
❌ Contains API keys (though these should be in .env anyway!)

**Note:** Your current setup has no sensitive data, so public is fine!

---

## 📦 What to Include in Repository

### ✅ DO Include:
- Source code
- Configuration files
- Documentation
- License file
- .gitignore
- README.md
- package.json (dependency list)

### ❌ DON'T Include:
- `node_modules/` (too large, install with `npm install`)
- Build artifacts (`dist/`, `.next/`)
- IDE settings (`.vscode/`)
- `.env` files (sensitive data)
- Large binary files (installers go in Releases)

---

## 🎯 Best Practices

### 1. Commit Often
\`\`\`bash
# After each feature/fix
git add .
git commit -m "Clear description of changes"
\`\`\`

### 2. Write Clear Messages
\`\`\`bash
# Good format:
git commit -m "Added automatic HRA calculation feature"

# Even better (multi-line):
git commit -m "Added automatic HRA calculation
- HRA now auto-calculates as 50% of basic salary
- Added 'Auto Calculate' button for user convenience
- Updated form validation"
\`\`\`

### 3. Pull Before Push (If working with team)
\`\`\`bash
git pull origin main
git push origin main
\`\`\`

### 4. Use Tags for Versions
\`\`\`bash
git tag -a v2.0.0 -m "Version 2.0.0 - Initial Release"
git tag -a v2.0.1 -m "Version 2.0.1 - Bug Fixes"
git push --tags
\`\`\`

### 5. Keep .gitignore Updated
Add patterns for files you don't want to track.

---

## 🚀 Quick Start Checklist

- [ ] Install Git: https://git-scm.com/downloads
- [ ] Create GitHub account: https://github.com/signup
- [ ] Add `.gitignore` to project root
- [ ] Initialize repo: `git init`
- [ ] First commit: `git commit -m "Initial commit"`
- [ ] Create GitHub repository
- [ ] Link and push: `git remote add origin <url>`
- [ ] Create README.md with project info
- [ ] Push code: `git push -u origin main`
- [ ] Create first release with installer files

---

## 📚 Useful Git Commands

\`\`\`bash
# Status
git status                    # Check what changed
git log                       # View commit history
git log --oneline            # Compact commit history

# Undo
git reset HEAD~1             # Undo last commit (keep changes)
git checkout -- file.txt     # Discard changes to file
git restore file.txt         # Restore file to last commit

# Branches
git branch                   # List branches
git branch feature-name      # Create branch
git checkout feature-name    # Switch to branch
git checkout -b feature-name # Create and switch

# Remote
git remote -v               # Show remote URLs
git pull                    # Get latest changes
git push                    # Send changes to GitHub

# Tags
git tag                     # List tags
git tag v1.0.0             # Create tag
git push --tags            # Push tags to GitHub
\`\`\`

---

## 🆘 Common Issues

### Issue: "Large files warning"

**Solution:** Make sure `.gitignore` includes:
\`\`\`
node_modules/
dist/
\`\`\`

### Issue: "Updates were rejected"

**Solution:**
\`\`\`bash
git pull origin main
# Resolve conflicts if any
git push origin main
\`\`\`

### Issue: "Repository not found"

**Solution:** Check remote URL:
\`\`\`bash
git remote -v
# Update if wrong:
git remote set-url origin https://github.com/USERNAME/REPO.git
\`\`\`

---

## 🎉 You're Ready!

Now you can:
- ✅ Version control your code
- ✅ Share your project on GitHub
- ✅ Collaborate with others
- ✅ Track changes over time
- ✅ Create releases for users
- ✅ Showcase your work

**Happy coding!** 🚀
\`\`\`
