import React, { useState, useEffect } from 'react';
import RoleBasedHeader from '../../components/ui/RoleBasedHeader';
import RealTimeStatusIndicator from '../../components/ui/RealTimeStatusIndicator';
import EmergencyActionPanel from '../../components/ui/EmergencyActionPanel';
import BookingProgressIndicator from './components/BookingProgressIndicator';
import DepartmentSelection from './components/DepartmentSelection';
import DoctorSelection from './components/DoctorSelection';
import TimeSlotSelection from './components/TimeSlotSelection';
import PaymentIntegration from './components/PaymentIntegration';
import BookingConfirmation from './components/BookingConfirmation';
import ChatAssistant from './components/ChatAssistant';

const AppointmentBooking = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [paymentData, setPaymentData] = useState(null);
  const [bookingData, setBookingData] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userRole] = useState(localStorage.getItem('userRole') || 'patient');

  const steps = [
    { id: 1, title: 'Department', component: 'department' },
    { id: 2, title: 'Doctor', component: 'doctor' },
    { id: 3, title: 'Time Slot', component: 'timeSlot' },
    { id: 4, title: 'Payment', component: 'payment' },
    { id: 5, title: 'Confirmation', component: 'confirmation' }
  ];

  useEffect(() => {
    // Set page title
    document.title = 'Book Appointment - QueueFree Healthcare';
  }, []);

  const handleToggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleDepartmentSelect = (department) => {
    setSelectedDepartment(department);
  };

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
  };

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
  };

  const handlePaymentComplete = (payment) => {
    setPaymentData(payment);
    const appointmentId = `APT${Date.now()}`;
    
    setBookingData({
      appointmentId,
      selectedDepartment,
      selectedDoctor,
      selectedSlot,
      paymentData: payment,
      bookingTime: new Date(),
      status: 'confirmed'
    });
    
    setCurrentStep(5);
  };

  const handleBookingComplete = () => {
    // Navigate back to dashboard
    window.location.href = '/patient-dashboard';
  };

  const handleNextStep = () => {
    if (currentStep < steps?.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <DepartmentSelection
            selectedDepartment={selectedDepartment}
            onDepartmentSelect={handleDepartmentSelect}
            onNext={handleNextStep}
          />
        );
      case 2:
        return (
          <DoctorSelection
            selectedDepartment={selectedDepartment}
            selectedDoctor={selectedDoctor}
            onDoctorSelect={handleDoctorSelect}
            onNext={handleNextStep}
            onBack={handlePreviousStep}
          />
        );
      case 3:
        return (
          <TimeSlotSelection
            selectedDoctor={selectedDoctor}
            selectedSlot={selectedSlot}
            onSlotSelect={handleSlotSelect}
            onNext={handleNextStep}
            onBack={handlePreviousStep}
          />
        );
      case 4:
        return (
          <PaymentIntegration
            selectedDoctor={selectedDoctor}
            selectedSlot={selectedSlot}
            onPaymentComplete={handlePaymentComplete}
            onBack={handlePreviousStep}
          />
        );
      case 5:
        return (
          <BookingConfirmation
            bookingData={bookingData}
            onComplete={handleBookingComplete}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <RoleBasedHeader userRole={userRole} onToggleSidebar={handleToggleSidebar} />
      {/* Progress Indicator */}
      <BookingProgressIndicator
        currentStep={currentStep}
        totalSteps={steps?.length}
        steps={steps}
      />
      {/* Main Content */}
      <main className="pt-32 pb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-surface rounded-lg medical-shadow p-6 lg:p-8">
            {renderCurrentStep()}
          </div>
        </div>
      </main>
      {/* Real-time Status */}
      <div className="fixed top-20 right-4 z-50">
        <RealTimeStatusIndicator userRole={userRole} />
      </div>
      {/* Chat Assistant */}
      <ChatAssistant
        isOpen={chatOpen}
        onToggle={() => setChatOpen(!chatOpen)}
        currentStep={currentStep}
      />
      {/* Emergency Panel */}
      <EmergencyActionPanel userRole={userRole} />
      {/* Background Pattern */}
      <div className="fixed inset-0 -z-10 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg%20width%3D%2760%27%20height%3D%2760%27%20viewBox%3D%270%200%2060%2060%27%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%3E%3Cg%20fill%3D%27none%27%20fill-rule%3D%27evenodd%27%3E%3Cg%20fill%3D%27%23000000%27%20fill-opacity%3D%270.1%27%3E%3Ccircle%20cx%3D%2730%27%20cy%3D%2730%27%20r%3D%272%27/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>
    </div>
  );
};

export default AppointmentBooking;