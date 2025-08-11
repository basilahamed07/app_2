import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmergencyAccessButton = ({ onEmergencyAccess }) => {
  return (
    <div className="mt-6 pt-6 border-t border-border">
      <Button
        variant="outline"
        onClick={onEmergencyAccess}
        className="w-full border-error text-error hover:bg-error hover:text-white"
      >
        <Icon name="AlertTriangle" size={16} className="mr-2" />
        Emergency Access
      </Button>
      <p className="text-xs text-text-secondary text-center mt-2">
        For urgent medical situations only - bypasses registration
      </p>
    </div>
  );
};

export default EmergencyAccessButton;