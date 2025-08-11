import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SystemHealthMonitor = ({ className = '' }) => {
  const [systemStatus, setSystemStatus] = useState({
    overall: 'healthy',
    lastUpdate: new Date(),
    uptime: '99.8%',
    responseTime: '120ms'
  });

  const [services, setServices] = useState([
    {
      id: 'queue-management',
      name: 'Queue Management',
      status: 'healthy',
      uptime: '99.9%',
      responseTime: '85ms',
      lastCheck: new Date(Date.now() - 30000),
      description: 'Real-time queue processing and updates'
    },
    {
      id: 'payment-gateway',
      name: 'Payment Gateway',
      status: 'healthy',
      uptime: '99.7%',
      responseTime: '150ms',
      lastCheck: new Date(Date.now() - 45000),
      description: 'Payment processing and transaction handling'
    },
    {
      id: 'ehr-integration',
      name: 'EHR Integration',
      status: 'warning',
      uptime: '98.5%',
      responseTime: '320ms',
      lastCheck: new Date(Date.now() - 60000),
      description: 'Electronic health records synchronization'
    },
    {
      id: 'notification-service',
      name: 'Notification Service',
      status: 'healthy',
      uptime: '99.6%',
      responseTime: '95ms',
      lastCheck: new Date(Date.now() - 20000),
      description: 'Push notifications and SMS alerts'
    },
    {
      id: 'ai-analytics',
      name: 'AI Analytics',
      status: 'healthy',
      uptime: '99.2%',
      responseTime: '200ms',
      lastCheck: new Date(Date.now() - 40000),
      description: 'Machine learning insights and predictions'
    },
    {
      id: 'database',
      name: 'Database Cluster',
      status: 'critical',
      uptime: '97.8%',
      responseTime: '450ms',
      lastCheck: new Date(Date.now() - 90000),
      description: 'Primary and backup database systems'
    }
  ]);

  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'warning',
      service: 'EHR Integration',
      message: 'Response time above threshold (320ms)',
      timestamp: new Date(Date.now() - 300000),
      acknowledged: false
    },
    {
      id: 2,
      type: 'critical',
      service: 'Database Cluster',
      message: 'High CPU usage detected (85%)',
      timestamp: new Date(Date.now() - 600000),
      acknowledged: false
    }
  ]);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setServices(prev => prev?.map(service => ({
        ...service,
        responseTime: `${Math.floor(Math.random() * 100) + 80}ms`,
        lastCheck: new Date()
      })));
      
      setSystemStatus(prev => ({
        ...prev,
        lastUpdate: new Date(),
        responseTime: `${Math.floor(Math.random() * 50) + 100}ms`
      }));
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status) => {
    const colors = {
      healthy: 'text-success bg-success/10 border-success/20',
      warning: 'text-warning bg-warning/10 border-warning/20',
      critical: 'text-error bg-error/10 border-error/20',
      offline: 'text-text-secondary bg-muted border-border'
    };
    return colors?.[status] || colors?.offline;
  };

  const getStatusIcon = (status) => {
    const icons = {
      healthy: 'CheckCircle',
      warning: 'AlertTriangle',
      critical: 'XCircle',
      offline: 'Minus'
    };
    return icons?.[status] || 'Minus';
  };

  const handleAcknowledgeAlert = (alertId) => {
    setAlerts(prev => prev?.map(alert => 
      alert?.id === alertId ? { ...alert, acknowledged: true } : alert
    ));
  };

  const formatTimeAgo = (timestamp) => {
    const seconds = Math.floor((Date.now() - timestamp?.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div className={`bg-surface rounded-lg p-6 medical-shadow ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-success/10 rounded-lg">
            <Icon name="Activity" size={20} className="text-success" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text-primary">System Health</h3>
            <p className="text-sm text-text-secondary">Real-time monitoring</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm font-medium text-text-primary">Uptime: {systemStatus?.uptime}</p>
            <p className="text-xs text-text-secondary">Avg Response: {systemStatus?.responseTime}</p>
          </div>
          <Button variant="outline" size="sm" iconName="RefreshCw">
            Refresh
          </Button>
        </div>
      </div>
      {/* Active Alerts */}
      {alerts?.filter(alert => !alert?.acknowledged)?.length > 0 && (
        <div className="mb-6 p-4 bg-error/5 border border-error/20 rounded-lg">
          <div className="flex items-center space-x-2 mb-3">
            <Icon name="AlertTriangle" size={16} className="text-error" />
            <h4 className="font-semibold text-error">Active Alerts</h4>
          </div>
          <div className="space-y-2">
            {alerts?.filter(alert => !alert?.acknowledged)?.map(alert => (
              <div key={alert?.id} className="flex items-center justify-between p-2 bg-surface rounded">
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">{alert?.service}</p>
                  <p className="text-xs text-text-secondary">{alert?.message}</p>
                  <p className="text-xs text-text-secondary">{formatTimeAgo(alert?.timestamp)}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleAcknowledgeAlert(alert?.id)}
                >
                  Acknowledge
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Services Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services?.map(service => (
          <div
            key={service?.id}
            className={`p-4 border rounded-lg medical-transition hover:medical-shadow ${getStatusColor(service?.status)}`}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Icon name={getStatusIcon(service?.status)} size={16} />
                <h4 className="font-semibold text-text-primary">{service?.name}</h4>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(service?.status)}`}>
                {service?.status}
              </span>
            </div>
            
            <p className="text-xs text-text-secondary mb-3">{service?.description}</p>
            
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="text-center">
                <p className="text-text-secondary">Uptime</p>
                <p className="font-semibold text-text-primary">{service?.uptime}</p>
              </div>
              <div className="text-center">
                <p className="text-text-secondary">Response</p>
                <p className="font-semibold text-text-primary">{service?.responseTime}</p>
              </div>
              <div className="text-center">
                <p className="text-text-secondary">Last Check</p>
                <p className="font-semibold text-text-primary">{formatTimeAgo(service?.lastCheck)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* System Overview */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-success/10 rounded-lg">
            <Icon name="Server" size={20} className="text-success mx-auto mb-2" />
            <p className="text-lg font-bold text-text-primary">6/6</p>
            <p className="text-xs text-text-secondary">Services Online</p>
          </div>
          <div className="text-center p-3 bg-primary/10 rounded-lg">
            <Icon name="Zap" size={20} className="text-primary mx-auto mb-2" />
            <p className="text-lg font-bold text-text-primary">1,247</p>
            <p className="text-xs text-text-secondary">Requests/min</p>
          </div>
          <div className="text-center p-3 bg-warning/10 rounded-lg">
            <Icon name="HardDrive" size={20} className="text-warning mx-auto mb-2" />
            <p className="text-lg font-bold text-text-primary">68%</p>
            <p className="text-xs text-text-secondary">Storage Used</p>
          </div>
          <div className="text-center p-3 bg-secondary/10 rounded-lg">
            <Icon name="Cpu" size={20} className="text-secondary mx-auto mb-2" />
            <p className="text-lg font-bold text-text-primary">42%</p>
            <p className="text-xs text-text-secondary">CPU Usage</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemHealthMonitor;