import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmergencyNotifications = ({ onEmergencyAction }) => {
  const [emergencies, setEmergencies] = useState([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Simulate real-time emergency notifications
    const interval = setInterval(() => {
      const shouldAddEmergency = Math.random() < 0.1; // 10% chance every 5 seconds
      
      if (shouldAddEmergency) {
        const mockEmergencies = [
          {
            id: `emg_${Date.now()}`,
            type: 'cardiac',
            patient: {
              name: 'Robert Thompson',
              age: 62,
              location: 'Emergency Room',
              id: 'P004'
            },
            severity: 'critical',
            description: 'Cardiac arrest - CPR in progress',
            timestamp: new Date(),
            status: 'active',
            assignedTo: null
          },
          {
            id: `emg_${Date.now() + 1}`,
            type: 'trauma',
            patient: {
              name: 'Maria Garcia',
              age: 35,
              location: 'Trauma Bay 1',
              id: 'P006'
            },
            severity: 'high',
            description: 'Motor vehicle accident - multiple injuries',
            timestamp: new Date(),
            status: 'active',
            assignedTo: null
          },
          {
            id: `emg_${Date.now() + 2}`,
            type: 'respiratory',
            patient: {
              name: 'James Wilson',
              age: 78,
              location: 'ICU Room 302',
              id: 'P007'
            },
            severity: 'high',
            description: 'Severe respiratory distress',
            timestamp: new Date(),
            status: 'active',
            assignedTo: null
          }
        ];

        const randomEmergency = mockEmergencies?.[Math.floor(Math.random() * mockEmergencies?.length)];
        
        setEmergencies(prev => {
          const updated = [randomEmergency, ...prev?.slice(0, 4)]; // Keep only 5 most recent
          if (updated?.length > 0) {
            setIsVisible(true);
          }
          return updated;
        });
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-error text-white border-error';
      case 'high': return 'bg-warning text-white border-warning';
      case 'medium': return 'bg-primary text-white border-primary';
      default: return 'bg-text-secondary text-white border-text-secondary';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'cardiac': return 'Heart';
      case 'trauma': return 'AlertTriangle';
      case 'respiratory': return 'Wind';
      case 'neurological': return 'Brain';
      case 'pediatric': return 'Baby';
      default: return 'AlertCircle';
    }
  };

  const handleAcceptEmergency = (emergency) => {
    setEmergencies(prev => 
      prev?.map(e => 
        e?.id === emergency?.id 
          ? { ...e, status: 'accepted', assignedTo: 'Dr. Current User' }
          : e
      )
    );
    
    if (onEmergencyAction) {
      onEmergencyAction('accept', emergency);
    }
  };

  const handleDismissEmergency = (emergencyId) => {
    setEmergencies(prev => prev?.filter(e => e?.id !== emergencyId));
    
    if (emergencies?.length <= 1) {
      setIsVisible(false);
    }
  };

  const handleViewAll = () => {
    console.log('Opening emergency dashboard');
  };

  if (!isVisible || emergencies?.length === 0) {
    return null;
  }

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/20 z-90" />
      {/* Emergency Panel */}
      <div className="fixed top-20 right-6 w-96 max-h-[80vh] bg-surface border-2 border-error rounded-lg medical-shadow-lg z-100 animate-slide-in">
        {/* Header */}
        <div className="p-4 bg-error text-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name="Siren" size={20} className="animate-pulse" />
              <h3 className="font-semibold">Emergency Alerts</h3>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm bg-white/20 px-2 py-1 rounded">
                {emergencies?.filter(e => e?.status === 'active')?.length} Active
              </span>
              <button
                onClick={() => setIsVisible(false)}
                className="p-1 hover:bg-white/20 rounded medical-transition"
              >
                <Icon name="X" size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Emergency List */}
        <div className="max-h-96 overflow-y-auto">
          {emergencies?.map((emergency) => (
            <div
              key={emergency?.id}
              className={`p-4 border-b border-border ${
                emergency?.status === 'accepted' ? 'bg-success/10' : 'bg-surface'
              }`}
            >
              <div className="flex items-start space-x-3">
                {/* Type Icon */}
                <div className={`p-2 rounded-lg ${getSeverityColor(emergency?.severity)}`}>
                  <Icon name={getTypeIcon(emergency?.type)} size={16} />
                </div>

                {/* Emergency Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-text-primary">
                      {emergency?.patient?.name}
                    </h4>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getSeverityColor(emergency?.severity)}`}>
                      {emergency?.severity?.toUpperCase()}
                    </span>
                  </div>

                  <div className="text-sm text-text-secondary mb-2">
                    <div className="flex items-center space-x-4">
                      <span>Age: {emergency?.patient?.age}</span>
                      <span>•</span>
                      <span>{emergency?.patient?.location}</span>
                    </div>
                  </div>

                  <p className="text-sm text-text-primary mb-3">
                    {emergency?.description}
                  </p>

                  <div className="flex items-center justify-between text-xs text-text-secondary mb-3">
                    <span>{emergency?.timestamp?.toLocaleTimeString()}</span>
                    {emergency?.assignedTo && (
                      <span className="text-success">Assigned to: {emergency?.assignedTo}</span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  {emergency?.status === 'active' && (
                    <div className="flex space-x-2">
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => handleAcceptEmergency(emergency)}
                        iconName="UserCheck"
                        iconPosition="left"
                        className="flex-1"
                      >
                        Accept
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDismissEmergency(emergency?.id)}
                        iconName="X"
                      >
                      </Button>
                    </div>
                  )}

                  {emergency?.status === 'accepted' && (
                    <div className="flex items-center space-x-2 text-success">
                      <Icon name="CheckCircle" size={14} />
                      <span className="text-sm font-medium">Emergency Accepted</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border bg-muted/50">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleViewAll}
              iconName="ExternalLink"
              iconPosition="left"
            >
              View All Emergencies
            </Button>
            <div className="flex items-center space-x-2 text-xs text-text-secondary">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span>Live Updates</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EmergencyNotifications;