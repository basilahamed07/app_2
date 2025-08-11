import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActionPanel = ({ onUpdateArrival, onRequestPriority, onReschedule, onStartChat }) => {
  const [showPriorityForm, setShowPriorityForm] = useState(false);
  const [priorityReason, setPriorityReason] = useState('');
  const [arrivalStatus, setArrivalStatus] = useState('not-arrived');

  const handleArrivalUpdate = (status) => {
    setArrivalStatus(status);
    onUpdateArrival(status);
  };

  const handlePriorityRequest = () => {
    if (priorityReason?.trim()) {
      onRequestPriority(priorityReason);
      setShowPriorityForm(false);
      setPriorityReason('');
    }
  };

  const getArrivalStatusColor = () => {
    const colors = {
      'not-arrived': 'text-text-secondary',
      'on-way': 'text-warning',
      'arrived': 'text-success',
      'checked-in': 'text-primary'
    };
    return colors?.[arrivalStatus] || 'text-text-secondary';
  };

  const getArrivalStatusText = () => {
    const texts = {
      'not-arrived': 'Not Left Yet',
      'on-way': 'On My Way',
      'arrived': 'Arrived',
      'checked-in': 'Checked In'
    };
    return texts?.[arrivalStatus] || 'Unknown';
  };

  return (
    <div className="bg-surface rounded-2xl p-6 medical-shadow border border-border">
      <h3 className="text-lg font-semibold text-text-primary mb-6">Quick Actions</h3>
      {/* Arrival Status Update */}
      <div className="mb-6">
        <h4 className="font-medium text-text-primary mb-3">Update Your Status</h4>
        <div className="grid grid-cols-2 gap-2">
          {[
            { status: 'not-arrived', label: 'Not Left', icon: 'Home' },
            { status: 'on-way', label: 'On Way', icon: 'Car' },
            { status: 'arrived', label: 'Arrived', icon: 'MapPin' },
            { status: 'checked-in', label: 'Checked In', icon: 'CheckCircle' }
          ]?.map((item) => (
            <Button
              key={item?.status}
              variant={arrivalStatus === item?.status ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleArrivalUpdate(item?.status)}
              className="flex items-center space-x-2"
            >
              <Icon name={item?.icon} size={16} />
              <span>{item?.label}</span>
            </Button>
          ))}
        </div>
        <div className="mt-2 text-center">
          <span className="text-sm text-text-secondary">Current status: </span>
          <span className={`text-sm font-semibold ${getArrivalStatusColor()}`}>
            {getArrivalStatusText()}
          </span>
        </div>
      </div>
      {/* Priority Request */}
      <div className="mb-6">
        <h4 className="font-medium text-text-primary mb-3">Request Priority</h4>
        {!showPriorityForm ? (
          <Button
            variant="outline"
            onClick={() => setShowPriorityForm(true)}
            className="w-full flex items-center justify-center space-x-2"
          >
            <Icon name="Zap" size={16} />
            <span>Request Priority Access</span>
          </Button>
        ) : (
          <div className="space-y-3">
            <textarea
              value={priorityReason}
              onChange={(e) => setPriorityReason(e?.target?.value)}
              placeholder="Please provide medical justification for priority access..."
              className="w-full p-3 border border-border rounded-lg resize-none h-20 text-sm"
              maxLength={200}
            />
            <div className="flex space-x-2">
              <Button
                variant="default"
                size="sm"
                onClick={handlePriorityRequest}
                disabled={!priorityReason?.trim()}
                className="flex-1"
              >
                Submit Request
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setShowPriorityForm(false);
                  setPriorityReason('');
                }}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
            <p className="text-xs text-text-secondary">
              {priorityReason?.length}/200 characters
            </p>
          </div>
        )}
      </div>
      {/* Other Actions */}
      <div className="space-y-3">
        <Button
          variant="outline"
          onClick={onReschedule}
          className="w-full flex items-center justify-center space-x-2"
        >
          <Icon name="Calendar" size={16} />
          <span>Reschedule Appointment</span>
        </Button>

        <Button
          variant="outline"
          onClick={onStartChat}
          className="w-full flex items-center justify-center space-x-2"
        >
          <Icon name="MessageCircle" size={16} />
          <span>Chat with Assistant</span>
        </Button>

        <Button
          variant="outline"
          className="w-full flex items-center justify-center space-x-2"
        >
          <Icon name="Video" size={16} />
          <span>Request Teleconsultation</span>
        </Button>

        <Button
          variant="outline"
          className="w-full flex items-center justify-center space-x-2"
        >
          <Icon name="Share" size={16} />
          <span>Share Queue Status</span>
        </Button>
      </div>
      {/* Emergency Contact */}
      <div className="mt-6 pt-6 border-t border-border">
        <Button
          variant="outline"
          className="w-full border-error text-error hover:bg-error hover:text-white flex items-center justify-center space-x-2"
        >
          <Icon name="AlertTriangle" size={16} />
          <span>Emergency Contact</span>
        </Button>
        <p className="text-xs text-text-secondary text-center mt-2">
          For urgent medical situations only
        </p>
      </div>
    </div>
  );
};

export default QuickActionPanel;