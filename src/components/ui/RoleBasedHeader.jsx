import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const RoleBasedHeader = ({ userRole = 'patient', isCollapsed = false, onToggleSidebar }) => {
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Mock real-time notifications
  useEffect(() => {
    const mockNotifications = {
      patient: [
        { id: 1, type: 'queue', message: 'Your appointment is in 15 minutes', time: '2 min ago' },
        { id: 2, type: 'reminder', message: 'Please arrive 10 minutes early', time: '1 hour ago' }
      ],
      doctor: [
        { id: 1, type: 'patient', message: 'New patient checked in', time: '1 min ago' },
        { id: 2, type: 'emergency', message: 'Emergency patient in queue', time: '5 min ago' }
      ],
      admin: [
        { id: 1, type: 'system', message: 'Queue capacity at 85%', time: '3 min ago' },
        { id: 2, type: 'alert', message: 'Doctor availability updated', time: '10 min ago' }
      ]
    };
    setNotifications(mockNotifications?.[userRole] || []);
  }, [userRole]);

  const getNavigationItems = () => {
    const navigationMap = {
      patient: [
        { label: 'Dashboard', path: '/patient-dashboard', icon: 'Home' },
        { label: 'Book Appointment', path: '/appointment-booking', icon: 'Calendar' },
        { label: 'Queue Status', path: '/live-queue-tracking', icon: 'Clock' },
        { label: 'Profile', path: '/patient-profile', icon: 'User' }
      ],
      doctor: [
        { label: 'Patient Panel', path: '/doctor-patient-panel', icon: 'Users' },
        { label: 'Schedule', path: '/doctor-schedule', icon: 'Calendar' },
        { label: 'Queue', path: '/live-queue-tracking', icon: 'Clock' },
        { label: 'Reports', path: '/doctor-reports', icon: 'FileText' }
      ],
      admin: [
        { label: 'Analytics', path: '/hospital-admin-analytics-dashboard', icon: 'BarChart3' },
        { label: 'Queue Management', path: '/admin-queue-management', icon: 'Users' },
        { label: 'Staff', path: '/admin-staff', icon: 'UserCheck' },
        { label: 'Settings', path: '/admin-settings', icon: 'Settings' }
      ]
    };
    return navigationMap?.[userRole] || [];
  };

  const getRoleTitle = () => {
    const roleTitles = {
      patient: 'Patient Portal',
      doctor: 'Clinical Dashboard',
      admin: 'Administrative Control'
    };
    return roleTitles?.[userRole] || 'QueueFree Healthcare';
  };

  const handleNavigation = (path) => {
    window.location.href = path;
    setShowMobileMenu(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    window.location.href = '/patient-login-registration';
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface border-b border-border medical-shadow">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-4">
          {onToggleSidebar && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleSidebar}
              className="lg:hidden"
            >
              <Icon name="Menu" size={20} />
            </Button>
          )}
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
              <Icon name="Heart" size={20} color="white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-semibold text-text-primary">QueueFree</h1>
              <p className="text-xs text-text-secondary">{getRoleTitle()}</p>
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {getNavigationItems()?.slice(0, 4)?.map((item) => (
            <Button
              key={item?.path}
              variant="ghost"
              onClick={() => handleNavigation(item?.path)}
              className="flex items-center space-x-2 px-3 py-2 medical-transition hover:bg-muted"
            >
              <Icon name={item?.icon} size={16} />
              <span className="text-sm font-medium">{item?.label}</span>
            </Button>
          ))}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-2">
          {/* Real-time Status Indicator */}
          <div className="hidden md:flex items-center space-x-2 px-3 py-1 bg-success/10 rounded-full">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse-gentle"></div>
            <span className="text-xs font-medium text-success">Live</span>
          </div>

          {/* Notifications */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative"
            >
              <Icon name="Bell" size={20} />
              {notifications?.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-white text-xs rounded-full flex items-center justify-center">
                  {notifications?.length}
                </span>
              )}
            </Button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 top-12 w-80 bg-popover border border-border rounded-lg medical-shadow-lg z-60">
                <div className="p-4 border-b border-border">
                  <h3 className="font-semibold text-text-primary">Notifications</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications?.length > 0 ? (
                    notifications?.map((notification) => (
                      <div key={notification?.id} className="p-4 border-b border-border last:border-b-0 hover:bg-muted medical-transition">
                        <p className="text-sm text-text-primary">{notification?.message}</p>
                        <p className="text-xs text-text-secondary mt-1">{notification?.time}</p>
                      </div>
                    ))
                  ) : (
                    <div className="p-4 text-center text-text-secondary">
                      <Icon name="Bell" size={24} className="mx-auto mb-2 opacity-50" />
                      <p className="text-sm">No new notifications</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Emergency Action Button */}
          <Button
            variant="outline"
            size="sm"
            className="hidden md:flex items-center space-x-2 border-error text-error hover:bg-error hover:text-white"
          >
            <Icon name="AlertTriangle" size={16} />
            <span className="text-sm">Emergency</span>
          </Button>

          {/* User Menu */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="lg:hidden"
            >
              <Icon name="MoreVertical" size={20} />
            </Button>
            
            <Button
              variant="ghost"
              onClick={handleLogout}
              className="hidden lg:flex items-center space-x-2 px-3 py-2"
            >
              <Icon name="LogOut" size={16} />
              <span className="text-sm">Logout</span>
            </Button>
          </div>
        </div>
      </div>
      {/* Mobile Menu Overlay */}
      {showMobileMenu && (
        <div className="lg:hidden absolute top-16 left-0 right-0 bg-surface border-b border-border medical-shadow-lg z-50">
          <nav className="p-4 space-y-2">
            {getNavigationItems()?.map((item) => (
              <Button
                key={item?.path}
                variant="ghost"
                onClick={() => handleNavigation(item?.path)}
                className="w-full justify-start space-x-3 p-3"
              >
                <Icon name={item?.icon} size={20} />
                <span>{item?.label}</span>
              </Button>
            ))}
            <div className="border-t border-border pt-2 mt-4">
              <Button
                variant="ghost"
                onClick={handleLogout}
                className="w-full justify-start space-x-3 p-3 text-error"
              >
                <Icon name="LogOut" size={20} />
                <span>Logout</span>
              </Button>
            </div>
          </nav>
        </div>
      )}
      {/* Click outside to close dropdowns */}
      {(showNotifications || showMobileMenu) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setShowNotifications(false);
            setShowMobileMenu(false);
          }}
        />
      )}
    </header>
  );
};

export default RoleBasedHeader;