import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PatientDetailsPanel = ({ patient }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [patientHistory, setPatientHistory] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (patient) {
      setIsLoading(true);
      // Simulate loading patient history
      setTimeout(() => {
        const mockHistory = {
          demographics: {
            dateOfBirth: '1990-03-15',
            gender: 'Female',
            bloodType: 'O+',
            allergies: ['Penicillin', 'Shellfish'],
            emergencyContact: 'John Johnson (Husband) - (555) 123-4567',
            insurance: 'Blue Cross Blue Shield - Policy #BC123456789'
          },
          vitals: {
            bloodPressure: '120/80 mmHg',
            heartRate: '72 bpm',
            temperature: '98.6°F',
            weight: '145 lbs',
            height: '5\'6"',
            bmi: '23.4',
            lastUpdated: '2025-08-10 08:30 AM'
          },
          medications: [
            {
              name: 'Metformin',
              dosage: '500mg',
              frequency: 'Twice daily',
              prescribedDate: '2025-06-15',
              prescribedBy: 'Dr. Smith'
            },
            {
              name: 'Lisinopril',
              dosage: '10mg',
              frequency: 'Once daily',
              prescribedDate: '2025-07-01',
              prescribedBy: 'Dr. Johnson'
            }
          ],
          labResults: [
            {
              test: 'HbA1c',
              result: '6.8%',
              range: '< 7.0%',
              status: 'normal',
              date: '2025-07-30'
            },
            {
              test: 'Cholesterol Total',
              result: '195 mg/dL',
              range: '< 200 mg/dL',
              status: 'normal',
              date: '2025-07-30'
            },
            {
              test: 'Blood Glucose',
              result: '140 mg/dL',
              range: '70-100 mg/dL',
              status: 'high',
              date: '2025-08-05'
            }
          ],
          consultationHistory: [
            {
              date: '2025-07-15',
              doctor: 'Dr. Sarah Wilson',
              diagnosis: 'Type 2 Diabetes - Well Controlled',
              notes: 'Patient showing good glucose control. Continue current medication regimen. Recommended dietary modifications discussed.',
              followUp: 'Schedule in 3 months'
            },
            {
              date: '2025-06-20',
              doctor: 'Dr. Michael Brown',
              diagnosis: 'Hypertension - Mild',
              notes: 'Blood pressure slightly elevated. Started on ACE inhibitor. Patient counseled on lifestyle modifications.',
              followUp: 'Follow up in 4 weeks'
            }
          ]
        };
        setPatientHistory(mockHistory);
        setIsLoading(false);
      }, 1000);
    }
  }, [patient]);

  if (!patient) {
    return (
      <div className="h-full flex items-center justify-center bg-surface">
        <div className="text-center">
          <Icon name="UserCheck" size={64} className="mx-auto mb-4 text-text-secondary opacity-50" />
          <h3 className="text-xl font-semibold text-text-primary mb-2">Select a Patient</h3>
          <p className="text-text-secondary">
            Choose a patient from the queue to view their details and medical history
          </p>
        </div>
      </div>
    );
  }

  const tabs = [
    { key: 'overview', label: 'Overview', icon: 'User' },
    { key: 'history', label: 'History', icon: 'FileText' },
    { key: 'medications', label: 'Medications', icon: 'Pill' },
    { key: 'labs', label: 'Lab Results', icon: 'TestTube' }
  ];

  const handleStartConsultation = () => {
    console.log(`Starting consultation with ${patient?.name}`);
  };

  const handlePrescribe = () => {
    console.log(`Opening prescription pad for ${patient?.name}`);
  };

  const handleOrderLabs = () => {
    console.log(`Ordering labs for ${patient?.name}`);
  };

  const handleTeleconsultation = () => {
    console.log(`Starting teleconsultation with ${patient?.name}`);
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Patient Summary */}
      <div className="bg-muted/50 rounded-lg p-4">
        <div className="flex items-start space-x-4">
          <img
            src={patient?.avatar}
            alt={patient?.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <h2 className="text-xl font-semibold text-text-primary">{patient?.name}</h2>
              {patient?.isNew && (
                <span className="px-2 py-1 bg-accent text-white text-xs font-medium rounded">
                  New Patient
                </span>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-text-secondary">Age:</span>
                <span className="ml-2 font-medium">{patient?.age} years</span>
              </div>
              <div>
                <span className="text-text-secondary">Appointment:</span>
                <span className="ml-2 font-medium">{patient?.appointmentTime}</span>
              </div>
              <div>
                <span className="text-text-secondary">Type:</span>
                <span className="ml-2 font-medium">{patient?.appointmentType}</span>
              </div>
              <div>
                <span className="text-text-secondary">Priority:</span>
                <span className={`ml-2 font-medium capitalize ${
                  patient?.priority === 'urgent' ? 'text-error' :
                  patient?.priority === 'high' ? 'text-warning' : 'text-success'
                }`}>
                  {patient?.priority}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chief Complaint */}
      <div className="bg-surface border border-border rounded-lg p-4">
        <h3 className="font-semibold text-text-primary mb-2 flex items-center">
          <Icon name="MessageSquare" size={16} className="mr-2" />
          Chief Complaint
        </h3>
        <p className="text-text-primary">{patient?.chiefComplaint}</p>
      </div>

      {/* Quick Vitals */}
      {patientHistory?.vitals && (
        <div className="bg-surface border border-border rounded-lg p-4">
          <h3 className="font-semibold text-text-primary mb-4 flex items-center">
            <Icon name="Activity" size={16} className="mr-2" />
            Latest Vitals
            <span className="ml-auto text-xs text-text-secondary">
              {patientHistory?.vitals?.lastUpdated}
            </span>
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(patientHistory?.vitals)?.filter(([key]) => key !== 'lastUpdated')?.map(([key, value]) => (
              <div key={key} className="text-center p-3 bg-muted/50 rounded-lg">
                <p className="text-xs text-text-secondary capitalize mb-1">
                  {key?.replace(/([A-Z])/g, ' $1')?.trim()}
                </p>
                <p className="font-semibold text-text-primary">{value}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderHistory = () => (
    <div className="space-y-4">
      {patientHistory?.consultationHistory?.map((consultation, index) => (
        <div key={index} className="bg-surface border border-border rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-text-primary">{consultation?.diagnosis}</h4>
            <span className="text-sm text-text-secondary">{consultation?.date}</span>
          </div>
          <p className="text-sm text-text-secondary mb-2">Dr. {consultation?.doctor}</p>
          <p className="text-text-primary mb-3">{consultation?.notes}</p>
          <div className="flex items-center text-sm">
            <Icon name="Calendar" size={14} className="mr-1 text-primary" />
            <span className="text-primary">{consultation?.followUp}</span>
          </div>
        </div>
      ))}
    </div>
  );

  const renderMedications = () => (
    <div className="space-y-4">
      {patientHistory?.medications?.map((medication, index) => (
        <div key={index} className="bg-surface border border-border rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-text-primary">{medication?.name}</h4>
            <span className="text-sm text-text-secondary">
              Prescribed: {medication?.prescribedDate}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-text-secondary">Dosage:</span>
              <span className="ml-2 font-medium">{medication?.dosage}</span>
            </div>
            <div>
              <span className="text-text-secondary">Frequency:</span>
              <span className="ml-2 font-medium">{medication?.frequency}</span>
            </div>
          </div>
          <p className="text-sm text-text-secondary mt-2">
            Prescribed by: {medication?.prescribedBy}
          </p>
        </div>
      ))}
    </div>
  );

  const renderLabResults = () => (
    <div className="space-y-4">
      {patientHistory?.labResults?.map((lab, index) => (
        <div key={index} className="bg-surface border border-border rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-text-primary">{lab?.test}</h4>
            <span className={`px-2 py-1 rounded text-xs font-medium ${
              lab?.status === 'normal' ? 'bg-success/10 text-success' :
              lab?.status === 'high'? 'bg-error/10 text-error' : 'bg-warning/10 text-warning'
            }`}>
              {lab?.status}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-lg font-semibold text-text-primary">{lab?.result}</span>
              <span className="text-sm text-text-secondary ml-2">
                (Normal: {lab?.range})
              </span>
            </div>
            <span className="text-sm text-text-secondary">{lab?.date}</span>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-surface">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary">Patient Details</h2>
          {isLoading && (
            <div className="flex items-center space-x-2 text-primary">
              <Icon name="Loader2" size={16} className="animate-spin" />
              <span className="text-sm">Loading...</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2 mb-4">
          <Button
            variant="default"
            size="sm"
            onClick={handleStartConsultation}
            iconName="Play"
            iconPosition="left"
          >
            Start Consultation
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrescribe}
            iconName="FileText"
            iconPosition="left"
          >
            Prescribe
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleOrderLabs}
            iconName="TestTube"
            iconPosition="left"
          >
            Order Labs
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleTeleconsultation}
            iconName="Video"
            iconPosition="left"
          >
            Video Call
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {tabs?.map(tab => (
            <button
              key={tab?.key}
              onClick={() => setActiveTab(tab?.key)}
              className={`flex items-center space-x-2 flex-1 py-2 px-3 rounded-md text-sm font-medium medical-transition ${
                activeTab === tab?.key
                  ? 'bg-surface text-text-primary medical-shadow'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name={tab?.icon} size={14} />
              <span className="hidden sm:inline">{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <Icon name="Loader2" size={32} className="mx-auto mb-4 text-primary animate-spin" />
              <p className="text-text-secondary">Loading patient information...</p>
            </div>
          </div>
        ) : (
          <>
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'history' && renderHistory()}
            {activeTab === 'medications' && renderMedications()}
            {activeTab === 'labs' && renderLabResults()}
          </>
        )}
      </div>
    </div>
  );
};

export default PatientDetailsPanel;