import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentActivityFeed = () => {
  const [activities] = useState([
    {
      id: 1,
      type: 'appointment',
      title: 'Appointment Confirmed',
      description: 'Your appointment with Dr. Sarah Johnson has been confirmed for Jan 10, 2:30 PM',
      timestamp: '2 hours ago',
      icon: 'CheckCircle',
      color: 'success',
      actionable: false
    },
    {
      id: 2,
      type: 'prescription',
      title: 'Prescription Ready',
      description: 'Your prescription from Dr. Michael Chen is ready for download',
      timestamp: '5 hours ago',
      icon: 'FileText',
      color: 'primary',
      actionable: true,
      action: 'Download'
    },
    {
      id: 3,
      type: 'lab-result',
      title: 'Lab Results Available',
      description: 'Blood test results from Jan 8 are now available in your records',
      timestamp: '1 day ago',
      icon: 'TestTube',
      color: 'accent',
      actionable: true,
      action: 'View Results'
    },
    {
      id: 4,
      type: 'payment',
      title: 'Payment Processed',
      description: 'Payment of $150 for consultation fee has been successfully processed',
      timestamp: '2 days ago',
      icon: 'CreditCard',
      color: 'success',
      actionable: true,
      action: 'View Receipt'
    },
    {
      id: 5,
      type: 'reminder',
      title: 'Appointment Reminder',
      description: 'Don\'t forget your upcoming appointment tomorrow at 10:00 AM',
      timestamp: '3 days ago',
      icon: 'Bell',
      color: 'warning',
      actionable: false
    }
  ]);

  const handleAction = (activity) => {
    switch (activity?.action) {
      case 'Download': console.log('Downloading prescription...');
        break;
      case 'View Results': console.log('Viewing lab results...');
        break;
      case 'View Receipt': console.log('Viewing payment receipt...');
        break;
      default:
        break;
    }
  };

  const getColorClasses = (color) => {
    const colorMap = {
      success: 'text-success bg-success/10',
      primary: 'text-primary bg-primary/10',
      accent: 'text-accent bg-accent/10',
      warning: 'text-warning bg-warning/10',
      error: 'text-error bg-error/10'
    };
    return colorMap?.[color] || 'text-text-secondary bg-muted';
  };

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">Recent Activity</h2>
        <Button
          variant="ghost"
          size="sm"
          iconName="ExternalLink"
          iconPosition="right"
        >
          View All
        </Button>
      </div>
      <div className="bg-surface rounded-lg medical-shadow">
        <div className="divide-y divide-border">
          {activities?.map((activity, index) => (
            <div
              key={activity?.id}
              className={`p-4 hover:bg-muted/50 medical-transition ${
                index === 0 ? 'rounded-t-lg' : ''
              } ${index === activities?.length - 1 ? 'rounded-b-lg' : ''}`}
            >
              <div className="flex items-start space-x-4">
                <div className={`p-2 rounded-lg ${getColorClasses(activity?.color)}`}>
                  <Icon name={activity?.icon} size={20} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-text-primary text-sm mb-1">
                        {activity?.title}
                      </h3>
                      <p className="text-sm text-text-secondary mb-2 leading-relaxed">
                        {activity?.description}
                      </p>
                      <p className="text-xs text-text-secondary">
                        {activity?.timestamp}
                      </p>
                    </div>
                    
                    {activity?.actionable && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="ml-4 flex-shrink-0"
                        onClick={() => handleAction(activity)}
                      >
                        {activity?.action}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="bg-surface rounded-lg medical-shadow p-4 text-center">
          <div className="text-2xl font-bold text-primary mb-1">12</div>
          <div className="text-xs text-text-secondary">Total Appointments</div>
        </div>
        <div className="bg-surface rounded-lg medical-shadow p-4 text-center">
          <div className="text-2xl font-bold text-success mb-1">8</div>
          <div className="text-xs text-text-secondary">Completed</div>
        </div>
        <div className="bg-surface rounded-lg medical-shadow p-4 text-center">
          <div className="text-2xl font-bold text-accent mb-1">3</div>
          <div className="text-xs text-text-secondary">Prescriptions</div>
        </div>
        <div className="bg-surface rounded-lg medical-shadow p-4 text-center">
          <div className="text-2xl font-bold text-warning mb-1">2</div>
          <div className="text-xs text-text-secondary">Lab Reports</div>
        </div>
      </div>
    </div>
  );
};

export default RecentActivityFeed;