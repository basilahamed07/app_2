import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActionCards = () => {
  const quickActions = [
    {
      id: 'book-appointment',
      title: 'Book New Appointment',
      description: 'Schedule with available doctors',
      icon: 'Calendar',
      color: 'primary',
      route: '/appointment-booking',
      badge: 'AI Powered'
    },
    {
      id: 'qr-join',
      title: 'Join Queue via QR',
      description: 'Scan QR code to join instantly',
      icon: 'QrCode',
      color: 'accent',
      route: '/live-queue-tracking',
      badge: 'Quick Access'
    },
    {
      id: 'emergency',
      title: 'Emergency Priority',
      description: 'Request urgent medical attention',
      icon: 'AlertTriangle',
      color: 'error',
      route: '/emergency-request',
      badge: 'Priority'
    }
  ];

  const handleActionClick = (route) => {
    if (route === '/emergency-request') {
      // Handle emergency request
      console.log('Emergency request initiated');
      return;
    }
    window.location.href = route;
  };

  const getColorClasses = (color) => {
    const colorMap = {
      primary: {
        bg: 'bg-primary/10',
        icon: 'text-primary',
        badge: 'bg-primary text-white'
      },
      accent: {
        bg: 'bg-accent/10',
        icon: 'text-accent',
        badge: 'bg-accent text-white'
      },
      error: {
        bg: 'bg-error/10',
        icon: 'text-error',
        badge: 'bg-error text-white'
      }
    };
    return colorMap?.[color];
  };

  return (
    <div className="mb-6">
      <h2 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quickActions?.map((action) => {
          const colors = getColorClasses(action?.color);
          return (
            <div
              key={action?.id}
              className="bg-surface rounded-lg medical-shadow p-6 hover:medical-shadow-lg medical-transition cursor-pointer group"
              onClick={() => handleActionClick(action?.route)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${colors?.bg} group-hover:scale-110 medical-transition`}>
                  <Icon name={action?.icon} size={24} className={colors?.icon} />
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${colors?.badge}`}>
                  {action?.badge}
                </span>
              </div>
              <h3 className="font-semibold text-text-primary mb-2 group-hover:text-primary medical-transition">
                {action?.title}
              </h3>
              <p className="text-sm text-text-secondary mb-4">
                {action?.description}
              </p>
              <div className="flex items-center justify-between">
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-0 h-auto text-primary hover:text-primary/80"
                >
                  Get Started
                </Button>
                <Icon 
                  name="ArrowRight" 
                  size={16} 
                  className="text-text-secondary group-hover:text-primary group-hover:translate-x-1 medical-transition" 
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActionCards;