'use client';

import React, { useState, useRef, useEffect } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

// Utility function to convert numbers to words
const numberToWords = (num) => {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];

  if (num === 0) return 'Zero';

  const convert = (n) => {
    if (n < 10) return ones[n];
    if (n < 20) return teens[n - 10];
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? ' ' + ones[n % 10] : '');
    if (n < 1000) return ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' + convert(n % 100) : '');
    if (n < 100000) return convert(Math.floor(n / 1000)) + ' Thousand' + (n % 1000 ? ' ' + convert(n % 1000) : '');
    if (n < 10000000) return convert(Math.floor(n / 100000)) + ' Lakh' + (n % 100000 ? ' ' + convert(n % 100000) : '');
    return convert(Math.floor(n / 10000000)) + ' Crore' + (n % 10000000 ? ' ' + convert(n % 10000000) : '');
  };

  return 'Taka ' + convert(num) + ' Only';
};

const PayrollGeneratorApp = () => {
  const payslipRef = useRef(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [showPayslip, setShowPayslip] = useState(false);
  const [activeTab, setActiveTab] = useState('company');
  const [isElectron, setIsElectron] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    companyName: 'COSMOAI Technologies Ltd',
    companyAddress: 'House 45, Road 12, Sector 7, Uttara, Dhaka-1230, Bangladesh',
    companyPhone: '+880 1712-345678',
    companyEmail: 'hr@cosmoai.com.bd',
    employeeName: '',
    employeeId: '',
    designation: '',
    department: '',
    payPeriod: '',
    payDate: '',
    paidDays: 30,
    lopDays: 0,
    totalDays: 30,
    basic: 0,
    houseRent: 0,
    medical: 0,
    conveyance: 0,
    specialAllowance: 0,
    incomeTax: 0,
    providentFund: 0,
    professionalTax: 0,
    otherDeductions: 0
  });

  // Check if running in Electron
  useEffect(() => {
    if (typeof window !== 'undefined' && window.electron) {
      setIsElectron(true);
      loadSavedData();
      
      window.electron.onNewPayslip(() => {
        handleReset();
      });
    }
  }, []);

  // Load saved data from Electron store
  const loadSavedData = async () => {
    if (window.electron) {
      try {
        const savedCompany = await window.electron.store.get('companyInfo');
        if (savedCompany) {
          setFormData(prev => ({
            ...prev,
            ...savedCompany
          }));
        }
      } catch (error) {
        console.error('Error loading saved data:', error);
      }
    }
  };

  // Save company info for reuse
  const saveCompanyInfo = async () => {
    if (window.electron) {
      try {
        await window.electron.store.set('companyInfo', {
          companyName: formData.companyName,
          companyAddress: formData.companyAddress,
          companyPhone: formData.companyPhone,
          companyEmail: formData.companyEmail
        });
      } catch (error) {
        console.error('Error saving company info:', error);
      }
    }
  };

  // Calculate totals
  const grossEarnings = 
    parseFloat(formData.basic || 0) + 
    parseFloat(formData.houseRent || 0) + 
    parseFloat(formData.medical || 0) + 
    parseFloat(formData.conveyance || 0) + 
    parseFloat(formData.specialAllowance || 0);

  const totalDeductions = 
    parseFloat(formData.incomeTax || 0) + 
    parseFloat(formData.providentFund || 0) + 
    parseFloat(formData.professionalTax || 0) + 
    parseFloat(formData.otherDeductions || 0);

  const netPayable = grossEarnings - totalDeductions;

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNumberChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
  };

  // Auto-calculate functions
  const autoCalculateHRA = () => {
    setFormData(prev => ({
      ...prev,
      houseRent: (parseFloat(prev.basic) * 0.5) || 0
    }));
  };

  const autoCalculatePF = () => {
    setFormData(prev => ({
      ...prev,
      providentFund: (parseFloat(prev.basic) * 0.15) || 0
    }));
  };

  // Generate payslip
  const handleGeneratePayslip = async () => {
    if (!formData.employeeName || !formData.employeeId) {
      alert('Please fill in at least Employee Name and Employee ID');
      return;
    }
    
    await saveCompanyInfo();
    setShowPayslip(true);
    
    setTimeout(() => {
      document.getElementById('payslip-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Download PDF
  const downloadPDF = async () => {
    setIsDownloading(true);
    try {
      const element = payslipRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      
      const fileName = `Payslip_${formData.employeeId}_${formData.payPeriod.replace(/\s+/g, '_')}.pdf`;
      pdf.save(fileName);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  // Reset form
  const handleReset = () => {
    setFormData(prev => ({
      ...prev,
      employeeName: '',
      employeeId: '',
      designation: '',
      department: '',
      payPeriod: '',
      payDate: '',
      paidDays: 30,
      lopDays: 0,
      totalDays: 30,
      basic: 0,
      houseRent: 0,
      medical: 0,
      conveyance: 0,
      specialAllowance: 0,
      incomeTax: 0,
      providentFund: 0,
      professionalTax: 0,
      otherDeductions: 0
    }));
    setShowPayslip(false);
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-BD', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 text-white py-6 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Payroll Generator System</h1>
              <p className="text-blue-100 mt-1">
                Generate professional payslips with ease
                {isElectron && <span className="ml-2 text-xs bg-white/20 px-2 py-1 rounded">Desktop App</span>}
              </p>
            </div>
            {isElectron && (
              <div className="text-right text-sm text-blue-100">
                <p>Running as Desktop Application</p>
                <p className="text-xs">Data saved locally</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Input Form */}
        <div className="bg-white rounded-lg shadow-xl overflow-hidden mb-8">
          {/* Tabs */}
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('company')}
                className={`px-6 py-4 font-semibold text-sm transition-colors ${
                  activeTab === 'company'
                    ? 'border-b-2 border-indigo-600 text-indigo-600 bg-indigo-50'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                Company Info
              </button>
              <button
                onClick={() => setActiveTab('employee')}
                className={`px-6 py-4 font-semibold text-sm transition-colors ${
                  activeTab === 'employee'
                    ? 'border-b-2 border-indigo-600 text-indigo-600 bg-indigo-50'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                Employee Details
              </button>
              <button
                onClick={() => setActiveTab('earnings')}
                className={`px-6 py-4 font-semibold text-sm transition-colors ${
                  activeTab === 'earnings'
                    ? 'border-b-2 border-indigo-600 text-indigo-600 bg-indigo-50'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                Earnings
              </button>
              <button
                onClick={() => setActiveTab('deductions')}
                className={`px-6 py-4 font-semibold text-sm transition-colors ${
                  activeTab === 'deductions'
                    ? 'border-b-2 border-indigo-600 text-indigo-600 bg-indigo-50'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                Deductions
              </button>
            </div>
          </div>

          {/* Form Content */}
          <div className="p-8">
            {/* Company Information Tab */}
            {activeTab === 'company' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Company Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Enter company name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Company Email
                  </label>
                  <input
                    type="email"
                    name="companyEmail"
                    value={formData.companyEmail}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="hr@company.com"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Company Address
                  </label>
                  <textarea
                    name="companyAddress"
                    value={formData.companyAddress}
                    onChange={handleChange}
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Enter complete address"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="companyPhone"
                    value={formData.companyPhone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="+880 1XXX-XXXXXX"
                  />
                </div>
              </div>
            )}

            {/* Employee Information Tab */}
            {activeTab === 'employee' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Employee Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="employeeName"
                    value={formData.employeeName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Enter employee name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Employee ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="employeeId"
                    value={formData.employeeId}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="EMP-001"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Designation
                  </label>
                  <input
                    type="text"
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="e.g., Software Engineer"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Department
                  </label>
                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="e.g., Engineering"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Pay Period
                  </label>
                  <input
                    type="text"
                    name="payPeriod"
                    value={formData.payPeriod}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="e.g., January 2026"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Pay Date
                  </label>
                  <input
                    type="date"
                    name="payDate"
                    value={formData.payDate}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Total Days
                  </label>
                  <input
                    type="number"
                    name="totalDays"
                    value={formData.totalDays}
                    onChange={handleNumberChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    min="0"
                    max="31"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Paid Days
                  </label>
                  <input
                    type="number"
                    name="paidDays"
                    value={formData.paidDays}
                    onChange={handleNumberChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    min="0"
                    max="31"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    LOP Days (Loss of Pay)
                  </label>
                  <input
                    type="number"
                    name="lopDays"
                    value={formData.lopDays}
                    onChange={handleNumberChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    min="0"
                    max="31"
                  />
                </div>
              </div>
            )}

            {/* Earnings Tab */}
            {activeTab === 'earnings' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Basic Salary (৳)
                  </label>
                  <input
                    type="number"
                    name="basic"
                    value={formData.basic}
                    onChange={handleNumberChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="0.00"
                    step="0.01"
                  />
                  <button
                    onClick={autoCalculateHRA}
                    className="mt-2 text-xs text-indigo-600 hover:text-indigo-800 font-medium"
                  >
                    Auto-calculate HRA (50% of Basic)
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    House Rent Allowance (৳)
                  </label>
                  <input
                    type="number"
                    name="houseRent"
                    value={formData.houseRent}
                    onChange={handleNumberChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Medical Allowance (৳)
                  </label>
                  <input
                    type="number"
                    name="medical"
                    value={formData.medical}
                    onChange={handleNumberChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Conveyance Allowance (৳)
                  </label>
                  <input
                    type="number"
                    name="conveyance"
                    value={formData.conveyance}
                    onChange={handleNumberChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Special Allowance (৳)
                  </label>
                  <input
                    type="number"
                    name="specialAllowance"
                    value={formData.specialAllowance}
                    onChange={handleNumberChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>

                <div className="md:col-span-2 bg-green-50 border-l-4 border-green-500 p-4 rounded">
                  <p className="text-sm text-gray-600 mb-1">Gross Earnings:</p>
                  <p className="text-2xl font-bold text-green-700">
                    ৳ {formatCurrency(grossEarnings)}
                  </p>
                </div>
              </div>
            )}

            {/* Deductions Tab */}
            {activeTab === 'deductions' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Income Tax (৳)
                  </label>
                  <input
                    type="number"
                    name="incomeTax"
                    value={formData.incomeTax}
                    onChange={handleNumberChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Provident Fund (৳)
                  </label>
                  <input
                    type="number"
                    name="providentFund"
                    value={formData.providentFund}
                    onChange={handleNumberChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="0.00"
                    step="0.01"
                  />
                  <button
                    onClick={autoCalculatePF}
                    className="mt-2 text-xs text-indigo-600 hover:text-indigo-800 font-medium"
                  >
                    Auto-calculate PF (15% of Basic)
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Professional Tax (৳)
                  </label>
                  <input
                    type="number"
                    name="professionalTax"
                    value={formData.professionalTax}
                    onChange={handleNumberChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Other Deductions (৳)
                  </label>
                  <input
                    type="number"
                    name="otherDeductions"
                    value={formData.otherDeductions}
                    onChange={handleNumberChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>

                <div className="md:col-span-2 bg-red-50 border-l-4 border-red-500 p-4 rounded">
                  <p className="text-sm text-gray-600 mb-1">Total Deductions:</p>
                  <p className="text-2xl font-bold text-red-700">
                    ৳ {formatCurrency(totalDeductions)}
                  </p>
                </div>

                <div className="md:col-span-2 bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                  <p className="text-sm text-gray-600 mb-1">Net Payable:</p>
                  <p className="text-3xl font-bold text-blue-700">
                    ৳ {formatCurrency(netPayable)}
                  </p>
                  <p className="text-sm text-gray-600 mt-2 italic">
                    {numberToWords(Math.floor(netPayable))}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="bg-gray-50 px-8 py-4 border-t border-gray-200 flex justify-between">
            <button
              onClick={handleReset}
              className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
            >
              Reset Form
            </button>
            <button
              onClick={handleGeneratePayslip}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
            >
              Generate Payslip
            </button>
          </div>
        </div>

        {/* Generated Payslip */}
        {showPayslip && (
          <div id="payslip-section" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">Generated Payslip</h2>
              <button
                onClick={downloadPDF}
                disabled={isDownloading}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {isDownloading ? 'Generating PDF...' : 'Download PDF'}
              </button>
            </div>

            <div ref={payslipRef} className="bg-white shadow-2xl rounded-lg overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 text-white px-8 py-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h1 className="text-3xl font-bold mb-2 tracking-tight">{formData.companyName}</h1>
                    <p className="text-blue-100 text-sm leading-relaxed max-w-md">
                      {formData.companyAddress}
                    </p>
                    <div className="mt-2 flex gap-4 text-sm text-blue-100">
                      <span>{formData.companyPhone}</span>
                      <span>•</span>
                      <span>{formData.companyEmail}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                      <p className="text-xs text-blue-100 mb-1">Document ID</p>
                      <p className="font-mono text-sm font-semibold">PAY-{formData.employeeId}-{Date.now().toString().slice(-6)}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Employee Summary Header */}
              <div className="bg-gradient-to-r from-slate-700 to-slate-800 px-8 py-4">
                <h2 className="text-white text-xl font-bold tracking-wide">EMPLOYEE PAYSLIP SUMMARY</h2>
              </div>

              {/* Employee Details Section */}
              <div className="px-8 py-6 border-b-2 border-slate-200">
                <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                  <DetailRow label="Employee Name" value={formData.employeeName} />
                  <DetailRow label="Employee ID" value={formData.employeeId} />
                  <DetailRow label="Designation" value={formData.designation || 'N/A'} />
                  <DetailRow label="Department" value={formData.department || 'N/A'} />
                  <DetailRow label="Pay Period" value={formData.payPeriod || 'N/A'} highlight />
                  <DetailRow label="Pay Date" value={formData.payDate || 'N/A'} highlight />
                  <DetailRow label="Paid Days" value={`${formData.paidDays} days`} />
                  <DetailRow label="LOP Days" value={`${formData.lopDays} days`} alert={formData.lopDays > 0} />
                </div>
              </div>

              {/* Earnings & Deductions Table */}
              <div className="px-8 py-6">
                <div className="grid grid-cols-2 gap-8">
                  {/* Earnings Column */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-4 pb-2 border-b-2 border-green-500">
                      EARNINGS
                    </h3>
                    <div className="space-y-3">
                      <EarningRow label="Basic Salary" amount={formData.basic} />
                      <EarningRow label="House Rent Allowance" amount={formData.houseRent} />
                      <EarningRow label="Medical Allowance" amount={formData.medical} />
                      <EarningRow label="Conveyance" amount={formData.conveyance} />
                      <EarningRow label="Special Allowance" amount={formData.specialAllowance} />
                      <div className="pt-3 mt-3 border-t-2 border-slate-300">
                        <EarningRow label="Gross Earnings" amount={grossEarnings} bold />
                      </div>
                    </div>
                  </div>

                  {/* Deductions Column */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-4 pb-2 border-b-2 border-red-500">
                      DEDUCTIONS
                    </h3>
                    <div className="space-y-3">
                      <DeductionRow label="Income Tax" amount={formData.incomeTax} />
                      <DeductionRow label="Provident Fund" amount={formData.providentFund} />
                      <DeductionRow label="Professional Tax" amount={formData.professionalTax} />
                      <DeductionRow label="Other Deductions" amount={formData.otherDeductions} />
                      <div className="pt-3 mt-3 border-t-2 border-slate-300">
                        <DeductionRow label="Total Deductions" amount={totalDeductions} bold />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Net Pay Section */}
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 px-8 py-6 border-t-4 border-emerald-500">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-bold text-slate-800">TOTAL NET PAYABLE</h3>
                  <div className="text-right">
                    <p className="text-4xl font-bold text-emerald-600">
                      ৳ {formatCurrency(netPayable)}
                    </p>
                  </div>
                </div>
                <div className="bg-white rounded-lg px-4 py-3 border-l-4 border-emerald-500">
                  <p className="text-xs text-slate-600 mb-1 font-semibold">Amount in Words:</p>
                  <p className="text-sm text-slate-800 font-medium italic">
                    {numberToWords(Math.floor(netPayable))}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="bg-slate-100 px-8 py-4 border-t border-slate-200">
                <div className="flex justify-between items-center text-xs text-slate-600">
                  <p>
                    <span className="font-semibold">System Generated:</span> This is a computer-generated payslip and does not require a signature.
                  </p>
                  <p className="text-right">
                    <span className="font-semibold">Powered by</span> COSMOAI Payroll System v2.0
                  </p>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-300">
                  <p className="text-xs text-slate-500 text-center">
                    Generated on {new Date().toLocaleString('en-BD', { dateStyle: 'full', timeStyle: 'short' })} | 
                    Confidential Document - For Authorized Use Only
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper Components
const DetailRow = ({ label, value, highlight, alert }) => (
  <div className={`${highlight ? 'bg-blue-50 rounded px-3 py-2' : ''} ${alert ? 'bg-red-50 rounded px-3 py-2' : ''}`}>
    <p className="text-xs text-slate-500 font-medium mb-1">{label}</p>
    <p className={`text-sm font-semibold ${alert ? 'text-red-600' : 'text-slate-800'}`}>{value}</p>
  </div>
);

const EarningRow = ({ label, amount, bold }) => (
  <div className="flex justify-between items-center">
    <span className={`text-sm ${bold ? 'font-bold text-slate-800' : 'text-slate-700'}`}>{label}</span>
    <span className={`font-mono ${bold ? 'font-bold text-lg text-green-700' : 'text-sm text-slate-800'}`}>
      ৳ {new Intl.NumberFormat('en-BD', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)}
    </span>
  </div>
);

const DeductionRow = ({ label, amount, bold }) => (
  <div className="flex justify-between items-center">
    <span className={`text-sm ${bold ? 'font-bold text-slate-800' : 'text-slate-700'}`}>{label}</span>
    <span className={`font-mono ${bold ? 'font-bold text-lg text-red-700' : 'text-sm text-slate-800'}`}>
      ৳ {new Intl.NumberFormat('en-BD', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)}
    </span>
  </div>
);

export default PayrollGeneratorApp;
