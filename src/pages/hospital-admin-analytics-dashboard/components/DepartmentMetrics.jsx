import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DepartmentMetrics = ({ className = '' }) => {
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const departmentData = [
    {
      id: 'cardiology',
      name: 'Cardiology',
      patients: 45,
      avgWait: '18 min',
      satisfaction: 4.8,
      capacity: 85,
      doctors: 6,
      status: 'optimal'
    },
    {
      id: 'orthopedics',
      name: 'Orthopedics',
      patients: 32,
      avgWait: '25 min',
      satisfaction: 4.6,
      capacity: 70,
      doctors: 4,
      status: 'good'
    },
    {
      id: 'neurology',
      name: 'Neurology',
      patients: 28,
      avgWait: '35 min',
      satisfaction: 4.4,
      capacity: 95,
      doctors: 3,
      status: 'busy'
    },
    {
      id: 'emergency',
      name: 'Emergency',
      patients: 67,
      avgWait: '12 min',
      satisfaction: 4.2,
      capacity: 90,
      doctors: 8,
      status: 'critical'
    },
    {
      id: 'pediatrics',
      name: 'Pediatrics',
      patients: 23,
      avgWait: '15 min',
      satisfaction: 4.9,
      capacity: 60,
      doctors: 5,
      status: 'optimal'
    }
  ];

  const getStatusColor = (status) => {
    const colors = {
      optimal: 'text-success bg-success/10',
      good: 'text-primary bg-primary/10',
      busy: 'text-warning bg-warning/10',
      critical: 'text-error bg-error/10'
    };
    return colors?.[status] || colors?.good;
  };

  const getCapacityColor = (capacity) => {
    if (capacity >= 90) return 'bg-error';
    if (capacity >= 75) return 'bg-warning';
    return 'bg-success';
  };

  return (
    <div className={`bg-surface rounded-lg p-6 medical-shadow ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">Department Metrics</h3>
        <div className="flex items-center space-x-2">
          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e?.target?.value)}
            className="text-sm border border-border rounded-lg px-3 py-1 bg-input"
          >
            <option value="all">All Departments</option>
            {departmentData?.map(dept => (
              <option key={dept?.id} value={dept?.id}>{dept?.name}</option>
            ))}
          </select>
          <Button variant="outline" size="sm" iconName="Download">
            Export
          </Button>
        </div>
      </div>
      <div className="space-y-4">
        {departmentData?.map((dept) => (
          <div key={dept?.id} className="p-4 border border-border rounded-lg hover:bg-muted/50 medical-transition">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <h4 className="font-semibold text-text-primary">{dept?.name}</h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(dept?.status)}`}>
                  {dept?.status}
                </span>
              </div>
              <div className="flex items-center space-x-4 text-sm text-text-secondary">
                <span>{dept?.doctors} doctors</span>
                <span>{dept?.patients} patients</span>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-xs text-text-secondary mb-1">Avg Wait</p>
                <p className="font-semibold text-text-primary">{dept?.avgWait}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-text-secondary mb-1">Satisfaction</p>
                <div className="flex items-center justify-center space-x-1">
                  <Icon name="Star" size={14} className="text-warning fill-current" />
                  <span className="font-semibold text-text-primary">{dept?.satisfaction}</span>
                </div>
              </div>
              <div className="text-center">
                <p className="text-xs text-text-secondary mb-1">Capacity</p>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-12 h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${getCapacityColor(dept?.capacity)}`}
                      style={{ width: `${dept?.capacity}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-medium">{dept?.capacity}%</span>
                </div>
              </div>
              <div className="text-center">
                <Button variant="ghost" size="sm" iconName="MoreHorizontal">
                  Actions
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DepartmentMetrics;