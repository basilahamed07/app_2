import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmergencyNotificationBanner = ({ notifications, onDismiss, onAcceptTeleconsultation }) => {
  const [currentNotification, setCurrentNotification] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [countdown, setCountdown] = useState(null);

  useEffect(() => {
    if (notifications && notifications?.length > 0) {
      const latestNotification = notifications?.[notifications?.length - 1];
      setCurrentNotification(latestNotification);
      setIsVisible(true);
      
      if (latestNotification?.type === 'delay' && latestNotification?.autoTeleconsultation) {
        setCountdown(30); // 30 second countdown for auto-teleconsultation
      }
    } else {
      setIsVisible(false);
      setCurrentNotification(null);
      setCountdown(null);
    }
  }, [notifications]);

  useEffect(() => {
    let interval;
    if (countdown > 0) {
      interval = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      // Auto-accept teleconsultation
      handleAcceptTeleconsultation();
    }
    return () => clearInterval(interval);
  }, [countdown]);

  const getNotificationStyle = (type) => {
    const styles = {
      'emergency': 'bg-error/10 border-error text-error',
      'delay': 'bg-warning/10 border-warning text-warning',
      'priority': 'bg-primary/10 border-primary text-primary',
      'info': 'bg-accent/10 border-accent text-accent'
    };
    return styles?.[type] || 'bg-muted border-border text-text-primary';
  };

  const getNotificationIcon = (type) => {
    const icons = {
      'emergency': 'AlertTriangle',
      'delay': 'Clock',
      'priority': 'Zap',
      'info': 'Info'
    };
    return icons?.[type] || 'Bell';
  };

  const handleDismiss = () => {
    setIsVisible(false);
    setCountdown(null);
    if (onDismiss && currentNotification) {
      onDismiss(currentNotification?.id);
    }
  };

  const handleAcceptTeleconsultation = () => {
    setIsVisible(false);
    setCountdown(null);
    if (onAcceptTeleconsultation && currentNotification) {
      onAcceptTeleconsultation(currentNotification?.id);
    }
  };

  const handleDeclineTeleconsultation = () => {
    setCountdown(null);
    // Keep notification visible but remove countdown
  };

  if (!isVisible || !currentNotification) {
    return null;
  }

  return (
    <div className={`fixed top-20 left-4 right-4 z-50 animate-slide-in md:left-6 md:right-6 lg:left-auto lg:right-6 lg:w-96`}>
      <div className={`rounded-lg border-2 p-4 medical-shadow-lg ${getNotificationStyle(currentNotification?.type)}`}>
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <div className={`p-2 rounded-lg ${currentNotification?.type === 'emergency' ? 'bg-error' : currentNotification?.type === 'delay' ? 'bg-warning' : currentNotification?.type === 'priority' ? 'bg-primary' : 'bg-accent'} text-white`}>
              <Icon name={getNotificationIcon(currentNotification?.type)} size={20} />
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-text-primary">
                {currentNotification?.title}
              </h4>
              <button
                onClick={handleDismiss}
                className="text-text-secondary hover:text-text-primary medical-transition"
              >
                <Icon name="X" size={16} />
              </button>
            </div>
            
            <p className="text-sm text-text-secondary mb-3">
              {currentNotification?.message}
            </p>

            {/* Countdown Timer for Auto-Teleconsultation */}
            {countdown !== null && (
              <div className="mb-3 p-3 bg-surface rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="Video" size={16} className="text-primary" />
                    <span className="text-sm font-medium text-text-primary">
                      Auto-starting teleconsultation in:
                    </span>
                  </div>
                  <div className="font-mono font-bold text-lg text-primary">
                    {countdown}s
                  </div>
                </div>
                <div className="mt-2 w-full bg-muted rounded-full h-1">
                  <div
                    className="h-1 bg-primary rounded-full transition-all duration-1000"
                    style={{ width: `${((30 - countdown) / 30) * 100}%` }}
                  ></div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex space-x-2">
              {currentNotification?.type === 'delay' && currentNotification?.autoTeleconsultation && (
                <>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={handleAcceptTeleconsultation}
                    className="flex items-center space-x-1"
                  >
                    <Icon name="Video" size={14} />
                    <span>Start Video Call</span>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleDeclineTeleconsultation}
                    className="flex items-center space-x-1"
                  >
                    <Icon name="X" size={14} />
                    <span>Wait in Queue</span>
                  </Button>
                </>
              )}
              
              {currentNotification?.type === 'emergency' && (
                <Button
                  variant="default"
                  size="sm"
                  className="bg-error hover:bg-error/90 text-white flex items-center space-x-1"
                >
                  <Icon name="Phone" size={14} />
                  <span>Call Emergency</span>
                </Button>
              )}
              
              {currentNotification?.type === 'priority' && (
                <Button
                  variant="default"
                  size="sm"
                  className="flex items-center space-x-1"
                >
                  <Icon name="Zap" size={14} />
                  <span>View Priority Status</span>
                </Button>
              )}

              {currentNotification?.actions && currentNotification?.actions?.map((action, index) => (
                <Button
                  key={index}
                  variant={action?.variant || 'outline'}
                  size="sm"
                  onClick={action?.onClick}
                  className="flex items-center space-x-1"
                >
                  {action?.icon && <Icon name={action?.icon} size={14} />}
                  <span>{action?.label}</span>
                </Button>
              ))}
            </div>

            {/* Timestamp */}
            <div className="mt-3 text-xs text-text-secondary">
              {new Date(currentNotification.timestamp)?.toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyNotificationBanner;