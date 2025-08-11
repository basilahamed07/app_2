import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustBadges = [
    {
      id: 'hipaa',
      label: 'HIPAA Compliant',
      icon: 'Shield',
      description: 'Your health data is protected'
    },
    {
      id: 'ssl',
      label: 'SSL Secured',
      icon: 'Lock',
      description: 'End-to-end encryption'
    },
    {
      id: 'certified',
      label: 'Medical Certified',
      icon: 'Award',
      description: 'Healthcare industry certified'
    }
  ];

  return (
    <div className="mt-8 pt-6 border-t border-border">
      <div className="text-center mb-4">
        <h3 className="text-sm font-medium text-text-primary mb-2">Your Privacy & Security</h3>
        <p className="text-xs text-text-secondary">We protect your health information with industry-leading security</p>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {trustBadges?.map((badge) => (
          <div key={badge?.id} className="text-center">
            <div className="w-10 h-10 bg-success/10 rounded-lg mx-auto mb-2 flex items-center justify-center">
              <Icon name={badge?.icon} size={16} className="text-success" />
            </div>
            <h4 className="text-xs font-medium text-text-primary">{badge?.label}</h4>
            <p className="text-xs text-text-secondary mt-1">{badge?.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustSignals;