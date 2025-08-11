import React, { useState, useEffect } from 'react';
import RoleBasedHeader from '../../components/ui/RoleBasedHeader';
import RealTimeStatusIndicator from '../../components/ui/RealTimeStatusIndicator';
import EmergencyActionPanel from '../../components/ui/EmergencyActionPanel';
import PatientQueueList from './components/PatientQueueList';
import PatientDetailsPanel from './components/PatientDetailsPanel';
import VoiceCommandInterface from './components/VoiceCommandInterface';
import EmergencyNotifications from './components/EmergencyNotifications';
import TeleconsultationModal from './components/TeleconsultationModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const DoctorPatientPanel = () => {
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [showVoiceCommands, setShowVoiceCommands] = useState(false);
  const [showTeleconsultation, setShowTeleconsultation] = useState(false);
  const [doctorInfo, setDoctorInfo] = useState({});
  const [scheduleStats, setScheduleStats] = useState({});

  useEffect(() => {
    // Set user role for header
    localStorage.setItem('userRole', 'doctor');
    
    // Mock doctor information
    setDoctorInfo({
      name: 'Dr. Sarah Wilson',
      specialization: 'Internal Medicine',
      department: 'General Medicine',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
      licenseNumber: 'MD-12345',
      experience: '12 years'
    });

    // Mock schedule statistics
    setScheduleStats({
      totalPatients: 12,
      completedConsultations: 7,
      pendingPatients: 5,
      averageConsultationTime: 18,
      nextAppointment: '10:30 AM',
      emergencyAlerts: 2
    });
  }, []);

  const handlePatientSelect = (patient) => {
    setSelectedPatient(patient);
  };

  const handleVoiceCommand = (command) => {
    console.log('Voice command received:', command);
    
    switch (command?.action) {
      case 'call_next_patient':
        // Handle calling next patient
        break;
      case 'show_patient_history':
        // Handle showing patient history
        break;
      case 'open_prescription':
        // Handle opening prescription pad
        break;
      case 'order_labs':
        // Handle ordering labs
        break;
      case 'start_consultation':
        if (selectedPatient) {
          setShowTeleconsultation(true);
        }
        break;
      default:
        console.log('Unknown command:', command?.action);
    }
  };

  const handleEmergencyAction = (action, emergency) => {
    console.log('Emergency action:', action, emergency);
    
    if (action === 'accept') {
      // Handle emergency acceptance
      setSelectedPatient({
        id: emergency?.patient?.id,
        name: emergency?.patient?.name,
        age: emergency?.patient?.age,
        appointmentTime: 'EMERGENCY',
        status: 'emergency',
        priority: 'urgent',
        appointmentType: 'Emergency',
        chiefComplaint: emergency?.description,
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        isNew: false
      });
    }
  };

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <RoleBasedHeader 
        userRole="doctor" 
        isCollapsed={isSidebarCollapsed}
        onToggleSidebar={toggleSidebar}
      />
      {/* Main Content */}
      <div className="pt-16 h-screen flex">
        {/* Left Panel - Patient Queue */}
        <div className={`${
          isSidebarCollapsed ? 'w-0' : 'w-96'
        } medical-transition border-r border-border bg-surface overflow-hidden lg:block hidden`}>
          <PatientQueueList 
            onPatientSelect={handlePatientSelect}
            selectedPatientId={selectedPatient?.id}
          />
        </div>

        {/* Mobile Patient List Toggle */}
        <div className="lg:hidden fixed bottom-20 left-4 z-80">
          <Button
            variant="default"
            size="lg"
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            iconName="Users"
            className="w-14 h-14 rounded-full medical-shadow-lg"
          />
        </div>

        {/* Mobile Patient List Overlay */}
        {!isSidebarCollapsed && (
          <div className="lg:hidden fixed inset-0 z-70 pt-16">
            <div className="absolute inset-0 bg-black/50" onClick={() => setIsSidebarCollapsed(true)} />
            <div className="relative w-80 h-full bg-surface border-r border-border">
              <PatientQueueList 
                onPatientSelect={(patient) => {
                  handlePatientSelect(patient);
                  setIsSidebarCollapsed(true);
                }}
                selectedPatientId={selectedPatient?.id}
              />
            </div>
          </div>
        )}

        {/* Right Panel - Patient Details */}
        <div className="flex-1 flex flex-col">
          {/* Doctor Info Bar */}
          <div className="p-4 bg-surface border-b border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img
                  src={doctorInfo?.avatar}
                  alt={doctorInfo?.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h2 className="text-lg font-semibold text-text-primary">{doctorInfo?.name}</h2>
                  <p className="text-sm text-text-secondary">{doctorInfo?.specialization} • {doctorInfo?.department}</p>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                {/* Schedule Stats */}
                <div className="hidden md:flex items-center space-x-6 text-sm">
                  <div className="text-center">
                    <p className="font-semibold text-text-primary">{scheduleStats?.totalPatients}</p>
                    <p className="text-text-secondary">Total</p>
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-success">{scheduleStats?.completedConsultations}</p>
                    <p className="text-text-secondary">Completed</p>
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-warning">{scheduleStats?.pendingPatients}</p>
                    <p className="text-text-secondary">Pending</p>
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-primary">{scheduleStats?.averageConsultationTime}min</p>
                    <p className="text-text-secondary">Avg Time</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowVoiceCommands(!showVoiceCommands)}
                    iconName="Mic"
                    iconPosition="left"
                  >
                    Voice
                  </Button>
                  
                  <RealTimeStatusIndicator userRole="doctor" />
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 flex">
            {/* Patient Details */}
            <div className="flex-1">
              <PatientDetailsPanel patient={selectedPatient} />
            </div>

            {/* Voice Commands Sidebar */}
            {showVoiceCommands && (
              <div className="w-80 border-l border-border bg-surface p-4 overflow-y-auto">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-text-primary">Voice Assistant</h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowVoiceCommands(false)}
                  >
                    <Icon name="X" size={16} />
                  </Button>
                </div>
                <VoiceCommandInterface onCommand={handleVoiceCommand} />
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Emergency Notifications */}
      <EmergencyNotifications onEmergencyAction={handleEmergencyAction} />
      {/* Emergency Action Panel */}
      <EmergencyActionPanel userRole="doctor" />
      {/* Teleconsultation Modal */}
      <TeleconsultationModal
        isOpen={showTeleconsultation}
        onClose={() => setShowTeleconsultation(false)}
        patient={selectedPatient}
      />
      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-border p-4">
        <div className="flex items-center justify-around">
          <Button
            variant="ghost"
            size="sm"
            iconName="Users"
            onClick={() => setIsSidebarCollapsed(false)}
          >
            Queue
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Mic"
            onClick={() => setShowVoiceCommands(!showVoiceCommands)}
          >
            Voice
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Video"
            onClick={() => selectedPatient && setShowTeleconsultation(true)}
            disabled={!selectedPatient}
          >
            Video
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="FileText"
          >
            Notes
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DoctorPatientPanel;