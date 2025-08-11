import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CurrentAppointmentCard = () => {
  const [currentAppointment, setCurrentAppointment] = useState({
    id: 'APT-2025-001',
    queuePosition: 3,
    estimatedWaitTime: 18,
    department: 'Cardiology',
    doctor: 'Dr. Sarah Johnson',
    appointmentTime: '2:30 PM',
    status: 'in-queue',
    tokenNumber: 'C-023'
  });

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate real-time queue updates
    const interval = setInterval(() => {
      setCurrentAppointment(prev => {
        const newPosition = Math.max(1, prev?.queuePosition - Math.floor(Math.random() * 2));
        const newWaitTime = Math.max(5, prev?.estimatedWaitTime - Math.floor(Math.random() * 3));
        return {
          ...prev,
          queuePosition: newPosition,
          estimatedWaitTime: newWaitTime
        };
      });
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Calculate progress based on queue position
    const totalInQueue = 15;
    const progressPercentage = ((totalInQueue - currentAppointment?.queuePosition) / totalInQueue) * 100;
    setProgress(Math.max(10, progressPercentage));
  }, [currentAppointment?.queuePosition]);

  const getStatusColor = () => {
    if (currentAppointment?.queuePosition <= 2) return 'text-success';
    if (currentAppointment?.queuePosition <= 5) return 'text-warning';
    return 'text-primary';
  };

  const getStatusIcon = () => {
    if (currentAppointment?.queuePosition <= 2) return 'CheckCircle';
    if (currentAppointment?.queuePosition <= 5) return 'Clock';
    return 'Users';
  };

  return (
    <div className="bg-surface rounded-lg medical-shadow p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">Current Appointment</h2>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse-gentle"></div>
          <span className="text-sm text-success font-medium">Live</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Queue Status */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Icon name="Heart" size={24} className="text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">{currentAppointment?.department}</h3>
              <p className="text-sm text-text-secondary">{currentAppointment?.doctor}</p>
            </div>
          </div>

          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text-secondary">Queue Position</span>
              <Icon name={getStatusIcon()} size={16} className={getStatusColor()} />
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold text-primary">#{currentAppointment?.queuePosition}</span>
              <span className="text-sm text-text-secondary">of 15</span>
            </div>
          </div>

          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text-secondary">Estimated Wait</span>
              <Icon name="Clock" size={16} className="text-text-secondary" />
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-bold text-text-primary">{currentAppointment?.estimatedWaitTime}</span>
              <span className="text-sm text-text-secondary">minutes</span>
            </div>
          </div>
        </div>

        {/* Progress and Actions */}
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-text-primary">Queue Progress</span>
              <span className="text-sm text-text-secondary">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-success rounded-full medical-transition"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-accent/10 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Info" size={16} className="text-accent" />
              <span className="text-sm font-medium text-accent">Token Number</span>
            </div>
            <span className="text-xl font-mono font-bold text-text-primary">{currentAppointment?.tokenNumber}</span>
          </div>

          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full"
              iconName="MessageCircle"
              iconPosition="left"
            >
              Chat with Assistant
            </Button>
            <Button
              variant="outline"
              className="w-full"
              iconName="Video"
              iconPosition="left"
            >
              Request Teleconsultation
            </Button>
          </div>
        </div>
      </div>
      {/* Appointment Details */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-xs text-text-secondary">Appointment ID</p>
            <p className="font-mono text-sm font-medium text-text-primary">{currentAppointment?.id}</p>
          </div>
          <div>
            <p className="text-xs text-text-secondary">Scheduled Time</p>
            <p className="text-sm font-medium text-text-primary">{currentAppointment?.appointmentTime}</p>
          </div>
          <div>
            <p className="text-xs text-text-secondary">Status</p>
            <p className="text-sm font-medium text-success capitalize">{currentAppointment?.status?.replace('-', ' ')}</p>
          </div>
          <div>
            <p className="text-xs text-text-secondary">Last Updated</p>
            <p className="text-sm font-medium text-text-primary">Just now</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentAppointmentCard;