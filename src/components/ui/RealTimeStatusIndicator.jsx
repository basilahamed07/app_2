import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const RealTimeStatusIndicator = ({ userRole = 'patient', className = '' }) => {
  const [status, setStatus] = useState({
    isOnline: true,
    queuePosition: null,
    waitTime: null,
    systemHealth: 'healthy',
    activePatients: 0,
    availableDoctors: 0,
    lastUpdate: new Date()
  });

  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setStatus(prev => ({
        ...prev,
        queuePosition: userRole === 'patient' ? Math.max(1, (prev?.queuePosition || 5) - Math.floor(Math.random() * 2)) : null,
        waitTime: userRole === 'patient' ? Math.max(5, (prev?.waitTime || 25) - Math.floor(Math.random() * 3)) : null,
        activePatients: userRole !== 'patient' ? Math.floor(Math.random() * 50) + 20 : 0,
        availableDoctors: userRole !== 'patient' ? Math.floor(Math.random() * 8) + 3 : 0,
        lastUpdate: new Date()
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, [userRole]);

  const getStatusColor = () => {
    if (!status?.isOnline) return 'text-error';
    if (status?.systemHealth === 'warning') return 'text-warning';
    return 'text-success';
  };

  const getStatusIcon = () => {
    if (!status?.isOnline) return 'WifiOff';
    if (status?.systemHealth === 'warning') return 'AlertTriangle';
    return 'Wifi';
  };

  const renderPatientStatus = () => (
    <div className="space-y-2">
      {status?.queuePosition && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-text-secondary">Queue Position:</span>
          <span className="font-mono font-semibold text-primary">#{status?.queuePosition}</span>
        </div>
      )}
      {status?.waitTime && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-text-secondary">Est. Wait Time:</span>
          <span className="font-mono font-semibold text-text-primary">{status?.waitTime} min</span>
        </div>
      )}
      <div className="flex items-center justify-between">
        <span className="text-sm text-text-secondary">Next Update:</span>
        <span className="text-xs text-text-secondary">30 sec</span>
      </div>
    </div>
  );

  const renderStaffStatus = () => (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm text-text-secondary">Active Patients:</span>
        <span className="font-mono font-semibold text-text-primary">{status?.activePatients}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-text-secondary">Available Doctors:</span>
        <span className="font-mono font-semibold text-success">{status?.availableDoctors}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-text-secondary">System Load:</span>
        <div className="flex items-center space-x-1">
          <div className="w-12 h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-success rounded-full" style={{ width: '65%' }}></div>
          </div>
          <span className="text-xs text-text-secondary">65%</span>
        </div>
      </div>
    </div>
  );

  const renderAdminStatus = () => (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm text-text-secondary">Total Patients:</span>
        <span className="font-mono font-semibold text-text-primary">{status?.activePatients}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-text-secondary">Staff Online:</span>
        <span className="font-mono font-semibold text-success">{status?.availableDoctors + 12}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-text-secondary">Queue Efficiency:</span>
        <span className="font-mono font-semibold text-success">92%</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-text-secondary">Avg Wait Time:</span>
        <span className="font-mono font-semibold text-text-primary">18 min</span>
      </div>
    </div>
  );

  return (
    <div className={`relative ${className}`}>
      {/* Compact Status Indicator */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`flex items-center space-x-2 px-3 py-2 rounded-full medical-transition hover:bg-muted ${
          status?.isOnline ? 'bg-success/10' : 'bg-error/10'
        }`}
      >
        <div className={`w-2 h-2 rounded-full ${
          status?.isOnline ? 'bg-success animate-pulse-gentle' : 'bg-error'
        }`}></div>
        <Icon name={getStatusIcon()} size={14} className={getStatusColor()} />
        <span className="text-xs font-medium hidden sm:inline">
          {status?.isOnline ? 'Live' : 'Offline'}
        </span>
        {userRole === 'patient' && status?.queuePosition && (
          <span className="text-xs font-mono font-semibold text-primary hidden md:inline">
            #{status?.queuePosition}
          </span>
        )}
        <Icon 
          name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
          size={12} 
          className="text-text-secondary hidden sm:inline" 
        />
      </button>
      {/* Expanded Status Panel */}
      {isExpanded && (
        <>
          <div 
            className="fixed inset-0 z-60" 
            onClick={() => setIsExpanded(false)}
          />
          <div className="absolute top-12 right-0 w-72 bg-popover border border-border rounded-lg medical-shadow-lg z-70 animate-slide-in">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-text-primary">System Status</h3>
                <div className="flex items-center space-x-2">
                  <Icon name={getStatusIcon()} size={16} className={getStatusColor()} />
                  <span className={`text-sm font-medium ${getStatusColor()}`}>
                    {status?.isOnline ? 'Online' : 'Offline'}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="p-4">
              {userRole === 'patient' && renderPatientStatus()}
              {userRole === 'doctor' && renderStaffStatus()}
              {userRole === 'admin' && renderAdminStatus()}
              
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between text-xs text-text-secondary">
                  <span>Last updated:</span>
                  <span>{status?.lastUpdate?.toLocaleTimeString()}</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default RealTimeStatusIndicator;