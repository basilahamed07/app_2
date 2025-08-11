import React from 'react';
import Icon from '../../../components/AppIcon';

const HospitalBranding = () => {
  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mx-auto mb-4 medical-shadow">
        <Icon name="Heart" size={32} color="white" />
      </div>
      <h1 className="text-3xl font-semibold text-text-primary mb-2">QueueFree Healthcare</h1>
      <p className="text-text-secondary mb-4">Smart queue management for better healthcare</p>
      
      {/* Real-time status indicator */}
      <div className="flex items-center justify-center space-x-2 text-sm">
        <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
        <span className="text-success font-medium">System Online</span>
        <span className="text-text-secondary">•</span>
        <span className="text-text-secondary">12 doctors available</span>
      </div>
    </div>
  );
};

export default HospitalBranding;