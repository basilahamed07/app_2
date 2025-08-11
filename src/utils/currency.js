// Currency utility functions for Indian Rupee formatting

export const formatCurrency = (amount, options = {}) => {
  const {
    minimumFractionDigits = 0,
    maximumFractionDigits = 0,
    showSymbol = true,
    locale = 'en-IN'
  } = options;

  if (amount === null || amount === undefined) {
    return showSymbol ? '₹0' : '0';
  }

  const formatter = new Intl.NumberFormat(locale, {
    style: showSymbol ? 'currency' : 'decimal',
    currency: 'INR',
    minimumFractionDigits,
    maximumFractionDigits
  });

  return formatter?.format(amount);
};

export const formatCurrencyCompact = (amount, options = {}) => {
  const { showSymbol = true, locale = 'en-IN' } = options;

  if (amount === null || amount === undefined) {
    return showSymbol ? '₹0' : '0';
  }

  let formattedAmount;
  let suffix = '';

  if (amount >= 10000000) { // 1 crore
    formattedAmount = amount / 10000000;
    suffix = ' Cr';
  } else if (amount >= 100000) { // 1 lakh
    formattedAmount = amount / 100000;
    suffix = ' L';
  } else if (amount >= 1000) { // 1 thousand
    formattedAmount = amount / 1000;
    suffix = 'k';
  } else {
    formattedAmount = amount;
  }

  const formatter = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: formattedAmount >= 10 ? 0 : 1
  });

  const formatted = formatter?.format(formattedAmount);
  return showSymbol ? `₹${formatted}${suffix}` : `${formatted}${suffix}`;
};

export const parseCurrency = (currencyString) => {
  if (!currencyString) return 0;
  
  // Remove currency symbols and convert to number
  const numberString = currencyString?.toString()?.replace(/[₹,\s]/g, '');
  return parseFloat(numberString) || 0;
};

// Convert USD amounts to INR (approximate conversion rate)
export const convertUSDToINR = (usdAmount, exchangeRate = 83.5) => {
  if (!usdAmount) return 0;
  return Math.round(usdAmount * exchangeRate);
};

// Common consultation fees in INR
export const CONSULTATION_FEES = {
  general: 500,
  specialist: 800,
  senior_consultant: 1200,
  super_specialist: 1500,
  emergency: 2000
};

// Common lab test fees in INR
export const LAB_TEST_FEES = {
  blood_test: 300,
  urine_test: 150,
  xray: 400,
  ecg: 250,
  ultrasound: 800,
  mri: 5000,
  ct_scan: 3000
};

export default {
  formatCurrency,
  formatCurrencyCompact,
  parseCurrency,
  convertUSDToINR,
  CONSULTATION_FEES,
  LAB_TEST_FEES
};