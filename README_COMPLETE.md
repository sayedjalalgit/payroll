# Complete Payroll Generator System

A full-featured, production-ready payroll management system with interactive form input, PDF generation, and REST API endpoints.

## 🎯 Overview

This is a **complete payroll generator application** that allows you to:
- ✅ Input employee and company data through an intuitive form interface
- ✅ Auto-calculate earnings and deductions
- ✅ Generate professional Zoho-style payslips
- ✅ Download payslips as PDF
- ✅ Manage employees via REST API
- ✅ Store and retrieve payroll records

## 🌟 Key Features

### 1. Interactive Form Interface
- **Tabbed Navigation**: Company Info, Employee Details, Earnings, Deductions
- **Real-time Calculations**: Gross earnings, total deductions, net payable
- **Auto-calculation Functions**: 
  - House Rent Allowance (50% of basic)
  - Provident Fund (15% of basic)
- **Input Validation**: Required field checking
- **Responsive Design**: Works on desktop, tablet, and mobile

### 2. Professional Payslip Generation
- **Zoho-style Format**: Clean, structured, professional layout
- **Bangladeshi Taka (৳)**: Proper currency symbol rendering
- **Number to Words**: Automatic conversion of amounts to text
- **Dynamic Content**: All fields populated from form input
- **Print-ready**: Optimized for PDF export

### 3. PDF Download
- **High Quality**: 2x scale for crisp output
- **Automatic Naming**: `Payslip_[EmpID]_[Period].pdf`
- **One-click Export**: Simple button to download

### 4. REST API Endpoints
- **Generate Payroll**: `POST /api/payroll/generate`
- **Get Payroll**: `GET /api/payroll/generate?employeeId=xxx`
- **Employee Management**: Full CRUD operations
- **JSON Responses**: Standardized API responses

## 📦 Project Structure

```
payroll-generator-system/
├── app/
│   ├── page.js                      # Main application page
│   ├── layout.js                    # Root layout
│   ├── globals.css                  # Global styles
│   └── api/
│       ├── payroll/
│       │   └── generate/
│       │       └── route.js         # Payroll generation API
│       └── employees/
│           └── route.js             # Employee management API
│
├── components/
│   └── PayrollGeneratorApp.jsx     # Main application component
│
├── package.json                     # Dependencies
├── next.config.js                   # Next.js config
├── tailwind.config.js               # Tailwind config
└── postcss.config.js                # PostCSS config
```

## 🚀 Quick Start

### Installation

```bash
# 1. Extract the project files
cd payroll-generator-system

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Open in browser
# Navigate to http://localhost:3000
```

### First Time Use

1. **Fill Company Information**:
   - Company name, address, phone, email
   - Pre-filled with default values (customizable)

2. **Enter Employee Details**:
   - Employee name and ID (required)
   - Designation, department
   - Pay period, pay date
   - Working days information

3. **Input Earnings**:
   - Basic salary
   - House rent allowance (auto-calculate available)
   - Medical, conveyance, special allowances

4. **Input Deductions**:
   - Income tax
   - Provident fund (auto-calculate available)
   - Professional tax
   - Other deductions

5. **Generate & Download**:
   - Click "Generate Payslip"
   - Review the generated payslip
   - Click "Download PDF" to save

## 📋 Detailed Usage Guide

### Form Fields Explained

#### Company Information Tab
| Field | Required | Description | Example |
|-------|----------|-------------|---------|
| Company Name | Yes | Your organization name | COSMOAI Technologies Ltd |
| Company Email | No | HR contact email | hr@cosmoai.com.bd |
| Company Address | No | Full business address | House 45, Road 12, Dhaka |
| Phone Number | No | Contact number | +880 1712-345678 |

#### Employee Details Tab
| Field | Required | Description | Example |
|-------|----------|-------------|---------|
| Employee Name | Yes | Full name | Md Hossain |
| Employee ID | Yes | Unique identifier | EMP-001 |
| Designation | No | Job title | Software Engineer |
| Department | No | Department name | Engineering |
| Pay Period | No | Month/Year | January 2026 |
| Pay Date | No | Payment date | 2026-01-31 |
| Total Days | No | Days in month | 30 |
| Paid Days | No | Days worked | 28 |
| LOP Days | No | Unpaid leave days | 2 |

#### Earnings Tab
| Field | Description | Auto-Calculate |
|-------|-------------|----------------|
| Basic Salary | Base salary amount | - |
| House Rent Allowance | Housing allowance | 50% of Basic |
| Medical Allowance | Medical benefits | - |
| Conveyance | Transport allowance | - |
| Special Allowance | Additional benefits | - |

#### Deductions Tab
| Field | Description | Auto-Calculate |
|-------|-------------|----------------|
| Income Tax | Tax deduction | - |
| Provident Fund | Retirement savings | 15% of Basic |
| Professional Tax | Professional levy | - |
| Other Deductions | Miscellaneous | - |

### Auto-Calculate Features

**House Rent Allowance (HRA)**:
```
HRA = Basic Salary × 50%
Example: ₹30,000 × 0.50 = ₹15,000
```

**Provident Fund (PF)**:
```
PF = Basic Salary × 15%
Example: ₹30,000 × 0.15 = ₹4,500
```

### Calculations

**Gross Earnings**:
```
Gross = Basic + HRA + Medical + Conveyance + Special Allowance
```

**Total Deductions**:
```
Deductions = Income Tax + PF + Professional Tax + Other
```

**Net Payable**:
```
Net Payable = Gross Earnings - Total Deductions
```

## 🔌 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### 1. Generate Payroll

**POST** `/api/payroll/generate`

Generate a new payroll record.

**Request Body**:
```json
{
  "companyName": "COSMOAI Technologies Ltd",
  "companyAddress": "House 45, Road 12, Dhaka",
  "companyPhone": "+880 1712-345678",
  "companyEmail": "hr@cosmoai.com.bd",
  "employeeName": "Md Hossain",
  "employeeId": "EMP-001",
  "designation": "Software Engineer",
  "department": "Engineering",
  "payPeriod": "January 2026",
  "payDate": "2026-01-31",
  "paidDays": 30,
  "lopDays": 0,
  "totalDays": 30,
  "basic": 30000,
  "houseRent": 15000,
  "medical": 2000,
  "conveyance": 1500,
  "specialAllowance": 3000,
  "incomeTax": 5000,
  "providentFund": 4500,
  "professionalTax": 200,
  "otherDeductions": 0
}
```

**Response**:
```json
{
  "success": true,
  "message": "Payroll generated successfully",
  "data": {
    "id": "PAY-EMP-001-1234567890",
    "timestamp": "2026-02-04T10:30:00.000Z",
    "company": { ... },
    "employee": { ... },
    "earnings": {
      "basic": 30000,
      "houseRent": 15000,
      "medical": 2000,
      "conveyance": 1500,
      "specialAllowance": 3000,
      "gross": 51500
    },
    "deductions": {
      "incomeTax": 5000,
      "providentFund": 4500,
      "professionalTax": 200,
      "other": 0,
      "total": 9700
    },
    "netPayable": 41800
  }
}
```

#### 2. Get Payroll

**GET** `/api/payroll/generate?employeeId=EMP-001`

Retrieve payroll records.

**Response**:
```json
{
  "success": true,
  "message": "Payroll retrieved successfully",
  "data": { ... }
}
```

#### 3. Get All Employees

**GET** `/api/employees`

Get all active employees.

**Response**:
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": "EMP-001",
      "name": "Md Hossain",
      "designation": "Senior Software Engineer",
      "department": "Engineering",
      "salary": { ... },
      "deductions": { ... },
      "active": true
    }
  ]
}
```

#### 4. Get Single Employee

**GET** `/api/employees?id=EMP-001`

Get specific employee details.

#### 5. Create Employee

**POST** `/api/employees`

Create a new employee record.

**Request Body**:
```json
{
  "id": "EMP-003",
  "name": "John Doe",
  "designation": "Developer",
  "department": "IT",
  "basic": 25000,
  "houseRent": 12500,
  "medical": 1500,
  "conveyance": 1000,
  "specialAllowance": 2000,
  "incomeTax": 3000,
  "providentFund": 3750,
  "professionalTax": 200
}
```

#### 6. Update Employee

**PUT** `/api/employees`

Update existing employee.

#### 7. Delete Employee

**DELETE** `/api/employees?id=EMP-001`

Soft delete (deactivate) employee.

### Error Responses

**400 Bad Request**:
```json
{
  "success": false,
  "error": "Employee Name and Employee ID are required"
}
```

**404 Not Found**:
```json
{
  "success": false,
  "error": "Employee not found"
}
```

**500 Internal Server Error**:
```json
{
  "success": false,
  "error": "Internal server error"
}
```

## 🧪 Testing the API

### Using cURL

**Generate Payroll**:
```bash
curl -X POST http://localhost:3000/api/payroll/generate \
  -H "Content-Type: application/json" \
  -d '{
    "employeeName": "Test User",
    "employeeId": "EMP-TEST",
    "basic": 30000,
    "houseRent": 15000
  }'
```

**Get All Employees**:
```bash
curl http://localhost:3000/api/employees
```

**Create Employee**:
```bash
curl -X POST http://localhost:3000/api/employees \
  -H "Content-Type: application/json" \
  -d '{
    "id": "EMP-004",
    "name": "Jane Smith",
    "basic": 28000
  }'
```

### Using Postman

1. Import the API collection
2. Set base URL to `http://localhost:3000`
3. Test each endpoint with sample data

### Using JavaScript/Fetch

```javascript
// Generate payroll
const response = await fetch('/api/payroll/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    employeeName: 'John Doe',
    employeeId: 'EMP-001',
    basic: 30000,
    // ... other fields
  })
});

const result = await response.json();
console.log(result);
```

## 🗄️ Database Integration

### Option 1: PostgreSQL with Prisma

**Install Prisma**:
```bash
npm install @prisma/client
npm install -D prisma
npx prisma init
```

**Schema** (`prisma/schema.prisma`):
```prisma
model Employee {
  id          String   @id @default(cuid())
  employeeId  String   @unique
  name        String
  designation String?
  department  String?
  basic       Decimal
  houseRent   Decimal
  medical     Decimal
  createdAt   DateTime @default(now())
  payrolls    Payroll[]
}

model Payroll {
  id              String   @id @default(cuid())
  employeeId      String
  employee        Employee @relation(fields: [employeeId], references: [employeeId])
  payPeriod       String
  payDate         DateTime
  grossEarnings   Decimal
  totalDeductions Decimal
  netPayable      Decimal
  createdAt       DateTime @default(now())
}
```

**Update API Route**:
```javascript
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function POST(request) {
  const data = await request.json();
  
  const payroll = await prisma.payroll.create({
    data: {
      employee: { connect: { employeeId: data.employeeId } },
      payPeriod: data.payPeriod,
      // ... other fields
    }
  });
  
  return NextResponse.json({ success: true, data: payroll });
}
```

### Option 2: MongoDB

**Install MongoDB Driver**:
```bash
npm install mongodb
```

**Connection** (`lib/mongodb.js`):
```javascript
import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db('payroll');

export { db };
```

**Update API**:
```javascript
import { db } from '@/lib/mongodb';

export async function POST(request) {
  const data = await request.json();
  
  const result = await db.collection('payrolls').insertOne({
    ...data,
    createdAt: new Date()
  });
  
  return NextResponse.json({ success: true, data: result });
}
```

### Option 3: Firebase

**Install Firebase**:
```bash
npm install firebase firebase-admin
```

**Integration example available in EXAMPLE_API.js**

## 🎨 Customization

### Changing Colors

Edit `components/PayrollGeneratorApp.jsx`:

```javascript
// Header gradient
className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600"

// Earnings section
className="border-b-2 border-blue-500"

// Deductions section
className="border-b-2 border-orange-500"
```

### Adding New Fields

1. **Add to form state**:
```javascript
const [formData, setFormData] = useState({
  // ... existing fields
  bonus: 0,
  overtime: 0
});
```

2. **Add input field**:
```javascript
<input
  type="number"
  name="bonus"
  value={formData.bonus}
  onChange={handleNumberChange}
  className="..."
/>
```

3. **Update calculations**:
```javascript
const grossEarnings = 
  parseFloat(formData.basic || 0) + 
  parseFloat(formData.bonus || 0) +
  // ... other fields
```

4. **Add to payslip**:
```javascript
<EarningRow label="Bonus" amount={formData.bonus} />
```

### Changing Company Logo

Add logo image to `public/logo.png` and update header:

```javascript
<div className="flex items-center gap-4">
  <img src="/logo.png" alt="Logo" className="h-12" />
  <h1>{formData.companyName}</h1>
</div>
```

## 📱 Responsive Design

The application is fully responsive:
- **Desktop**: Full tabbed interface
- **Tablet**: Optimized two-column layout
- **Mobile**: Single column, touch-friendly

Test responsiveness:
1. Press F12 in browser
2. Click device toolbar icon
3. Select different device sizes

## 🔒 Security Considerations

### For Production Deployment:

1. **Environment Variables**:
```env
DATABASE_URL="your-database-url"
NEXTAUTH_SECRET="your-secret-key"
```

2. **Authentication**:
Install NextAuth.js:
```bash
npm install next-auth
```

3. **API Rate Limiting**:
```javascript
import rateLimit from 'express-rate-limit';
```

4. **Input Sanitization**:
```javascript
import DOMPurify from 'isomorphic-dompurify';
const clean = DOMPurify.sanitize(userInput);
```

5. **HTTPS Only** in production

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Production
vercel --prod
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t payroll-generator .
docker run -p 3000:3000 payroll-generator
```

## 📊 Features Roadmap

- [x] Interactive form input
- [x] PDF download
- [x] REST API
- [x] Auto-calculations
- [ ] Employee database
- [ ] Multi-user authentication
- [ ] Email payslip delivery
- [ ] Bulk payroll generation
- [ ] Payroll history/reports
- [ ] Analytics dashboard
- [ ] Multi-currency support
- [ ] Tax calculations
- [ ] Export to Excel

## 🐛 Troubleshooting

### Common Issues

**PDF not downloading**:
```bash
npm install jspdf html2canvas --force
```

**Taka symbol not showing**:
- Ensure browser supports Unicode
- Check font installation

**API not working**:
- Check if server is running on port 3000
- Verify API route paths
- Check browser console for errors

## 📄 License

MIT License - Free for personal and commercial use

## 🤝 Contributing

Contributions welcome! Please follow:
1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📞 Support

For issues or questions:
- Check documentation
- Review API examples
- Test with sample data

---

**Built with ❤️ using Next.js, React, and Tailwind CSS**

**Version**: 2.0.0  
**Last Updated**: February 2026
