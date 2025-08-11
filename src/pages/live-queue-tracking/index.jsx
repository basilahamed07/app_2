import React, { useState, useEffect } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import RoleBasedHeader from '../../components/ui/RoleBasedHeader';
import RealTimeStatusIndicator from '../../components/ui/RealTimeStatusIndicator';
import EmergencyActionPanel from '../../components/ui/EmergencyActionPanel';
import QRCodeGenerator from '../../components/ui/QRCodeGenerator';

// Import all components
import QueuePositionDisplay from './components/QueuePositionDisplay';
import VisualQueueFlow from './components/VisualQueueFlow';
import WaitTimePredictor from './components/WaitTimePredictor';
import QuickActionPanel from './components/QuickActionPanel';
import AppointmentTimeline from './components/AppointmentTimeline';
import EmergencyNotificationBanner from './components/EmergencyNotificationBanner';
import DepartmentStatusOverview from './components/DepartmentStatusOverview';

const LiveQueueTracking = () => {
  const [userRole] = useState(localStorage.getItem('userRole') || 'patient');
  const [currentPatientId] = useState('patient-123');
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [notifications, setNotifications] = useState([]);
  const [chatVisible, setChatVisible] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);

  // Mock real-time queue data with token number
  const [queueData, setQueueData] = useState({
    currentPosition: 7,
    totalAhead: 6,
    estimatedWaitTime: 25,
    confidence: 87,
    departureTime: 15,
    doctorStatus: 'on-schedule',
    tokenNumber: 148,
    departmentId: 'cardiology',
    appointmentTime: new Date(Date.now() + 25 * 60 * 1000)?.toISOString()
  });

  // Mock patient info for QR generation
  const [patientInfo] = useState({
    id: 'patient-123',
    name: 'Rajesh Kumar',
    phone: '+91 9876543210',
    age: 35
  });

  // Mock queue flow data
  const [queueFlowData] = useState([
    {
      id: 'patient-120',
      tokenNumber: 45,
      status: 'completed',
      avatar: 'https://randomuser.me/api/portraits/women/1.jpg'
    },
    {
      id: 'patient-121',
      tokenNumber: 46,
      status: 'with-doctor',
      avatar: 'https://randomuser.me/api/portraits/men/2.jpg'
    },
    {
      id: 'patient-122',
      tokenNumber: 47,
      status: 'waiting',
      avatar: 'https://randomuser.me/api/portraits/women/3.jpg'
    },
    {
      id: 'patient-123',
      tokenNumber: 48,
      status: 'waiting',
      avatar: 'https://randomuser.me/api/portraits/men/4.jpg'
    },
    {
      id: 'patient-124',
      tokenNumber: 49,
      status: 'checked-in',
      avatar: 'https://randomuser.me/api/portraits/women/5.jpg'
    },
    {
      id: 'patient-125',
      tokenNumber: 50,
      status: 'checked-in',
      avatar: 'https://randomuser.me/api/portraits/men/6.jpg'
    }
  ]);

  // Mock appointment history
  const [appointmentHistory] = useState([
    {
      id: 'apt-1',
      title: 'Cardiology Consultation',
      type: 'appointment',
      status: 'completed',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      doctor: 'Dr. Sarah Johnson',
      department: 'Cardiology',
      room: '204',
      duration: 30,
      description: 'Regular cardiac check-up and ECG review',
      notes: 'Patient shows improvement in cardiac function'
    },
    {
      id: 'apt-2',
      title: 'Blood Test',
      type: 'lab-test',
      status: 'completed',
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
      doctor: 'Lab Technician',
      department: 'Laboratory',
      room: 'Lab-A',
      duration: 15,
      description: 'Complete blood count and lipid profile'
    }
  ]);

  // Mock future appointments
  const [futureAppointments] = useState([
    {
      id: 'apt-3',
      title: 'Follow-up Consultation',
      type: 'follow-up',
      status: 'in-progress',
      timestamp: new Date(),
      doctor: 'Dr. Sarah Johnson',
      department: 'Cardiology',
      room: '204',
      duration: 20,
      description: 'Review test results and adjust medication'
    },
    {
      id: 'apt-4',
      title: 'Prescription Pickup',
      type: 'prescription',
      status: 'upcoming',
      timestamp: new Date(Date.now() + 1 * 60 * 60 * 1000),
      doctor: 'Pharmacist',
      department: 'Pharmacy',
      room: 'Pharmacy',
      duration: 10,
      description: 'Collect prescribed medications'
    }
  ]);

  // Mock department data
  const [departmentData] = useState([
    {
      id: 'cardiology',
      name: 'Cardiology',
      location: 'Floor 2, Wing A',
      avgWaitTime: 18,
      currentQueue: 12,
      capacity: 20,
      availability: 85,
      activeDoctors: 3,
      totalDoctors: 4,
      completedToday: 45,
      efficiency: 92,
      doctors: [
        { id: 'doc-1', name: 'Dr. Sarah Johnson', status: 'available', nextAvailable: 'Now' },
        { id: 'doc-2', name: 'Dr. Michael Chen', status: 'busy', nextAvailable: '15 min' },
        { id: 'doc-3', name: 'Dr. Emily Davis', status: 'available', nextAvailable: 'Now' }
      ]
    },
    {
      id: 'neurology',
      name: 'Neurology',
      location: 'Floor 3, Wing B',
      avgWaitTime: 35,
      currentQueue: 18,
      capacity: 20,
      availability: 60,
      activeDoctors: 2,
      totalDoctors: 3,
      completedToday: 28,
      efficiency: 78,
      doctors: [
        { id: 'doc-4', name: 'Dr. Robert Wilson', status: 'busy', nextAvailable: '25 min' },
        { id: 'doc-5', name: 'Dr. Lisa Anderson', status: 'available', nextAvailable: 'Now' }
      ]
    },
    {
      id: 'orthopedics',
      name: 'Orthopedics',
      location: 'Floor 1, Wing C',
      avgWaitTime: 12,
      currentQueue: 8,
      capacity: 15,
      availability: 90,
      activeDoctors: 4,
      totalDoctors: 4,
      completedToday: 52,
      efficiency: 95,
      doctors: [
        { id: 'doc-6', name: 'Dr. James Miller', status: 'available', nextAvailable: 'Now' },
        { id: 'doc-7', name: 'Dr. Maria Garcia', status: 'available', nextAvailable: 'Now' }
      ]
    }
  ]);

  // Simulate real-time updates
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 1500);

    const interval = setInterval(() => {
      setQueueData(prev => ({
        ...prev,
        currentPosition: Math.max(1, prev?.currentPosition - Math.floor(Math.random() * 2)),
        totalAhead: Math.max(0, prev?.totalAhead - Math.floor(Math.random() * 2)),
        estimatedWaitTime: Math.max(5, prev?.estimatedWaitTime - Math.floor(Math.random() * 3)),
        confidence: Math.min(95, Math.max(70, prev?.confidence + Math.random() * 4 - 2))
      }));
      setLastUpdate(new Date());
    }, 10000);

    // Simulate emergency notifications
    const notificationTimer = setTimeout(() => {
      if (Math.random() > 0.7) {
        const newNotification = {
          id: Date.now(),
          type: 'delay',
          title: 'Appointment Delay',
          message: `Your appointment is running 20 minutes late due to an emergency case. Would you like to switch to a teleconsultation?`,
          timestamp: new Date(),
          autoTeleconsultation: true
        };
        setNotifications(prev => [...prev, newNotification]);
      }
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
      clearTimeout(notificationTimer);
    };
  }, []);

  const handleUpdateArrival = (status) => {
    console.log('Arrival status updated:', status);
  };

  const handleRequestPriority = (reason) => {
    console.log('Priority requested:', reason);
  };

  const handleReschedule = () => {
    window.location.href = '/appointment-booking';
  };

  const handleStartChat = () => {
    setChatVisible(true);
  };

  const handleDismissNotification = (notificationId) => {
    setNotifications(prev => prev?.filter(n => n?.id !== notificationId));
  };

  const handleAcceptTeleconsultation = (notificationId) => {
    console.log('Teleconsultation accepted for notification:', notificationId);
    setNotifications(prev => prev?.filter(n => n?.id !== notificationId));
  };

  const handleNavigation = (path) => {
    window.location.href = path;
  };

  const handleShowQRCode = () => {
    setShowQRCode(true);
  };

  const handleQRGenerated = (qrData) => {
    console.log('QR Code generated:', qrData);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-text-primary mb-2">Loading Queue Status...</h2>
          <p className="text-text-secondary">Connecting to real-time updates</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <RoleBasedHeader userRole={userRole} onToggleSidebar={() => {}} />
      
      {/* Emergency Notifications */}
      <EmergencyNotificationBanner
        notifications={notifications}
        onDismiss={handleDismissNotification}
        onAcceptTeleconsultation={handleAcceptTeleconsultation}
      />
      
      <div className="pt-20 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Enhanced Header Section */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center">
                  <Icon name="Activity" size={24} className="text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-text-primary to-primary bg-clip-text text-transparent">
                    Live Queue Tracking
                  </h1>
                  <div className="flex items-center space-x-4 text-text-secondary text-sm">
                    <div className="flex items-center space-x-2">
                      <Icon name="Calendar" size={16} />
                      <span>Today, {new Date()?.toLocaleDateString('en-IN')}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Icon name="Clock" size={16} />
                      <span>Last updated: {lastUpdate?.toLocaleTimeString()}</span>
                    </div>
                    <RealTimeStatusIndicator userRole={userRole} />
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Quick Navigation */}
            <div className="hidden lg:flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={handleShowQRCode}
                className="flex items-center space-x-2 bg-gradient-to-r from-primary/10 to-success/10 border-primary/30 hover:border-primary"
              >
                <Icon name="QrCode" size={16} />
                <span>Show QR Token</span>
              </Button>
              <Button
                variant="outline"
                onClick={() => handleNavigation('/patient-dashboard')}
                className="flex items-center space-x-2"
              >
                <Icon name="ArrowLeft" size={16} />
                <span>Dashboard</span>
              </Button>
              <Button
                variant="primary"
                onClick={() => handleNavigation('/appointment-booking')}
                className="flex items-center space-x-2"
              >
                <Icon name="Plus" size={16} />
                <span>New Appointment</span>
              </Button>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Primary Queue Info */}
            <div className="lg:col-span-2 space-y-8">
              {/* Queue Position Display */}
              <QueuePositionDisplay
                currentPosition={queueData?.currentPosition}
                totalAhead={queueData?.totalAhead}
                estimatedWaitTime={queueData?.estimatedWaitTime}
              />

              {/* QR Code Modal */}
              {showQRCode && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                  <div className="relative max-w-md w-full">
                    <button
                      onClick={() => setShowQRCode(false)}
                      className="absolute -top-4 -right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center text-text-secondary hover:text-text-primary medical-shadow z-10"
                    >
                      <Icon name="X" size={16} />
                    </button>
                    <QRCodeGenerator
                      queueData={queueData}
                      patientInfo={patientInfo}
                      onQRGenerated={handleQRGenerated}
                      className="w-full"
                    />
                  </div>
                </div>
              )}

              {/* Visual Queue Flow */}
              <VisualQueueFlow
                queueData={queueFlowData}
                currentPatientId={currentPatientId}
              />

              {/* Wait Time Predictor */}
              <WaitTimePredictor
                estimatedWaitTime={queueData?.estimatedWaitTime}
                confidence={queueData?.confidence}
                departureTime={queueData?.departureTime}
                doctorStatus={queueData?.doctorStatus}
              />

              {/* Desktop: Department Overview */}
              <div className="hidden lg:block">
                <DepartmentStatusOverview
                  departments={departmentData}
                  currentDepartment="cardiology"
                />
              </div>
            </div>

            {/* Right Column - Actions & Timeline */}
            <div className="space-y-6">
              {/* Quick Actions with QR Button */}
              <div className="bg-surface rounded-2xl p-6 medical-shadow-lg border border-border">
                <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
                  <Icon name="Zap" size={20} className="mr-2 text-primary" />
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <Button
                    onClick={handleShowQRCode}
                    className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 flex items-center justify-center space-x-2"
                    iconName="QrCode"
                    iconPosition="left"
                  >
                    Show QR Token
                  </Button>
                  <QuickActionPanel
                    onUpdateArrival={handleUpdateArrival}
                    onRequestPriority={handleRequestPriority}
                    onReschedule={handleReschedule}
                    onStartChat={handleStartChat}
                  />
                </div>
              </div>

              {/* Appointment Timeline */}
              <AppointmentTimeline
                appointmentHistory={appointmentHistory}
                futureAppointments={futureAppointments}
              />
            </div>
          </div>

          {/* Mobile: Department Overview */}
          <div className="lg:hidden mt-8">
            <DepartmentStatusOverview
              departments={departmentData}
              currentDepartment="cardiology"
            />
          </div>

          {/* Mobile QR Button */}
          <div className="lg:hidden fixed bottom-20 right-4 z-40">
            <Button
              onClick={handleShowQRCode}
              className="w-14 h-14 rounded-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 medical-shadow-lg"
            >
              <Icon name="QrCode" size={24} className="text-white" />
            </Button>
          </div>

          {/* Enhanced Chat Assistant */}
          {chatVisible && (
            <div className="fixed bottom-6 right-6 w-80 h-96 bg-surface border border-border rounded-xl medical-shadow-xl z-40 lg:w-96 overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-border bg-gradient-to-r from-primary/10 to-success/10">
                <div className="flex items-center space-x-2">
                  <Icon name="MessageCircle" size={20} className="text-primary" />
                  <h3 className="font-semibold text-text-primary">AI Queue Assistant</h3>
                </div>
                <button
                  onClick={() => setChatVisible(false)}
                  className="text-text-secondary hover:text-text-primary medical-transition"
                >
                  <Icon name="X" size={16} />
                </button>
              </div>
              <div className="p-4 h-80 overflow-y-auto">
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-muted to-muted/80 rounded-lg p-3">
                    <p className="text-sm text-text-primary">
                      🙏 Namaste! I'm here to help with your queue-related questions. You can ask me about:
                    </p>
                    <ul className="text-xs text-text-secondary mt-2 space-y-1">
                      <li>• Wait time estimates & token status</li>
                      <li>• Doctor availability & department info</li>
                      <li>• Appointment rescheduling options</li>
                      <li>• Hospital navigation & facilities</li>
                      <li>• Emergency contact information</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="p-4 border-t border-border">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Type your question... (Hindi/English)"
                    className="flex-1 px-3 py-2 border border-border rounded-lg text-sm"
                  />
                  <Button size="sm" className="bg-primary hover:bg-primary/90">
                    <Icon name="Send" size={16} />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Emergency Action Panel */}
      <EmergencyActionPanel userRole={userRole} />
    </div>
  );
};

export default LiveQueueTracking;