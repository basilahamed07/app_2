import React, { useState, useEffect } from 'react';
import RoleBasedHeader from '../../components/ui/RoleBasedHeader';
import RealTimeStatusIndicator from '../../components/ui/RealTimeStatusIndicator';
import EmergencyActionPanel from '../../components/ui/EmergencyActionPanel';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import KPICard from './components/KPICard';
import DepartmentMetrics from './components/DepartmentMetrics';
import PatientFlowChart from './components/PatientFlowChart';
import AIInsightsPanel from './components/AIInsightsPanel';
import FinancialSummary from './components/FinancialSummary';
import SystemHealthMonitor from './components/SystemHealthMonitor';

const HospitalAdminAnalyticsDashboard = () => {
  const [userRole] = useState('admin');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [dashboardLayout, setDashboardLayout] = useState('grid');
  const [selectedTimeRange, setSelectedTimeRange] = useState('today');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const kpiData = [
    {
      title: 'Total Patients Today',
      value: '1,247',
      change: '+12.5%',
      changeType: 'positive',
      icon: 'Users',
      trend: { direction: 'up', value: '+8.2%' }
    },
    {
      title: 'Average Wait Time',
      value: '18 min',
      change: '-15.3%',
      changeType: 'positive',
      icon: 'Clock',
      trend: { direction: 'down', value: '-2.1 min' }
    },
    {
      title: 'Patient Satisfaction',
      value: '4.7/5',
      change: '+0.3',
      changeType: 'positive',
      icon: 'Star',
      trend: { direction: 'up', value: '+6.2%' }
    },
    {
      title: 'Revenue Today',
      value: '$28,450',
      change: '+18.7%',
      changeType: 'positive',
      icon: 'DollarSign',
      trend: { direction: 'up', value: '+$4,200' }
    },
    {
      title: 'Staff Utilization',
      value: '87%',
      change: '+5.2%',
      changeType: 'positive',
      icon: 'UserCheck',
      trend: { direction: 'up', value: 'Optimal' }
    },
    {
      title: 'System Uptime',
      value: '99.8%',
      change: '+0.1%',
      changeType: 'positive',
      icon: 'Activity',
      trend: { direction: 'up', value: 'Excellent' }
    }
  ];

  const quickActions = [
    { id: 'emergency-override', label: 'Emergency Override', icon: 'AlertTriangle', color: 'error' },
    { id: 'staff-alert', label: 'Staff Alert', icon: 'Megaphone', color: 'warning' },
    { id: 'queue-reset', label: 'Queue Reset', icon: 'RotateCcw', color: 'primary' },
    { id: 'backup-systems', label: 'Backup Systems', icon: 'Shield', color: 'success' }
  ];

  const handleQuickAction = (actionId) => {
    console.log(`Executing quick action: ${actionId}`);
    // Simulate action execution
  };

  const handleExportReport = () => {
    console.log('Exporting comprehensive report...');
    // Simulate report generation
  };

  const handleToggleSidebar = () => {
    console.log('Toggle sidebar');
    // Handle sidebar toggle functionality
  };

  const formatDateTime = (date) => {
    return date?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <RoleBasedHeader userRole={userRole} onToggleSidebar={handleToggleSidebar} />
      <main className="pt-16">
        {/* Dashboard Header */}
        <div className="bg-surface border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-primary/10 rounded-xl">
                    <Icon name="BarChart3" size={32} className="text-primary" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-text-primary">
                      Hospital Analytics Dashboard
                    </h1>
                    <p className="text-text-secondary mt-1">
                      {formatDateTime(currentTime)}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 mt-4 lg:mt-0">
                <RealTimeStatusIndicator userRole={userRole} />
                
                <div className="flex items-center space-x-2">
                  <select
                    value={selectedTimeRange}
                    onChange={(e) => setSelectedTimeRange(e?.target?.value)}
                    className="text-sm border border-border rounded-lg px-3 py-2 bg-input"
                  >
                    <option value="today">Today</option>
                    <option value="week">This Week</option>
                    <option value="month">This Month</option>
                    <option value="quarter">This Quarter</option>
                  </select>
                  
                  <Button
                    variant="outline"
                    onClick={handleExportReport}
                    iconName="Download"
                    iconPosition="left"
                  >
                    Export Report
                  </Button>
                  
                  <div className="flex bg-muted rounded-lg p-1">
                    <button
                      onClick={() => setDashboardLayout('grid')}
                      className={`p-2 rounded-md medical-transition ${
                        dashboardLayout === 'grid' ? 'bg-surface text-text-primary medical-shadow' : 'text-text-secondary hover:text-text-primary'
                      }`}
                      title="Grid Layout"
                    >
                      <Icon name="Grid3X3" size={16} />
                    </button>
                    <button
                      onClick={() => setDashboardLayout('list')}
                      className={`p-2 rounded-md medical-transition ${
                        dashboardLayout === 'list' ? 'bg-surface text-text-primary medical-shadow' : 'text-text-secondary hover:text-text-primary'
                      }`}
                      title="List Layout"
                    >
                      <Icon name="List" size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions Bar */}
        <div className="bg-surface border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-text-primary">Quick Actions</h2>
              <div className="flex items-center space-x-2">
                {quickActions?.map((action) => (
                  <Button
                    key={action?.id}
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickAction(action?.id)}
                    iconName={action?.icon}
                    iconPosition="left"
                    className={`border-${action?.color} text-${action?.color} hover:bg-${action?.color} hover:text-white`}
                  >
                    {action?.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Dashboard Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
            {kpiData?.map((kpi, index) => (
              <KPICard
                key={index}
                title={kpi?.title}
                value={kpi?.value}
                change={kpi?.change}
                changeType={kpi?.changeType}
                icon={kpi?.icon}
                trend={kpi?.trend}
              />
            ))}
          </div>

          {/* Main Analytics Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
            {/* Patient Flow Chart - Takes 2 columns */}
            <div className="xl:col-span-2">
              <PatientFlowChart />
            </div>
            
            {/* AI Insights Panel */}
            <div className="xl:col-span-1">
              <AIInsightsPanel />
            </div>
          </div>

          {/* Department Metrics and Financial Summary */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
            <DepartmentMetrics />
            <FinancialSummary />
          </div>

          {/* System Health Monitor */}
          <div className="mb-8">
            <SystemHealthMonitor />
          </div>

          {/* Additional Analytics Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {/* Capacity Overview */}
            <div className="bg-surface rounded-lg p-6 medical-shadow">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Hospital Capacity</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Total Beds</span>
                  <span className="font-semibold text-text-primary">450</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Occupied</span>
                  <span className="font-semibold text-text-primary">387 (86%)</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3">
                  <div className="bg-warning h-3 rounded-full" style={{ width: '86%' }}></div>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="text-center p-2 bg-success/10 rounded">
                    <p className="text-lg font-bold text-success">63</p>
                    <p className="text-xs text-text-secondary">Available</p>
                  </div>
                  <div className="text-center p-2 bg-error/10 rounded">
                    <p className="text-lg font-bold text-error">12</p>
                    <p className="text-xs text-text-secondary">Critical Care</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Staff Overview */}
            <div className="bg-surface rounded-lg p-6 medical-shadow">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Staff Status</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="UserCheck" size={16} className="text-success" />
                    <span className="text-sm text-text-secondary">On Duty</span>
                  </div>
                  <span className="font-semibold text-success">89</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="UserX" size={16} className="text-error" />
                    <span className="text-sm text-text-secondary">Off Duty</span>
                  </div>
                  <span className="font-semibold text-error">23</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="Clock" size={16} className="text-warning" />
                    <span className="text-sm text-text-secondary">Break</span>
                  </div>
                  <span className="font-semibold text-warning">8</span>
                </div>
                <div className="pt-4 border-t border-border">
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="text-center">
                      <p className="font-semibold text-text-primary">45</p>
                      <p className="text-text-secondary">Doctors</p>
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-text-primary">67</p>
                      <p className="text-text-secondary">Nurses</p>
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-text-primary">8</p>
                      <p className="text-text-secondary">Admin</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Emergency Status */}
            <div className="bg-surface rounded-lg p-6 medical-shadow">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Emergency Status</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Icon name="Shield" size={16} className="text-success" />
                    <span className="text-sm font-medium text-success">All Systems Normal</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">Emergency Beds</span>
                    <span className="font-semibold text-text-primary">8/12</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">Trauma Team</span>
                    <span className="font-semibold text-success">Ready</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">Ambulances</span>
                    <span className="font-semibold text-text-primary">3 Available</span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-error text-error hover:bg-error hover:text-white"
                  iconName="AlertTriangle"
                >
                  Emergency Protocol
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <EmergencyActionPanel userRole={userRole} />
    </div>
  );
};

export default HospitalAdminAnalyticsDashboard;