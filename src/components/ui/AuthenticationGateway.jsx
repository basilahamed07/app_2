import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const AuthenticationGateway = ({ onAuthenticated }) => {
  const [authMode, setAuthMode] = useState('login');
  const [userType, setUserType] = useState('patient');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    phone: '',
    patientId: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showQRScanner, setShowQRScanner] = useState(false);

  useEffect(() => {
    // Check for existing authentication
    const savedRole = localStorage.getItem('userRole');
    if (savedRole && onAuthenticated) {
      onAuthenticated(savedRole);
    }
  }, [onAuthenticated]);

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else if (formData?.password?.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (authMode === 'register') {
      if (!formData?.fullName) {
        newErrors.fullName = 'Full name is required';
      }
      if (!formData?.phone) {
        newErrors.phone = 'Phone number is required';
      }
      if (formData?.password !== formData?.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      localStorage.setItem('userRole', userType);
      localStorage.setItem('userEmail', formData?.email);
      setLoading(false);
      
      if (onAuthenticated) {
        onAuthenticated(userType);
      }
    }, 1500);
  };

  const handleQRLogin = () => {
    setShowQRScanner(true);
    // Simulate QR scan success
    setTimeout(() => {
      localStorage.setItem('userRole', 'patient');
      setShowQRScanner(false);
      if (onAuthenticated) {
        onAuthenticated('patient');
      }
    }, 2000);
  };

  const handleEmergencyAccess = () => {
    localStorage.setItem('userRole', 'emergency');
    if (onAuthenticated) {
      onAuthenticated('emergency');
    }
  };

  const getUserTypeOptions = () => [
    { value: 'patient', label: 'Patient', icon: 'User' },
    { value: 'doctor', label: 'Doctor', icon: 'Stethoscope' },
    { value: 'admin', label: 'Administrator', icon: 'Shield' }
  ];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mx-auto mb-4">
            <Icon name="Heart" size={32} color="white" />
          </div>
          <h1 className="text-3xl font-semibold text-text-primary mb-2">QueueFree Healthcare</h1>
          <p className="text-text-secondary">Streamlined healthcare queue management</p>
        </div>

        {/* QR Scanner Modal */}
        {showQRScanner && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-100 p-4">
            <div className="bg-surface rounded-lg p-6 w-full max-w-sm text-center">
              <div className="w-48 h-48 bg-muted rounded-lg mx-auto mb-4 flex items-center justify-center">
                <div className="animate-pulse">
                  <Icon name="QrCode" size={64} className="text-primary" />
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-2">Scanning QR Code...</h3>
              <p className="text-text-secondary text-sm mb-4">Point your camera at the QR code</p>
              <Button
                variant="outline"
                onClick={() => setShowQRScanner(false)}
                className="w-full"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Main Form */}
        <div className="bg-surface rounded-lg medical-shadow p-6">
          {/* User Type Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-text-primary mb-3">
              I am a:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {getUserTypeOptions()?.map((type) => (
                <button
                  key={type?.value}
                  type="button"
                  onClick={() => setUserType(type?.value)}
                  className={`p-3 rounded-lg border medical-transition text-center ${
                    userType === type?.value
                      ? 'border-primary bg-primary/10 text-primary' :'border-border hover:border-primary/50'
                  }`}
                >
                  <Icon name={type?.icon} size={20} className="mx-auto mb-1" />
                  <span className="text-xs font-medium">{type?.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Auth Mode Toggle */}
          <div className="flex bg-muted rounded-lg p-1 mb-6">
            <button
              type="button"
              onClick={() => setAuthMode('login')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium medical-transition ${
                authMode === 'login' ?'bg-surface text-text-primary medical-shadow' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('register')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium medical-transition ${
                authMode === 'register' ?'bg-surface text-text-primary medical-shadow' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              Register
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {authMode === 'register' && (
              <Input
                label="Full Name"
                type="text"
                name="fullName"
                value={formData?.fullName}
                onChange={handleInputChange}
                error={errors?.fullName}
                placeholder="Enter your full name"
                required
              />
            )}

            <Input
              label="Email Address"
              type="email"
              name="email"
              value={formData?.email}
              onChange={handleInputChange}
              error={errors?.email}
              placeholder="Enter your email"
              required
            />

            {authMode === 'register' && (
              <Input
                label="Phone Number"
                type="tel"
                name="phone"
                value={formData?.phone}
                onChange={handleInputChange}
                error={errors?.phone}
                placeholder="Enter your phone number"
                required
              />
            )}

            <Input
              label="Password"
              type="password"
              name="password"
              value={formData?.password}
              onChange={handleInputChange}
              error={errors?.password}
              placeholder="Enter your password"
              required
            />

            {authMode === 'register' && (
              <Input
                label="Confirm Password"
                type="password"
                name="confirmPassword"
                value={formData?.confirmPassword}
                onChange={handleInputChange}
                error={errors?.confirmPassword}
                placeholder="Confirm your password"
                required
              />
            )}

            <Button
              type="submit"
              loading={loading}
              className="w-full"
              size="lg"
            >
              {authMode === 'login' ? 'Sign In' : 'Create Account'}
            </Button>
          </form>

          {/* Alternative Login Methods */}
          {authMode === 'login' && (
            <div className="mt-6 space-y-3">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-surface text-text-secondary">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  onClick={handleQRLogin}
                  className="flex items-center justify-center space-x-2"
                >
                  <Icon name="QrCode" size={16} />
                  <span>QR Code</span>
                </Button>

                <Button
                  variant="outline"
                  className="flex items-center justify-center space-x-2"
                >
                  <Icon name="Mic" size={16} />
                  <span>Voice ID</span>
                </Button>
              </div>
            </div>
          )}

          {/* Emergency Access */}
          <div className="mt-6 pt-6 border-t border-border">
            <Button
              variant="outline"
              onClick={handleEmergencyAccess}
              className="w-full border-error text-error hover:bg-error hover:text-white"
            >
              <Icon name="AlertTriangle" size={16} className="mr-2" />
              Emergency Access
            </Button>
            <p className="text-xs text-text-secondary text-center mt-2">
              For urgent medical situations only
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-text-secondary">
          <p>© 2025 QueueFree Healthcare. All rights reserved.</p>
          <div className="flex justify-center space-x-4 mt-2">
            <a href="#" className="hover:text-primary medical-transition">Privacy Policy</a>
            <a href="#" className="hover:text-primary medical-transition">Terms of Service</a>
            <a href="#" className="hover:text-primary medical-transition">Support</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthenticationGateway;