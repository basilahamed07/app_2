import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const VisualQueueFlow = ({ queueData, currentPatientId }) => {
  const [animatingPatients, setAnimatingPatients] = useState(new Set());

  useEffect(() => {
    // Simulate patient movement animation
    const interval = setInterval(() => {
      const randomPatient = queueData?.[Math.floor(Math.random() * queueData?.length)];
      if (randomPatient && randomPatient?.status !== 'completed') {
        setAnimatingPatients(prev => new Set([...prev, randomPatient.id]));
        setTimeout(() => {
          setAnimatingPatients(prev => {
            const newSet = new Set(prev);
            newSet?.delete(randomPatient?.id);
            return newSet;
          });
        }, 1000);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [queueData]);

  const getStageIcon = (status) => {
    const iconMap = {
      'checked-in': 'UserCheck',
      'waiting': 'Clock',
      'with-doctor': 'Stethoscope',
      'completed': 'CheckCircle'
    };
    return iconMap?.[status] || 'User';
  };

  const getStageColor = (status) => {
    const colorMap = {
      'checked-in': 'text-primary bg-primary/10',
      'waiting': 'text-warning bg-warning/10',
      'with-doctor': 'text-accent bg-accent/10',
      'completed': 'text-success bg-success/10'
    };
    return colorMap?.[status] || 'text-text-secondary bg-muted';
  };

  const getStageTitle = (status) => {
    const titleMap = {
      'checked-in': 'Checked In',
      'waiting': 'Waiting',
      'with-doctor': 'With Doctor',
      'completed': 'Completed'
    };
    return titleMap?.[status] || 'Unknown';
  };

  const groupedPatients = queueData?.reduce((acc, patient) => {
    if (!acc?.[patient?.status]) acc[patient.status] = [];
    acc?.[patient?.status]?.push(patient);
    return acc;
  }, {});

  const stages = ['checked-in', 'waiting', 'with-doctor', 'completed'];

  return (
    <div className="bg-surface rounded-2xl p-6 medical-shadow border border-border">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">Queue Flow</h3>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span>Live Updates</span>
        </div>
      </div>
      <div className="space-y-6">
        {stages?.map((stage, stageIndex) => {
          const patients = groupedPatients?.[stage] || [];
          const isCurrentStage = patients?.some(p => p?.id === currentPatientId);
          
          return (
            <div key={stage} className="relative">
              {/* Stage Header */}
              <div className={`flex items-center space-x-3 mb-4 p-3 rounded-lg ${isCurrentStage ? 'bg-primary/5 border border-primary/20' : 'bg-muted/50'}`}>
                <div className={`p-2 rounded-lg ${getStageColor(stage)}`}>
                  <Icon name={getStageIcon(stage)} size={20} />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-text-primary">{getStageTitle(stage)}</h4>
                  <p className="text-sm text-text-secondary">{patients?.length} patients</p>
                </div>
                {isCurrentStage && (
                  <div className="flex items-center space-x-1 text-primary">
                    <Icon name="MapPin" size={16} />
                    <span className="text-sm font-medium">You are here</span>
                  </div>
                )}
              </div>
              {/* Patient Avatars */}
              <div className="flex flex-wrap gap-2 ml-14">
                {patients?.slice(0, 8)?.map((patient) => (
                  <div
                    key={patient?.id}
                    className={`relative transition-all duration-500 ${
                      animatingPatients?.has(patient?.id) ? 'scale-110' : 'scale-100'
                    } ${patient?.id === currentPatientId ? 'ring-2 ring-primary ring-offset-2' : ''}`}
                  >
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-muted">
                      <Image
                        src={patient?.avatar}
                        alt={`Patient ${patient?.tokenNumber}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {patient?.id === currentPatientId && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                        <Icon name="User" size={10} color="white" />
                      </div>
                    )}
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 bg-surface border border-border rounded px-1 text-xs font-mono">
                      #{patient?.tokenNumber}
                    </div>
                  </div>
                ))}
                {patients?.length > 8 && (
                  <div className="w-10 h-10 rounded-full bg-muted border-2 border-dashed border-border flex items-center justify-center">
                    <span className="text-xs font-semibold text-text-secondary">+{patients?.length - 8}</span>
                  </div>
                )}
              </div>
              {/* Flow Arrow */}
              {stageIndex < stages?.length - 1 && (
                <div className="flex justify-center mt-4 mb-2">
                  <div className="flex items-center space-x-2 text-text-secondary">
                    <div className="w-8 h-px bg-border"></div>
                    <Icon name="ChevronDown" size={16} />
                    <div className="w-8 h-px bg-border"></div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {/* Queue Statistics */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="text-lg font-bold text-text-primary">{queueData?.length}</div>
            <div className="text-xs text-text-secondary">Total Patients</div>
          </div>
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="text-lg font-bold text-success">{groupedPatients?.completed?.length || 0}</div>
            <div className="text-xs text-text-secondary">Completed</div>
          </div>
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="text-lg font-bold text-accent">{groupedPatients?.['with-doctor']?.length || 0}</div>
            <div className="text-xs text-text-secondary">In Progress</div>
          </div>
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="text-lg font-bold text-warning">{groupedPatients?.waiting?.length || 0}</div>
            <div className="text-xs text-text-secondary">Waiting</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisualQueueFlow;