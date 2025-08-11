import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const EmergencyActionPanel = ({ userRole = 'patient', className = '' }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [emergencyMode, setEmergencyMode] = useState(false);
  const [countdown, setCountdown] = useState(null);

  useEffect(() => {
    let interval;
    if (countdown > 0) {
      interval = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      setCountdown(null);
      setEmergencyMode(false);
    }
    return () => clearInterval(interval);
  }, [countdown]);

  const getEmergencyActions = () => {
    const actionMap = {
      patient: [
        {
          id: 'priority-queue',
          label: 'Request Priority Queue',
          icon: 'Zap',
          description: 'Move to emergency queue',
          action: () => handlePriorityRequest()
        },
        {
          id: 'medical-emergency',
          label: 'Medical Emergency',
          icon: 'AlertTriangle',
          description: 'Alert medical staff immediately',
          action: () => handleMedicalEmergency(),
          critical: true
        },
        {
          id: 'call-help',
          label: 'Call for Help',
          icon: 'Phone',
          description: 'Contact hospital staff',
          action: () => handleCallHelp()
        }
      ],
      doctor: [
        {
          id: 'emergency-alert',
          label: 'Emergency Alert',
          icon: 'Siren',
          description: 'Broadcast emergency to all staff',
          action: () => handleEmergencyAlert(),
          critical: true
        },
        {
          id: 'priority-patient',
          label: 'Priority Patient',
          icon: 'UserX',
          description: 'Mark patient as priority',
          action: () => handlePriorityPatient()
        },
        {
          id: 'code-blue',
          label: 'Code Blue',
          icon: 'Heart',
          description: 'Cardiac/respiratory emergency',
          action: () => handleCodeBlue(),
          critical: true
        }
      ],
      admin: [
        {
          id: 'system-override',
          label: 'System Override',
          icon: 'Shield',
          description: 'Override system restrictions',
          action: () => handleSystemOverride(),
          critical: true
        },
        {
          id: 'lockdown',
          label: 'Facility Lockdown',
          icon: 'Lock',
          description: 'Secure facility access',
          action: () => handleLockdown(),
          critical: true
        },
        {
          id: 'mass-notification',
          label: 'Mass Notification',
          icon: 'Megaphone',
          description: 'Alert all users',
          action: () => handleMassNotification()
        }
      ]
    };
    return actionMap?.[userRole] || [];
  };

  const handlePriorityRequest = () => {
    setEmergencyMode(true);
    setCountdown(30);
    // Simulate API call
    console.log('Priority queue request submitted');
  };

  const handleMedicalEmergency = () => {
    setEmergencyMode(true);
    setCountdown(60);
    // Simulate emergency alert
    console.log('Medical emergency alert sent');
  };

  const handleCallHelp = () => {
    // Simulate call functionality
    console.log('Calling hospital staff...');
  };

  const handleEmergencyAlert = () => {
    setEmergencyMode(true);
    setCountdown(120);
    console.log('Emergency alert broadcasted');
  };

  const handlePriorityPatient = () => {
    console.log('Patient marked as priority');
  };

  const handleCodeBlue = () => {
    setEmergencyMode(true);
    setCountdown(300);
    console.log('Code Blue activated');
  };

  const handleSystemOverride = () => {
    setEmergencyMode(true);
    setCountdown(180);
    console.log('System override activated');
  };

  const handleLockdown = () => {
    setEmergencyMode(true);
    setCountdown(600);
    console.log('Facility lockdown initiated');
  };

  const handleMassNotification = () => {
    console.log('Mass notification sent');
  };

  const handleVoiceActivation = () => {
    // Simulate voice recognition
    console.log('Voice activation started');
  };

  return (
    <div className={`fixed bottom-6 right-6 z-90 ${className}`}>
      {/* Emergency Mode Indicator */}
      {emergencyMode && countdown && (
        <div className="absolute -top-16 right-0 bg-error text-white px-4 py-2 rounded-lg medical-shadow-lg animate-pulse">
          <div className="flex items-center space-x-2">
            <Icon name="AlertTriangle" size={16} />
            <span className="text-sm font-semibold">Emergency Active</span>
            <span className="font-mono text-sm">{Math.floor(countdown / 60)}:{(countdown % 60)?.toString()?.padStart(2, '0')}</span>
          </div>
        </div>
      )}
      {/* Expanded Action Panel */}
      {isExpanded && (
        <>
          <div 
            className="fixed inset-0 z-80" 
            onClick={() => setIsExpanded(false)}
          />
          <div className="absolute bottom-16 right-0 w-80 bg-popover border border-border rounded-lg medical-shadow-lg z-90 animate-slide-in">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-text-primary">Emergency Actions</h3>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleVoiceActivation}
                    className="p-1 rounded hover:bg-muted medical-transition"
                    title="Voice Activation"
                  >
                    <Icon name="Mic" size={16} className="text-text-secondary" />
                  </button>
                  <button
                    onClick={() => setIsExpanded(false)}
                    className="p-1 rounded hover:bg-muted medical-transition"
                  >
                    <Icon name="X" size={16} className="text-text-secondary" />
                  </button>
                </div>
              </div>
            </div>
            
            <div className="p-4 space-y-2 max-h-64 overflow-y-auto">
              {getEmergencyActions()?.map((action) => (
                <button
                  key={action?.id}
                  onClick={action?.action}
                  className={`w-full p-3 rounded-lg border medical-transition text-left hover:bg-muted ${
                    action?.critical 
                      ? 'border-error bg-error/5 hover:bg-error/10' :'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg ${
                      action?.critical ? 'bg-error text-white' : 'bg-primary text-white'
                    }`}>
                      <Icon name={action?.icon} size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className={`font-semibold text-sm ${
                        action?.critical ? 'text-error' : 'text-text-primary'
                      }`}>
                        {action?.label}
                      </h4>
                      <p className="text-xs text-text-secondary mt-1">
                        {action?.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="p-4 border-t border-border bg-muted/50">
              <div className="flex items-center space-x-2 text-xs text-text-secondary">
                <Icon name="Info" size={12} />
                <span>Emergency actions are logged and monitored</span>
              </div>
            </div>
          </div>
        </>
      )}
      {/* Main Emergency Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-14 h-14 rounded-full medical-shadow-lg medical-transition hover:scale-105 active:scale-95 ${
          emergencyMode 
            ? 'bg-error text-white animate-pulse' :'bg-primary text-white hover:bg-primary/90'
        }`}
        title="Emergency Actions"
      >
        <Icon 
          name={emergencyMode ? 'AlertTriangle' : 'Zap'} 
          size={24} 
          className="mx-auto" 
        />
      </button>
      {/* Accessibility Ring */}
      <div className="absolute inset-0 rounded-full border-2 border-transparent hover:border-primary/30 medical-transition pointer-events-none"></div>
    </div>
  );
};

export default EmergencyActionPanel;