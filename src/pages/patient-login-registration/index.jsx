import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HospitalBranding from './components/HospitalBranding';
import AuthenticationTabs from './components/AuthenticationTabs';
import LoginForm from './components/LoginForm';
import RegistrationForm from './components/RegistrationForm';
import AlternativeAuthOptions from './components/AlternativeAuthOptions';
import TrustSignals from './components/TrustSignals';
import EmergencyAccessButton from './components/EmergencyAccessButton';

const PatientLoginRegistration = () => {
  const navigate = useNavigate();
  const [authMode, setAuthMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  
  // Login form data
  const [loginData, setLoginData] = useState({
    emailOrPhone: '',
    password: ''
  });

  // Registration form data
  const [registrationData, setRegistrationData] = useState({
    fullName: '',
    phone: '',
    email: '',
    dateOfBirth: '',
    emergencyContact: '',
    insuranceId: '',
    password: '',
    confirmPassword: ''
  });

  // Mock credentials for testing
  const mockCredentials = {
    patient: { email: 'patient@hospital.com', password: 'patient123' },
    doctor: { email: 'doctor@hospital.com', password: 'doctor123' },
    admin: { email: 'admin@hospital.com', password: 'admin123' }
  };

  useEffect(() => {
    // Check for existing authentication
    const savedRole = localStorage.getItem('userRole');
    if (savedRole) {
      redirectToRoleDashboard(savedRole);
    }
  }, []);

  const redirectToRoleDashboard = (role) => {
    const roleRoutes = {
      patient: '/patient-dashboard',
      doctor: '/doctor-patient-panel',
      admin: '/hospital-admin-analytics-dashboard'
    };
    navigate(roleRoutes?.[role] || '/patient-dashboard');
  };

  const handleInputChange = (e, formType = authMode) => {
    const { name, value } = e?.target;
    
    if (formType === 'login') {
      setLoginData(prev => ({
        ...prev,
        [name]: value
      }));
    } else {
      setRegistrationData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateLoginForm = () => {
    const newErrors = {};

    if (!loginData?.emailOrPhone) {
      newErrors.emailOrPhone = 'Email or phone is required';
    }

    if (!loginData?.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const validateRegistrationForm = () => {
    const newErrors = {};

    if (!registrationData?.fullName) {
      newErrors.fullName = 'Full name is required';
    }

    if (!registrationData?.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/?.test(registrationData?.phone?.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!registrationData?.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(registrationData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!registrationData?.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }

    if (!registrationData?.emergencyContact) {
      newErrors.emergencyContact = 'Emergency contact is required';
    }

    if (!registrationData?.password) {
      newErrors.password = 'Password is required';
    } else if (registrationData?.password?.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (registrationData?.password !== registrationData?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleLogin = async (e) => {
    e?.preventDefault();
    
    if (!validateLoginForm()) return;

    setLoading(true);
    
    // Check mock credentials
    const userRole = Object.keys(mockCredentials)?.find(role => 
      mockCredentials?.[role]?.email === loginData?.emailOrPhone && 
      mockCredentials?.[role]?.password === loginData?.password
    );

    setTimeout(() => {
      if (userRole) {
        localStorage.setItem('userRole', userRole);
        localStorage.setItem('userEmail', loginData?.emailOrPhone);
        setLoading(false);
        redirectToRoleDashboard(userRole);
      } else {
        setErrors({ 
          emailOrPhone: 'Invalid credentials. Try: patient@hospital.com / patient123',
          password: 'Invalid credentials. Try: patient@hospital.com / patient123'
        });
        setLoading(false);
      }
    }, 1500);
  };

  const handleRegistration = async (e) => {
    e?.preventDefault();
    
    if (!validateRegistrationForm()) return;

    setLoading(true);
    
    // Simulate registration API call
    setTimeout(() => {
      localStorage.setItem('userRole', 'patient');
      localStorage.setItem('userEmail', registrationData?.email);
      setLoading(false);
      redirectToRoleDashboard('patient');
    }, 2000);
  };

  const handleQRLogin = () => {
    localStorage.setItem('userRole', 'patient');
    redirectToRoleDashboard('patient');
  };

  const handleVoiceLogin = () => {
    localStorage.setItem('userRole', 'patient');
    redirectToRoleDashboard('patient');
  };

  const handleSocialLogin = (provider) => {
    console.log(`${provider} login initiated`);
    localStorage.setItem('userRole', 'patient');
    redirectToRoleDashboard('patient');
  };

  const handleEmergencyAccess = () => {
    localStorage.setItem('userRole', 'emergency');
    navigate('/live-queue-tracking');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Background */}
      <div className="hidden lg:block absolute inset-0 z-0">
        <div className="w-full h-full bg-gradient-to-br from-primary/5 to-accent/5"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-10"></div>
      </div>
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          {/* Hospital Branding */}
          <HospitalBranding />

          {/* Main Authentication Card */}
          <div className="bg-surface rounded-lg medical-shadow p-6 lg:p-8">
            {/* Authentication Tabs */}
            <AuthenticationTabs 
              activeTab={authMode}
              onTabChange={setAuthMode}
            />

            {/* Forms */}
            {authMode === 'login' ? (
              <LoginForm
                formData={loginData}
                onInputChange={(e) => handleInputChange(e, 'login')}
                onSubmit={handleLogin}
                loading={loading}
                errors={errors}
              />
            ) : (
              <RegistrationForm
                formData={registrationData}
                onInputChange={(e) => handleInputChange(e, 'registration')}
                onSubmit={handleRegistration}
                loading={loading}
                errors={errors}
              />
            )}

            {/* Alternative Authentication Options */}
            {authMode === 'login' && (
              <AlternativeAuthOptions
                onQRLogin={handleQRLogin}
                onVoiceLogin={handleVoiceLogin}
                onSocialLogin={handleSocialLogin}
              />
            )}

            {/* Emergency Access */}
            <EmergencyAccessButton onEmergencyAccess={handleEmergencyAccess} />

            {/* Trust Signals */}
            <TrustSignals />
          </div>

          {/* Footer */}
          <div className="text-center mt-6 text-sm text-text-secondary">
            <p>© {new Date()?.getFullYear()} QueueFree Healthcare. All rights reserved.</p>
            <div className="flex justify-center space-x-4 mt-2">
              <a href="#" className="hover:text-primary medical-transition">Privacy Policy</a>
              <a href="#" className="hover:text-primary medical-transition">Terms of Service</a>
              <a href="#" className="hover:text-primary medical-transition">24/7 Support</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientLoginRegistration;