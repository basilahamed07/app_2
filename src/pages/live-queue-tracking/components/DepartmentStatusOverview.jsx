import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const DepartmentStatusOverview = ({ departments, currentDepartment }) => {
  const [expandedDepartment, setExpandedDepartment] = useState(null);
  const [sortBy, setSortBy] = useState('wait-time');

  const sortOptions = [
    { value: 'wait-time', label: 'Wait Time' },
    { value: 'queue-length', label: 'Queue Length' },
    { value: 'availability', label: 'Availability' }
  ];

  const getDepartmentIcon = (department) => {
    const iconMap = {
      'cardiology': 'Heart',
      'neurology': 'Brain',
      'orthopedics': 'Bone',
      'pediatrics': 'Baby',
      'dermatology': 'Scan',
      'ophthalmology': 'Eye',
      'radiology': 'Zap',
      'laboratory': 'TestTube',
      'pharmacy': 'Pill',
      'emergency': 'AlertTriangle'
    };
    return iconMap?.[department?.toLowerCase()] || 'Building';
  };

  const getWaitTimeColor = (waitTime) => {
    if (waitTime <= 15) return 'text-success';
    if (waitTime <= 30) return 'text-warning';
    return 'text-error';
  };

  const getAvailabilityColor = (availability) => {
    if (availability >= 80) return 'text-success';
    if (availability >= 50) return 'text-warning';
    return 'text-error';
  };

  const getQueueStatusColor = (queueLength, capacity) => {
    const utilization = (queueLength / capacity) * 100;
    if (utilization <= 60) return 'text-success';
    if (utilization <= 85) return 'text-warning';
    return 'text-error';
  };

  const sortDepartments = (departments) => {
    return [...departments]?.sort((a, b) => {
      switch (sortBy) {
        case 'wait-time':
          return a?.avgWaitTime - b?.avgWaitTime;
        case 'queue-length':
          return a?.currentQueue - b?.currentQueue;
        case 'availability':
          return b?.availability - a?.availability;
        default:
          return 0;
      }
    });
  };

  const sortedDepartments = sortDepartments(departments);

  return (
    <div className="bg-surface rounded-2xl p-6 medical-shadow border border-border">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">Department Overview</h3>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-text-secondary">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e?.target?.value)}
            className="text-sm border border-border rounded px-2 py-1 bg-surface"
          >
            {sortOptions?.map((option) => (
              <option key={option?.value} value={option?.value}>
                {option?.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="space-y-3">
        {sortedDepartments?.map((dept) => {
          const isCurrentDept = dept?.id === currentDepartment;
          const isExpanded = expandedDepartment === dept?.id;
          
          return (
            <div
              key={dept?.id}
              className={`border rounded-lg medical-transition ${
                isCurrentDept 
                  ? 'border-primary bg-primary/5' :'border-border hover:border-primary/30'
              }`}
            >
              <button
                onClick={() => setExpandedDepartment(isExpanded ? null : dept?.id)}
                className="w-full p-4 text-left"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${isCurrentDept ? 'bg-primary text-white' : 'bg-muted'}`}>
                      <Icon name={getDepartmentIcon(dept?.name)} size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-text-primary flex items-center space-x-2">
                        <span>{dept?.name}</span>
                        {isCurrentDept && (
                          <span className="px-2 py-1 bg-primary text-white text-xs rounded-full">
                            Current
                          </span>
                        )}
                      </h4>
                      <p className="text-sm text-text-secondary">{dept?.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className={`font-semibold ${getWaitTimeColor(dept?.avgWaitTime)}`}>
                        {dept?.avgWaitTime}m
                      </div>
                      <div className="text-xs text-text-secondary">Avg Wait</div>
                    </div>
                    
                    <div className="text-right">
                      <div className={`font-semibold ${getQueueStatusColor(dept?.currentQueue, dept?.capacity)}`}>
                        {dept?.currentQueue}/{dept?.capacity}
                      </div>
                      <div className="text-xs text-text-secondary">Queue</div>
                    </div>
                    
                    <Icon 
                      name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
                      size={16} 
                      className="text-text-secondary" 
                    />
                  </div>
                </div>
              </button>
              {isExpanded && (
                <div className="px-4 pb-4 border-t border-border animate-slide-in">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                    <div className="text-center">
                      <div className={`text-lg font-bold ${getAvailabilityColor(dept?.availability)}`}>
                        {dept?.availability}%
                      </div>
                      <div className="text-xs text-text-secondary">Available</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-lg font-bold text-text-primary">
                        {dept?.activeDoctors}/{dept?.totalDoctors}
                      </div>
                      <div className="text-xs text-text-secondary">Doctors</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">
                        {dept?.completedToday}
                      </div>
                      <div className="text-xs text-text-secondary">Completed</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-lg font-bold text-accent">
                        {dept?.efficiency}%
                      </div>
                      <div className="text-xs text-text-secondary">Efficiency</div>
                    </div>
                  </div>

                  {/* Doctor List */}
                  <div className="mt-4">
                    <h5 className="font-medium text-text-primary mb-2">Available Doctors</h5>
                    <div className="space-y-2">
                      {dept?.doctors?.slice(0, 3)?.map((doctor) => (
                        <div key={doctor?.id} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                          <div className="flex items-center space-x-2">
                            <div className={`w-2 h-2 rounded-full ${doctor?.status === 'available' ? 'bg-success' : doctor?.status === 'busy' ? 'bg-error' : 'bg-warning'}`}></div>
                            <span className="text-sm font-medium">{doctor?.name}</span>
                          </div>
                          <div className="text-xs text-text-secondary">
                            {doctor?.nextAvailable}
                          </div>
                        </div>
                      ))}
                      {dept?.doctors?.length > 3 && (
                        <div className="text-xs text-text-secondary text-center">
                          +{dept?.doctors?.length - 3} more doctors
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="mt-4 flex space-x-2">
                    <button className="px-3 py-1 bg-primary text-white rounded text-sm hover:bg-primary/90 medical-transition">
                      Book Here
                    </button>
                    <button className="px-3 py-1 border border-border rounded text-sm hover:bg-muted medical-transition">
                      View Details
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {/* Summary Statistics */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="text-lg font-bold text-success">
              {departments?.filter(d => d?.avgWaitTime <= 15)?.length}
            </div>
            <div className="text-xs text-text-secondary">Low Wait</div>
          </div>
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="text-lg font-bold text-warning">
              {departments?.filter(d => d?.avgWaitTime > 15 && d?.avgWaitTime <= 30)?.length}
            </div>
            <div className="text-xs text-text-secondary">Medium Wait</div>
          </div>
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="text-lg font-bold text-error">
              {departments?.filter(d => d?.avgWaitTime > 30)?.length}
            </div>
            <div className="text-xs text-text-secondary">High Wait</div>
          </div>
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="text-lg font-bold text-primary">
              {Math.round(departments?.reduce((acc, d) => acc + d?.efficiency, 0) / departments?.length)}%
            </div>
            <div className="text-xs text-text-secondary">Avg Efficiency</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepartmentStatusOverview;