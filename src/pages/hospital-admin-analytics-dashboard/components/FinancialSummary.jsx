import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { formatCurrency, formatCurrencyCompact, convertUSDToINR } from '../../../utils/currency';

const FinancialSummary = ({ className = '' }) => {
  const [viewType, setViewType] = useState('revenue');

  // Convert all amounts from USD to INR
  const revenueData = [
    { category: 'Consultations', amount: convertUSDToINR(125000), percentage: 45, color: 'var(--color-primary)' },
    { category: 'Lab Tests', amount: convertUSDToINR(85000), percentage: 30, color: 'var(--color-success)' },
    { category: 'Procedures', amount: convertUSDToINR(45000), percentage: 16, color: 'var(--color-warning)' },
    { category: 'Pharmacy', amount: convertUSDToINR(25000), percentage: 9, color: 'var(--color-secondary)' }
  ];

  const monthlyTrends = [
    { month: 'Jan', revenue: convertUSDToINR(245000), expenses: convertUSDToINR(180000), profit: convertUSDToINR(65000) },
    { month: 'Feb', revenue: convertUSDToINR(268000), expenses: convertUSDToINR(185000), profit: convertUSDToINR(83000) },
    { month: 'Mar', revenue: convertUSDToINR(289000), expenses: convertUSDToINR(195000), profit: convertUSDToINR(94000) },
    { month: 'Apr', revenue: convertUSDToINR(312000), expenses: convertUSDToINR(205000), profit: convertUSDToINR(107000) },
    { month: 'May', revenue: convertUSDToINR(298000), expenses: convertUSDToINR(198000), profit: convertUSDToINR(100000) },
    { month: 'Jun', revenue: convertUSDToINR(335000), expenses: convertUSDToINR(215000), profit: convertUSDToINR(120000) }
  ];

  const paymentMethods = [
    { method: 'Insurance/Cashless', amount: convertUSDToINR(180000), transactions: 1250, percentage: 64 },
    { method: 'UPI/Digital', amount: convertUSDToINR(65000), transactions: 890, percentage: 23 },
    { method: 'Cash', amount: convertUSDToINR(35000), transactions: 450, percentage: 13 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 medical-shadow">
          <p className="font-semibold text-text-primary mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {entry?.name}: {formatCurrency(entry?.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className={`bg-surface rounded-xl p-6 medical-shadow-lg border border-border ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="TrendingUp" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">Financial Dashboard</h3>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex bg-muted rounded-lg p-1">
            <button
              onClick={() => setViewType('revenue')}
              className={`px-3 py-1 rounded-md text-sm font-medium medical-transition ${
                viewType === 'revenue' ?'bg-surface text-text-primary medical-shadow' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              Revenue
            </button>
            <button
              onClick={() => setViewType('trends')}
              className={`px-3 py-1 rounded-md text-sm font-medium medical-transition ${
                viewType === 'trends' ?'bg-surface text-text-primary medical-shadow' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              Trends
            </button>
          </div>
          <Button variant="outline" size="sm" iconName="Download">
            Export
          </Button>
        </div>
      </div>

      {viewType === 'revenue' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Breakdown Pie Chart */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Revenue Breakdown</h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={revenueData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="amount"
                  >
                    {revenueData?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry?.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {revenueData?.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item?.color }}
                  ></div>
                  <span className="text-sm text-text-secondary">{item?.category}</span>
                  <span className="text-sm font-medium text-text-primary ml-auto">
                    {item?.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Methods */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Payment Methods</h4>
            <div className="space-y-4">
              {paymentMethods?.map((method, index) => (
                <div key={index} className="p-4 border border-border rounded-xl bg-gradient-to-r from-muted/20 to-muted/40">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-text-primary">{method?.method}</span>
                    <span className="text-sm font-semibold text-success">
                      {formatCurrencyCompact(method?.amount)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-text-secondary">
                      {method?.transactions?.toLocaleString('en-IN')} transactions
                    </span>
                    <span className="text-sm text-text-secondary">
                      {method?.percentage}% of total
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full medical-transition" 
                      style={{ width: `${method?.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div>
          <h4 className="font-semibold text-text-primary mb-4">Monthly Financial Trends (in ₹)</h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="month" 
                  stroke="var(--color-text-secondary)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="var(--color-text-secondary)"
                  fontSize={12}
                  tickFormatter={(value) => formatCurrencyCompact(value, { showSymbol: false })}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="revenue" 
                  fill="var(--color-primary)" 
                  name="Revenue"
                  radius={[4, 4, 0, 0]}
                />
                <Bar 
                  dataKey="expenses" 
                  fill="var(--color-error)" 
                  name="Expenses"
                  radius={[4, 4, 0, 0]}
                />
                <Bar 
                  dataKey="profit" 
                  fill="var(--color-success)" 
                  name="Profit"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Financial KPIs */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gradient-to-br from-success/10 to-success/20 rounded-xl border border-success/20">
            <Icon name="DollarSign" size={20} className="text-success mx-auto mb-2" />
            <p className="text-lg font-bold text-text-primary">{formatCurrencyCompact(convertUSDToINR(280000))}</p>
            <p className="text-xs text-text-secondary">Monthly Revenue</p>
            <p className="text-xs text-success font-medium">+12% vs last month</p>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-primary/10 to-primary/20 rounded-xl border border-primary/20">
            <Icon name="TrendingUp" size={20} className="text-primary mx-auto mb-2" />
            <p className="text-lg font-bold text-text-primary">{formatCurrencyCompact(convertUSDToINR(120000))}</p>
            <p className="text-xs text-text-secondary">Net Profit</p>
            <p className="text-xs text-primary font-medium">+18% vs last month</p>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-warning/10 to-warning/20 rounded-xl border border-warning/20">
            <Icon name="CreditCard" size={20} className="text-warning mx-auto mb-2" />
            <p className="text-lg font-bold text-text-primary">2,590</p>
            <p className="text-xs text-text-secondary">Transactions</p>
            <p className="text-xs text-warning font-medium">+8% vs last month</p>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-secondary/10 to-secondary/20 rounded-xl border border-secondary/20">
            <Icon name="Percent" size={20} className="text-secondary mx-auto mb-2" />
            <p className="text-lg font-bold text-text-primary">42.8%</p>
            <p className="text-xs text-text-secondary">Profit Margin</p>
            <p className="text-xs text-secondary font-medium">+2.1% vs last month</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialSummary;