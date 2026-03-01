# 🚀 Quick Setup Guide - Complete Payroll Generator

## What You Get

✅ **Interactive Web Application** - Form-based payroll input  
✅ **Professional Payslip Generator** - Zoho-style format  
✅ **PDF Download** - One-click export  
✅ **REST API** - Full backend endpoints  
✅ **Employee Management** - CRUD operations  

---

## ⚡ Super Quick Start (3 Steps)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open Browser
Navigate to: **http://localhost:3000**

**That's it!** You're ready to generate payslips! 🎉

---

## 📝 How to Use the Application

### Method 1: Using the Web Interface (Recommended)

1. **Open** http://localhost:3000 in your browser

2. **Fill in Company Information**:
   - Already pre-filled with sample data
   - Customize as needed

3. **Enter Employee Details**:
   - Click "Employee Details" tab
   - Enter name and ID (required)
   - Add designation, department, pay period

4. **Input Earnings**:
   - Click "Earnings" tab
   - Enter basic salary
   - Use auto-calculate for HRA (50% of basic)
   - Add other allowances

5. **Input Deductions**:
   - Click "Deductions" tab
   - Enter tax amounts
   - Use auto-calculate for PF (15% of basic)

6. **Generate Payslip**:
   - Click "Generate Payslip" button
   - Review the generated payslip
   - Click "Download PDF" to save

### Method 2: Using the API

**Generate Payroll via API**:
```bash
curl -X POST http://localhost:3000/api/payroll/generate \
  -H "Content-Type: application/json" \
  -d '{
    "employeeName": "John Doe",
    "employeeId": "EMP-001",
    "basic": 30000,
    "houseRent": 15000,
    "incomeTax": 5000,
    "providentFund": 4500
  }'
```

**Get All Employees**:
```bash
curl http://localhost:3000/api/employees
```

---

## 🧪 Test with Sample Data

Copy and paste this into the form:

**Employee Details**:
- Name: Md Hossain
- ID: EMP-001
- Designation: Software Engineer
- Department: Engineering
- Pay Period: January 2026
- Pay Date: 2026-01-31

**Earnings**:
- Basic: 30000
- HRA: 15000 (or use auto-calculate)
- Medical: 2000
- Conveyance: 1500
- Special: 3000

**Deductions**:
- Income Tax: 5000
- PF: 4500 (or use auto-calculate)
- Professional Tax: 200

Click **Generate Payslip** → Then **Download PDF**

---

**Built with ❤️ - Ready to use in 3 minutes!**
