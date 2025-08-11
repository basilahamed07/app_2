import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const WaitTimePredictor = ({ estimatedWaitTime, confidence, departureTime, doctorStatus }) => {
  const [timeLeft, setTimeLeft] = useState(estimatedWaitTime);
  const [confidenceLevel, setConfidenceLevel] = useState(confidence);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => Math.max(0, prev - 1));
      // Simulate confidence changes
      setConfidenceLevel(prev => Math.min(95, prev + Math.random() * 2 - 1));
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const getConfidenceColor = () => {
    if (confidenceLevel >= 80) return 'text-success';
    if (confidenceLevel >= 60) return 'text-warning';
    return 'text-error';
  };

  const getConfidenceBg = () => {
    if (confidenceLevel >= 80) return 'bg-success/10';
    if (confidenceLevel >= 60) return 'bg-warning/10';
    return 'bg-error/10';
  };

  const getDoctorStatusColor = () => {
    const statusColors = {
      'on-schedule': 'text-success',
      'running-late': 'text-warning',
      'emergency': 'text-error',
      'break': 'text-text-secondary'
    };
    return statusColors?.[doctorStatus] || 'text-text-secondary';
  };

  const getDoctorStatusIcon = () => {
    const statusIcons = {
      'on-schedule': 'CheckCircle',
      'running-late': 'Clock',
      'emergency': 'AlertTriangle',
      'break': 'Coffee'
    };
    return statusIcons?.[doctorStatus] || 'User';
  };

  const getDoctorStatusText = () => {
    const statusTexts = {
      'on-schedule': 'On Schedule',
      'running-late': 'Running Late',
      'emergency': 'Emergency Case',
      'break': 'On Break'
    };
    return statusTexts?.[doctorStatus] || 'Unknown';
  };

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const formatDepartureTime = (time) => {
    const now = new Date();
    const departure = new Date(now.getTime() + time * 60000);
    return departure?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="bg-surface rounded-2xl p-6 medical-shadow border border-border">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">AI Wait Time Prediction</h3>
        <div className="flex items-center space-x-2">
          <Icon name="Brain" size={16} className="text-primary" />
          <span className="text-sm text-primary font-medium">LSTM Model</span>
        </div>
      </div>

      {/* Main Prediction Display */}
      <div className="text-center mb-6">
        <div className="relative inline-block">
          <div className="text-5xl font-bold text-primary mb-2">
            {formatTime(timeLeft)}
          </div>
          <div className={`absolute -top-2 -right-8 px-2 py-1 rounded-full text-xs font-semibold ${getConfidenceBg()} ${getConfidenceColor()}`}>
            {Math.round(confidenceLevel)}%
          </div>
        </div>
        <p className="text-text-secondary">Estimated wait time remaining</p>
      </div>

      {/* Confidence Meter */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-text-primary">Prediction Confidence</span>
          <span className={`text-sm font-semibold ${getConfidenceColor()}`}>
            {Math.round(confidenceLevel)}%
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-500 ${
              confidenceLevel >= 80 ? 'bg-success' : confidenceLevel >= 60 ? 'bg-warning' : 'bg-error'
            }`}
            style={{ width: `${confidenceLevel}%` }}
          ></div>
        </div>
      </div>

      {/* Doctor Status */}
      <div className="bg-muted/50 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${getDoctorStatusColor() === 'text-success' ? 'bg-success/10' : getDoctorStatusColor() === 'text-warning' ? 'bg-warning/10' : getDoctorStatusColor() === 'text-error' ? 'bg-error/10' : 'bg-muted'}`}>
              <Icon name={getDoctorStatusIcon()} size={20} className={getDoctorStatusColor()} />
            </div>
            <div>
              <h4 className="font-semibold text-text-primary">Dr. Sarah Johnson</h4>
              <p className={`text-sm ${getDoctorStatusColor()}`}>{getDoctorStatusText()}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold text-text-primary">Room 204</div>
            <div className="text-xs text-text-secondary">Cardiology</div>
          </div>
        </div>
      </div>

      {/* Departure Recommendation */}
      <div className="bg-accent/10 rounded-lg p-4">
        <div className="flex items-center space-x-3 mb-3">
          <Icon name="Navigation" size={20} className="text-accent" />
          <h4 className="font-semibold text-accent">Departure Recommendation</h4>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Leave home at:</span>
            <span className="font-mono font-semibold text-text-primary">
              {formatDepartureTime(departureTime)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Travel time:</span>
            <span className="font-mono font-semibold text-text-primary">
              {Math.floor(departureTime / 2)}m
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Buffer time:</span>
            <span className="font-mono font-semibold text-text-primary">
              {Math.floor(departureTime / 4)}m
            </span>
          </div>
        </div>
      </div>

      {/* Prediction Factors */}
      <div className="mt-6 pt-6 border-t border-border">
        <h4 className="font-semibold text-text-primary mb-3">Prediction Factors</h4>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Historical patterns:</span>
            <span className="text-success font-medium">High impact</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Current queue load:</span>
            <span className="text-warning font-medium">Medium impact</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Doctor efficiency:</span>
            <span className="text-success font-medium">High impact</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Emergency cases:</span>
            <span className="text-error font-medium">Low impact</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaitTimePredictor;