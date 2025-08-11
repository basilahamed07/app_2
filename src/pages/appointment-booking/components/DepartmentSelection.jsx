import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DepartmentSelection = ({ selectedDepartment, onDepartmentSelect, onNext }) => {
  const departments = [
    {
      id: 'opd',
      name: 'General OPD',
      icon: 'Stethoscope',
      description: 'General consultation and routine check-ups',
      waitTime: '15-30 min',
      available: true,
      color: 'bg-blue-50 border-blue-200 text-blue-700'
    },
    {
      id: 'cardiology',
      name: 'Cardiology',
      icon: 'Heart',
      description: 'Heart and cardiovascular conditions',
      waitTime: '45-60 min',
      available: true,
      color: 'bg-red-50 border-red-200 text-red-700'
    },
    {
      id: 'radiology',
      name: 'Radiology',
      icon: 'Scan',
      description: 'X-rays, CT scans, and imaging services',
      waitTime: '20-35 min',
      available: true,
      color: 'bg-purple-50 border-purple-200 text-purple-700'
    },
    {
      id: 'labs',
      name: 'Laboratory',
      icon: 'TestTube',
      description: 'Blood tests and diagnostic services',
      waitTime: '10-20 min',
      available: true,
      color: 'bg-green-50 border-green-200 text-green-700'
    },
    {
      id: 'orthopedics',
      name: 'Orthopedics',
      icon: 'Bone',
      description: 'Bone, joint, and muscle conditions',
      waitTime: '30-45 min',
      available: true,
      color: 'bg-orange-50 border-orange-200 text-orange-700'
    },
    {
      id: 'dermatology',
      name: 'Dermatology',
      icon: 'Sparkles',
      description: 'Skin, hair, and nail conditions',
      waitTime: '25-40 min',
      available: false,
      color: 'bg-pink-50 border-pink-200 text-pink-700'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-xl font-semibold text-text-primary mb-2">
          Select Department
        </h3>
        <p className="text-text-secondary">
          Choose the department you need to visit
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {departments?.map((dept) => (
          <button
            key={dept?.id}
            onClick={() => dept?.available && onDepartmentSelect(dept)}
            disabled={!dept?.available}
            className={`p-4 rounded-lg border-2 medical-transition text-left relative ${
              selectedDepartment?.id === dept?.id
                ? 'border-primary bg-primary/10'
                : dept?.available
                ? 'border-border hover:border-primary/50 hover:bg-muted' :'border-border bg-muted/50 opacity-50 cursor-not-allowed'
            }`}
          >
            {!dept?.available && (
              <div className="absolute top-2 right-2">
                <span className="text-xs bg-error text-white px-2 py-1 rounded-full">
                  Unavailable
                </span>
              </div>
            )}
            
            <div className="flex items-start space-x-3">
              <div className={`p-3 rounded-lg ${dept?.color}`}>
                <Icon name={dept?.icon} size={24} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-text-primary mb-1">
                  {dept?.name}
                </h4>
                <p className="text-sm text-text-secondary mb-2">
                  {dept?.description}
                </p>
                {dept?.available && (
                  <div className="flex items-center space-x-2">
                    <Icon name="Clock" size={14} className="text-text-secondary" />
                    <span className="text-xs text-text-secondary">
                      Wait: {dept?.waitTime}
                    </span>
                  </div>
                )}
              </div>
            </div>
            
            {selectedDepartment?.id === dept?.id && (
              <div className="absolute top-2 right-2">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="Check" size={14} color="white" />
                </div>
              </div>
            )}
          </button>
        ))}
      </div>
      {selectedDepartment && (
        <div className="flex justify-end pt-4 border-t border-border">
          <Button onClick={onNext} iconName="ArrowRight" iconPosition="right">
            Continue to Doctor Selection
          </Button>
        </div>
      )}
    </div>
  );
};

export default DepartmentSelection;