/**
 * API Testing Examples
 * 
 * This file contains example code for testing the Payroll Generator API
 * You can use these examples with cURL, Postman, or JavaScript
 */

// ============================================
// 1. GENERATE PAYROLL
// ============================================

// Using JavaScript Fetch API
async function generatePayroll() {
  const payrollData = {
    // Company Information
    companyName: "COSMOAI Technologies Ltd",
    companyAddress: "House 45, Road 12, Sector 7, Uttara, Dhaka-1230, Bangladesh",
    companyPhone: "+880 1712-345678",
    companyEmail: "hr@cosmoai.com.bd",
    
    // Employee Information
    employeeName: "Md Hossain",
    employeeId: "EMP-001",
    designation: "Senior Software Engineer",
    department: "Engineering",
    payPeriod: "January 2026",
    payDate: "2026-01-31",
    paidDays: 30,
    lopDays: 0,
    totalDays: 30,
    
    // Earnings
    basic: 30000,
    houseRent: 15000,
    medical: 2000,
    conveyance: 1500,
    specialAllowance: 3000,
    
    // Deductions
    incomeTax: 5000,
    providentFund: 4500,
    professionalTax: 200,
    otherDeductions: 0
  };

  try {
    const response = await fetch('http://localhost:3000/api/payroll/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payrollData)
    });

    const result = await response.json();
    console.log('Payroll Generated:', result);
    return result;
  } catch (error) {
    console.error('Error:', error);
  }
}

// Using cURL (Bash)
/*
curl -X POST http://localhost:3000/api/payroll/generate \
  -H "Content-Type: application/json" \
  -d '{
    "companyName": "COSMOAI Technologies Ltd",
    "employeeName": "Md Hossain",
    "employeeId": "EMP-001",
    "basic": 30000,
    "houseRent": 15000,
    "medical": 2000,
    "incomeTax": 5000,
    "providentFund": 4500
  }'
*/

// Using Python Requests
/*
import requests
import json

url = "http://localhost:3000/api/payroll/generate"
data = {
    "employeeName": "Md Hossain",
    "employeeId": "EMP-001",
    "basic": 30000,
    "houseRent": 15000
}

response = requests.post(url, json=data)
print(response.json())
*/


// ============================================
// 2. GET ALL EMPLOYEES
// ============================================

async function getAllEmployees() {
  try {
    const response = await fetch('http://localhost:3000/api/employees');
    const result = await response.json();
    console.log('Employees:', result);
    return result;
  } catch (error) {
    console.error('Error:', error);
  }
}

// Using cURL
/*
curl http://localhost:3000/api/employees
*/


// ============================================
// 3. GET SINGLE EMPLOYEE
// ============================================

async function getEmployee(employeeId) {
  try {
    const response = await fetch(`http://localhost:3000/api/employees?id=${employeeId}`);
    const result = await response.json();
    console.log('Employee Details:', result);
    return result;
  } catch (error) {
    console.error('Error:', error);
  }
}

// Example usage
// getEmployee('EMP-001');

// Using cURL
/*
curl http://localhost:3000/api/employees?id=EMP-001
*/


// ============================================
// 4. CREATE NEW EMPLOYEE
// ============================================

async function createEmployee() {
  const newEmployee = {
    id: "EMP-003",
    name: "Sarah Ahmed",
    designation: "UX Designer",
    department: "Design",
    basic: 28000,
    houseRent: 14000,
    medical: 1800,
    conveyance: 1200,
    specialAllowance: 2500,
    incomeTax: 4000,
    providentFund: 4200,
    professionalTax: 200
  };

  try {
    const response = await fetch('http://localhost:3000/api/employees', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newEmployee)
    });

    const result = await response.json();
    console.log('Employee Created:', result);
    return result;
  } catch (error) {
    console.error('Error:', error);
  }
}

// Using cURL
/*
curl -X POST http://localhost:3000/api/employees \
  -H "Content-Type: application/json" \
  -d '{
    "id": "EMP-003",
    "name": "Sarah Ahmed",
    "designation": "UX Designer",
    "basic": 28000,
    "houseRent": 14000
  }'
*/


// ============================================
// 5. UPDATE EMPLOYEE
// ============================================

async function updateEmployee() {
  const updatedData = {
    id: "EMP-001",
    name: "Md Hossain",
    designation: "Lead Software Engineer", // Updated
    basic: 35000, // Updated
    houseRent: 17500 // Updated
  };

  try {
    const response = await fetch('http://localhost:3000/api/employees', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedData)
    });

    const result = await response.json();
    console.log('Employee Updated:', result);
    return result;
  } catch (error) {
    console.error('Error:', error);
  }
}

// Using cURL
/*
curl -X PUT http://localhost:3000/api/employees \
  -H "Content-Type: application/json" \
  -d '{
    "id": "EMP-001",
    "designation": "Lead Software Engineer",
    "basic": 35000
  }'
*/


// ============================================
// 6. DELETE (DEACTIVATE) EMPLOYEE
// ============================================

async function deleteEmployee(employeeId) {
  try {
    const response = await fetch(`http://localhost:3000/api/employees?id=${employeeId}`, {
      method: 'DELETE'
    });

    const result = await response.json();
    console.log('Employee Deleted:', result);
    return result;
  } catch (error) {
    console.error('Error:', error);
  }
}

// Example usage
// deleteEmployee('EMP-003');

// Using cURL
/*
curl -X DELETE http://localhost:3000/api/employees?id=EMP-003
*/


// ============================================
// 7. BULK PAYROLL GENERATION
// ============================================

async function generateBulkPayroll(employees) {
  const results = [];
  
  for (const emp of employees) {
    const payrollData = {
      companyName: "COSMOAI Technologies Ltd",
      companyAddress: "House 45, Road 12, Sector 7, Uttara, Dhaka",
      employeeName: emp.name,
      employeeId: emp.id,
      designation: emp.designation,
      department: emp.department,
      payPeriod: "January 2026",
      payDate: "2026-01-31",
      paidDays: 30,
      lopDays: 0,
      ...emp.salary,
      ...emp.deductions
    };

    try {
      const response = await fetch('http://localhost:3000/api/payroll/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payrollData)
      });
      
      const result = await response.json();
      results.push(result);
    } catch (error) {
      console.error(`Error for ${emp.id}:`, error);
    }
  }
  
  return results;
}

// Example usage
/*
const employeeList = [
  {
    id: 'EMP-001',
    name: 'Md Hossain',
    designation: 'Engineer',
    department: 'Engineering',
    salary: { basic: 30000, houseRent: 15000 },
    deductions: { incomeTax: 5000, providentFund: 4500 }
  },
  {
    id: 'EMP-002',
    name: 'Ayesha Rahman',
    designation: 'Manager',
    department: 'Product',
    salary: { basic: 40000, houseRent: 20000 },
    deductions: { incomeTax: 7000, providentFund: 6000 }
  }
];

generateBulkPayroll(employeeList).then(results => {
  console.log('Bulk Generation Complete:', results);
});
*/


// ============================================
// 8. ERROR HANDLING EXAMPLE
// ============================================

async function generatePayrollWithErrorHandling() {
  try {
    const response = await fetch('http://localhost:3000/api/payroll/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        employeeName: 'Test User',
        employeeId: 'EMP-TEST',
        basic: 25000
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    
    if (!result.success) {
      console.error('API Error:', result.error);
      return null;
    }

    console.log('Success:', result.data);
    return result.data;

  } catch (error) {
    console.error('Request failed:', error);
    return null;
  }
}


// ============================================
// 9. AXIOS EXAMPLES
// ============================================

/*
// First install axios: npm install axios
import axios from 'axios';

// Generate Payroll with Axios
async function generatePayrollAxios() {
  try {
    const response = await axios.post('http://localhost:3000/api/payroll/generate', {
      employeeName: 'Md Hossain',
      employeeId: 'EMP-001',
      basic: 30000,
      houseRent: 15000
    });
    
    console.log('Success:', response.data);
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

// Get Employees with Axios
async function getEmployeesAxios() {
  try {
    const response = await axios.get('http://localhost:3000/api/employees');
    console.log('Employees:', response.data);
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}
*/


// ============================================
// 10. REACT COMPONENT INTEGRATION
// ============================================

/*
// Example React component using the API
import { useState } from 'react';

function PayrollForm() {
  const [formData, setFormData] = useState({
    employeeName: '',
    employeeId: '',
    basic: 0
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/payroll/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      
      if (result.success) {
        alert('Payroll generated successfully!');
      } else {
        alert('Error: ' + result.error);
      }
    } catch (error) {
      alert('Failed to generate payroll');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        value={formData.employeeName}
        onChange={(e) => setFormData({...formData, employeeName: e.target.value})}
        placeholder="Employee Name"
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Generating...' : 'Generate Payroll'}
      </button>
    </form>
  );
}
*/


// ============================================
// 11. POSTMAN COLLECTION (JSON)
// ============================================

/*
{
  "info": {
    "name": "Payroll Generator API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Generate Payroll",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"employeeName\": \"Md Hossain\",\n  \"employeeId\": \"EMP-001\",\n  \"basic\": 30000\n}"
        },
        "url": {
          "raw": "http://localhost:3000/api/payroll/generate",
          "protocol": "http",
          "host": ["localhost"],
          "port": "3000",
          "path": ["api", "payroll", "generate"]
        }
      }
    },
    {
      "name": "Get All Employees",
      "request": {
        "method": "GET",
        "url": {
          "raw": "http://localhost:3000/api/employees",
          "protocol": "http",
          "host": ["localhost"],
          "port": "3000",
          "path": ["api", "employees"]
        }
      }
    }
  ]
}
*/


// ============================================
// EXPORT FUNCTIONS FOR USE IN OTHER FILES
// ============================================

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    generatePayroll,
    getAllEmployees,
    getEmployee,
    createEmployee,
    updateEmployee,
    deleteEmployee,
    generateBulkPayroll,
    generatePayrollWithErrorHandling
  };
}

// For ES6 modules
export {
  generatePayroll,
  getAllEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  generateBulkPayroll,
  generatePayrollWithErrorHandling
};
