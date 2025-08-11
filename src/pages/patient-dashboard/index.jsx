import React, { useEffect, useState } from 'react';
import RoleBasedHeader from '../../components/ui/RoleBasedHeader';
import RealTimeStatusIndicator from '../../components/ui/RealTimeStatusIndicator';
import EmergencyActionPanel from '../../components/ui/EmergencyActionPanel';
import CurrentAppointmentCard from './components/CurrentAppointmentCard';
import QuickActionCards from './components/QuickActionCards';
import UpcomingAppointments from './components/UpcomingAppointments';
import RecentActivityFeed from './components/RecentActivityFeed';
import VoiceCommandFAB from './components/VoiceCommandFAB';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const PatientDashboard = () => {
  const [userRole] = useState('patient');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [weatherInfo] = useState({
    temperature: '72°F',
    condition: 'Sunny',
    icon: 'Sun'
  });

  useEffect(() => {
    // Update current time every minute
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const getGreeting = () => {
    const hour = currentTime?.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const formatDate = (date) => {
    return date?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <RoleBasedHeader userRole={userRole} onToggleSidebar={() => {}} />
      {/* Main Content */}
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="mb-4 lg:mb-0">
                <h1 className="text-2xl lg:text-3xl font-bold text-text-primary mb-2">
                  {getGreeting()}, John! 👋
                </h1>
                <p className="text-text-secondary">
                  {formatDate(currentTime)} • {currentTime?.toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                {/* Weather Widget */}
                <div className="flex items-center space-x-2 bg-surface rounded-lg px-4 py-2 medical-shadow">
                  <Icon name={weatherInfo?.icon} size={20} className="text-warning" />
                  <span className="text-sm font-medium text-text-primary">{weatherInfo?.temperature}</span>
                  <span className="text-sm text-text-secondary">{weatherInfo?.condition}</span>
                </div>
                
                {/* Real-time Status */}
                <RealTimeStatusIndicator userRole={userRole} />
              </div>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden lg:grid lg:grid-cols-12 lg:gap-8">
            {/* Left Sidebar - Quick Actions */}
            <div className="lg:col-span-3">
              <div className="sticky top-24 space-y-6">
                <QuickActionCards />
                
                {/* Health Tips Card */}
                <div className="bg-surface rounded-lg medical-shadow p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <Icon name="Lightbulb" size={20} className="text-warning" />
                    <h3 className="font-semibold text-text-primary">Health Tip</h3>
                  </div>
                  <p className="text-sm text-text-secondary mb-4">
                    Stay hydrated! Drink at least 8 glasses of water daily to maintain optimal health.
                  </p>
                  <Button variant="outline" size="sm" className="w-full">
                    More Tips
                  </Button>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-6">
              <CurrentAppointmentCard />
              <UpcomingAppointments />
            </div>

            {/* Right Sidebar - Activity & Chat */}
            <div className="lg:col-span-3">
              <div className="sticky top-24 space-y-6">
                <RecentActivityFeed />
                
                {/* Chat Assistant Card */}
                <div className="bg-surface rounded-lg medical-shadow p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <Icon name="MessageCircle" size={20} className="text-primary" />
                    <h3 className="font-semibold text-text-primary">AI Assistant</h3>
                    <div className="w-2 h-2 bg-success rounded-full animate-pulse-gentle"></div>
                  </div>
                  <p className="text-sm text-text-secondary mb-4">
                    Need help? Ask me anything about your appointments, prescriptions, or hospital services.
                  </p>
                  <Button variant="default" size="sm" className="w-full">
                    Start Chat
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="lg:hidden space-y-6">
            <CurrentAppointmentCard />
            <QuickActionCards />
            <UpcomingAppointments />
            <RecentActivityFeed />
          </div>
        </div>
      </main>
      {/* Floating Action Buttons */}
      <VoiceCommandFAB />
      <EmergencyActionPanel userRole={userRole} />
      {/* Bottom Navigation for Mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-border z-50">
        <div className="grid grid-cols-4 gap-1 p-2">
          <Button
            variant="ghost"
            size="sm"
            className="flex flex-col items-center space-y-1 p-3 text-primary"
          >
            <Icon name="Home" size={20} />
            <span className="text-xs">Dashboard</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="flex flex-col items-center space-y-1 p-3"
            onClick={() => window.location.href = '/appointment-booking'}
          >
            <Icon name="Calendar" size={20} />
            <span className="text-xs">Book</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="flex flex-col items-center space-y-1 p-3"
            onClick={() => window.location.href = '/live-queue-tracking'}
          >
            <Icon name="Clock" size={20} />
            <span className="text-xs">Queue</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="flex flex-col items-center space-y-1 p-3"
          >
            <Icon name="User" size={20} />
            <span className="text-xs">Profile</span>
          </Button>
        </div>
      </div>
      {/* Spacer for mobile bottom navigation */}
      <div className="lg:hidden h-20"></div>
    </div>
  );
};

export default PatientDashboard;