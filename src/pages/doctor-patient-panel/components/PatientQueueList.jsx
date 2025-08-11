import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PatientQueueList = ({ onPatientSelect, selectedPatientId }) => {
  const [patients, setPatients] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Mock patient queue data
    const mockPatients = [
      {
        id: 'P001',
        name: 'Sarah Johnson',
        age: 34,
        appointmentTime: '09:30 AM',
        estimatedArrival: '09:25 AM',
        status: 'arrived',
        priority: 'normal',
        appointmentType: 'Follow-up',
        chiefComplaint: 'Diabetes management review',
        lastVisit: '2025-07-15',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        waitTime: 5,
        isNew: false
      },
      {
        id: 'P002',
        name: 'Michael Rodriguez',
        age: 45,
        appointmentTime: '09:45 AM',
        estimatedArrival: '09:40 AM',
        status: 'waiting',
        priority: 'high',
        appointmentType: 'Consultation',
        chiefComplaint: 'Chest pain and shortness of breath',
        lastVisit: '2025-06-20',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        waitTime: 15,
        isNew: false
      },
      {
        id: 'P003',
        name: 'Emily Chen',
        age: 28,
        appointmentTime: '10:00 AM',
        estimatedArrival: '09:55 AM',
        status: 'en-route',
        priority: 'normal',
        appointmentType: 'New Patient',
        chiefComplaint: 'Annual physical examination',
        lastVisit: null,
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
        waitTime: 0,
        isNew: true
      },
      {
        id: 'P004',
        name: 'Robert Thompson',
        age: 62,
        appointmentTime: '10:15 AM',
        estimatedArrival: '10:10 AM',
        status: 'scheduled',
        priority: 'urgent',
        appointmentType: 'Emergency',
        chiefComplaint: 'Severe abdominal pain',
        lastVisit: '2025-05-10',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        waitTime: 0,
        isNew: false
      },
      {
        id: 'P005',
        name: 'Lisa Wang',
        age: 39,
        appointmentTime: '10:30 AM',
        estimatedArrival: '10:25 AM',
        status: 'scheduled',
        priority: 'normal',
        appointmentType: 'Follow-up',
        chiefComplaint: 'Hypertension monitoring',
        lastVisit: '2025-07-01',
        avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face',
        waitTime: 0,
        isNew: false
      }
    ];
    setPatients(mockPatients);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'arrived': return 'text-success bg-success/10';
      case 'waiting': return 'text-warning bg-warning/10';
      case 'en-route': return 'text-primary bg-primary/10';
      case 'scheduled': return 'text-text-secondary bg-muted';
      default: return 'text-text-secondary bg-muted';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'border-l-error bg-error/5';
      case 'high': return 'border-l-warning bg-warning/5';
      case 'normal': return 'border-l-primary bg-primary/5';
      default: return 'border-l-border bg-surface';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'arrived': return 'CheckCircle';
      case 'waiting': return 'Clock';
      case 'en-route': return 'Navigation';
      case 'scheduled': return 'Calendar';
      default: return 'User';
    }
  };

  const filteredPatients = patients?.filter(patient => {
    if (filter === 'all') return true;
    if (filter === 'arrived') return patient?.status === 'arrived';
    if (filter === 'waiting') return patient?.status === 'waiting';
    if (filter === 'urgent') return patient?.priority === 'urgent' || patient?.priority === 'high';
    return true;
  });

  const handleCallNext = () => {
    const nextPatient = patients?.find(p => p?.status === 'arrived' || p?.status === 'waiting');
    if (nextPatient) {
      console.log(`Calling patient: ${nextPatient?.name}`);
    }
  };

  return (
    <div className="h-full flex flex-col bg-surface">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary">Patient Queue</h2>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-text-secondary">
              {filteredPatients?.length} patients
            </span>
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {[
            { key: 'all', label: 'All', count: patients?.length },
            { key: 'arrived', label: 'Arrived', count: patients?.filter(p => p?.status === 'arrived')?.length },
            { key: 'waiting', label: 'Waiting', count: patients?.filter(p => p?.status === 'waiting')?.length },
            { key: 'urgent', label: 'Urgent', count: patients?.filter(p => p?.priority === 'urgent' || p?.priority === 'high')?.length }
          ]?.map(tab => (
            <button
              key={tab?.key}
              onClick={() => setFilter(tab?.key)}
              className={`flex-1 py-2 px-3 rounded-md text-sm font-medium medical-transition ${
                filter === tab?.key
                  ? 'bg-surface text-text-primary medical-shadow'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {tab?.label}
              {tab?.count > 0 && (
                <span className={`ml-1 text-xs ${
                  filter === tab?.key ? 'text-primary' : 'text-text-secondary'
                }`}>
                  ({tab?.count})
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      {/* Quick Actions */}
      <div className="p-4 border-b border-border">
        <div className="flex space-x-2">
          <Button
            variant="default"
            size="sm"
            onClick={handleCallNext}
            iconName="Phone"
            iconPosition="left"
            className="flex-1"
          >
            Call Next
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Mic"
            iconPosition="left"
          >
            Voice Call
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="RefreshCw"
          >
          </Button>
        </div>
      </div>
      {/* Patient List */}
      <div className="flex-1 overflow-y-auto">
        {filteredPatients?.length > 0 ? (
          <div className="space-y-2 p-4">
            {filteredPatients?.map((patient) => (
              <div
                key={patient?.id}
                onClick={() => onPatientSelect(patient)}
                className={`p-4 rounded-lg border-l-4 cursor-pointer medical-transition hover:medical-shadow ${
                  getPriorityColor(patient?.priority)
                } ${
                  selectedPatientId === patient?.id 
                    ? 'ring-2 ring-primary ring-opacity-50' :'hover:bg-muted/50'
                }`}
              >
                <div className="flex items-start space-x-3">
                  {/* Avatar */}
                  <div className="relative">
                    <img
                      src={patient?.avatar}
                      alt={patient?.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    {patient?.isNew && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full flex items-center justify-center">
                        <span className="text-xs text-white font-bold">N</span>
                      </div>
                    )}
                  </div>

                  {/* Patient Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-text-primary truncate">
                        {patient?.name}
                      </h3>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(patient?.status)}`}>
                        <Icon name={getStatusIcon(patient?.status)} size={12} className="inline mr-1" />
                        {patient?.status}
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-text-secondary mb-2">
                      <span>Age: {patient?.age}</span>
                      <span>•</span>
                      <span>{patient?.appointmentTime}</span>
                      {patient?.waitTime > 0 && (
                        <>
                          <span>•</span>
                          <span className="text-warning">Wait: {patient?.waitTime}min</span>
                        </>
                      )}
                    </div>

                    <div className="mb-2">
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                        {patient?.appointmentType}
                      </span>
                    </div>

                    <p className="text-sm text-text-primary line-clamp-2">
                      {patient?.chiefComplaint}
                    </p>

                    {patient?.lastVisit && (
                      <p className="text-xs text-text-secondary mt-1">
                        Last visit: {new Date(patient.lastVisit)?.toLocaleDateString()}
                      </p>
                    )}
                  </div>

                  {/* Priority Indicator */}
                  {(patient?.priority === 'urgent' || patient?.priority === 'high') && (
                    <div className="flex-shrink-0">
                      <Icon 
                        name="AlertTriangle" 
                        size={16} 
                        className={patient?.priority === 'urgent' ? 'text-error' : 'text-warning'} 
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="text-center">
              <Icon name="Users" size={48} className="mx-auto mb-4 text-text-secondary opacity-50" />
              <h3 className="text-lg font-medium text-text-primary mb-2">No patients found</h3>
              <p className="text-text-secondary">
                {filter === 'all' ?'No patients scheduled for today' 
                  : `No patients in ${filter} status`
                }
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientQueueList;