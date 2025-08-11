import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UpcomingAppointments = () => {
  const [appointments, setAppointments] = useState([
    {
      id: 'APT-2025-002',
      department: 'Orthopedics',
      doctor: 'Dr. Michael Chen',
      date: '2025-01-12',
      time: '10:00 AM',
      type: 'Follow-up',
      status: 'confirmed',
      location: 'Building A, Floor 3, Room 301',
      estimatedDuration: '30 min',
      canReschedule: true,
      canCancel: true,
      daysUntil: 2
    },
    {
      id: 'APT-2025-003',
      department: 'Dermatology',
      doctor: 'Dr. Emily Rodriguez',
      date: '2025-01-15',
      time: '2:15 PM',
      type: 'Consultation',
      status: 'pending',
      location: 'Building B, Floor 2, Room 205',
      estimatedDuration: '45 min',
      canReschedule: true,
      canCancel: true,
      daysUntil: 5
    },
    {
      id: 'APT-2025-004',
      department: 'Laboratory',
      doctor: 'Lab Technician',
      date: '2025-01-18',
      time: '8:30 AM',
      type: 'Blood Test',
      status: 'confirmed',
      location: 'Building C, Ground Floor',
      estimatedDuration: '15 min',
      canReschedule: false,
      canCancel: true,
      daysUntil: 8
    }
  ]);

  const handleReschedule = (appointmentId) => {
    console.log('Reschedule appointment:', appointmentId);
    // Navigate to reschedule page
  };

  const handleCancel = (appointmentId) => {
    console.log('Cancel appointment:', appointmentId);
    setAppointments(prev => prev.filter(apt => apt.id !== appointmentId));
  };

  const handleTeleconsultation = (appointmentId) => {
    console.log('Convert to teleconsultation:', appointmentId);
  };

  const getDepartmentIcon = (department) => {
    const iconMap = {
      'Orthopedics': 'Bone',
      'Dermatology': 'Sparkles',
      'Laboratory': 'TestTube',
      'Cardiology': 'Heart',
      'Neurology': 'Brain'
    };
    return iconMap[department] || 'Stethoscope';
  };

  const getStatusColor = (status) => {
    const colorMap = {
      'confirmed': 'text-success bg-success/10',
      'pending': 'text-warning bg-warning/10',
      'cancelled': 'text-error bg-error/10'
    };
    return colorMap[status] || 'text-text-secondary bg-muted';
  };

  const getCountdownText = (daysUntil) => {
    if (daysUntil === 0) return 'Today';
    if (daysUntil === 1) return 'Tomorrow';
    return `${daysUntil} days`;
  };

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">Upcoming Appointments</h2>
        <Button
          variant="ghost"
          size="sm"
          iconName="Plus"
          iconPosition="left"
          onClick={() => window.location.href = '/appointment-booking'}
        >
          Book New
        </Button>
      </div>

      <div className="space-y-4">
        {appointments.length > 0 ? (
          appointments.map((appointment) => (
            <div
              key={appointment.id}
              className="bg-surface rounded-lg medical-shadow p-6 hover:medical-shadow-lg medical-transition"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Icon 
                      name={getDepartmentIcon(appointment.department)} 
                      size={24} 
                      className="text-primary" 
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold text-text-primary">{appointment.department}</h3>
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(appointment.status)}`}>
                        {appointment.status}
                      </span>
                    </div>
                    <p className="text-sm text-text-secondary mb-1">{appointment.doctor}</p>
                    <p className="text-xs text-text-secondary">{appointment.type}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="bg-accent/10 px-3 py-1 rounded-full mb-2">
                    <span className="text-sm font-medium text-accent">
                      {getCountdownText(appointment.daysUntil)}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-text-primary">{appointment.time}</p>
                  <p className="text-xs text-text-secondary">{appointment.date}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="flex items-center space-x-2">
                  <Icon name="MapPin" size={16} className="text-text-secondary" />
                  <span className="text-sm text-text-secondary">{appointment.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={16} className="text-text-secondary" />
                  <span className="text-sm text-text-secondary">{appointment.estimatedDuration}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center space-x-2">
                  {appointment.canReschedule && (
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Calendar"
                      iconPosition="left"
                      onClick={() => handleReschedule(appointment.id)}
                    >
                      Reschedule
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Video"
                    iconPosition="left"
                    onClick={() => handleTeleconsultation(appointment.id)}
                  >
                    Teleconsult
                  </Button>
                </div>
                
                {appointment.canCancel && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-error hover:text-error hover:bg-error/10"
                    iconName="X"
                    iconPosition="left"
                    onClick={() => handleCancel(appointment.id)}
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="bg-surface rounded-lg medical-shadow p-8 text-center">
            <Icon name="Calendar" size={48} className="mx-auto mb-4 text-text-secondary opacity-50" />
            <h3 className="text-lg font-semibold text-text-primary mb-2">No Upcoming Appointments</h3>
            <p className="text-text-secondary mb-4">Schedule your next appointment to get started</p>
            <Button
              variant="default"
              iconName="Plus"
              iconPosition="left"
              onClick={() => window.location.href = '/appointment-booking'}
            >
              Book Appointment
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UpcomingAppointments;