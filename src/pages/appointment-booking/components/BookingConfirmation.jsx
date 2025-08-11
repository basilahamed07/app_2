import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BookingConfirmation = ({ bookingData, onComplete }) => {
  const [qrCode, setQrCode] = useState('');
  const [showQR, setShowQR] = useState(false);

  useEffect(() => {
    // Generate QR code data
    const qrData = {
      appointmentId: bookingData?.appointmentId,
      patientId: 'PAT123456',
      doctorId: bookingData?.selectedDoctor?.id,
      datetime: bookingData?.selectedSlot?.datetime,
      queuePosition: bookingData?.selectedSlot?.queuePosition
    };
    setQrCode(JSON.stringify(qrData));
  }, [bookingData]);

  const handleAddToCalendar = () => {
    // Simulate calendar integration
    console.log('Adding to calendar...');
  };

  const handleDownloadQR = () => {
    // Simulate QR code download
    console.log('Downloading QR code...');
  };

  const handleShareAppointment = () => {
    // Simulate sharing functionality
    if (navigator.share) {
      navigator.share({
        title: 'Appointment Confirmation',
        text: `Appointment with ${bookingData?.selectedDoctor?.name} confirmed`,
        url: window.location?.href
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Success Header */}
      <div className="text-center">
        <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="CheckCircle" size={32} color="white" />
        </div>
        <h3 className="text-2xl font-semibold text-text-primary mb-2">
          Appointment Confirmed!
        </h3>
        <p className="text-text-secondary">
          Your appointment has been successfully booked
        </p>
      </div>
      {/* Appointment Details */}
      <div className="bg-success/10 border border-success/20 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-text-primary">Appointment Details</h4>
          <div className="text-right">
            <p className="text-sm text-text-secondary">Appointment ID</p>
            <p className="font-mono font-semibold text-primary">{bookingData?.appointmentId}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Icon name="User" size={20} className="text-text-secondary" />
              <div>
                <p className="text-sm text-text-secondary">Doctor</p>
                <p className="font-medium text-text-primary">{bookingData?.selectedDoctor?.name}</p>
                <p className="text-sm text-text-secondary">{bookingData?.selectedDoctor?.specialization}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Icon name="Calendar" size={20} className="text-text-secondary" />
              <div>
                <p className="text-sm text-text-secondary">Date & Time</p>
                <p className="font-medium text-text-primary">
                  {new Date()?.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
                <p className="text-sm text-text-secondary">{bookingData?.selectedSlot?.time}</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Icon name="MapPin" size={20} className="text-text-secondary" />
              <div>
                <p className="text-sm text-text-secondary">Location</p>
                <p className="font-medium text-text-primary">QueueFree Medical Center</p>
                <p className="text-sm text-text-secondary">Room 205, 2nd Floor</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Icon name="Users" size={20} className="text-text-secondary" />
              <div>
                <p className="text-sm text-text-secondary">Queue Position</p>
                <p className="font-medium text-primary">#{bookingData?.selectedSlot?.queuePosition}</p>
                <p className="text-sm text-text-secondary">Est. wait: {bookingData?.selectedSlot?.waitTime} min</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Payment Confirmation */}
      <div className="bg-muted/50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-medium text-text-primary">Payment Confirmed</h4>
          <div className="flex items-center space-x-2">
            <Icon name="CheckCircle" size={16} className="text-success" />
            <span className="text-sm text-success font-medium">Paid</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex justify-between">
            <span className="text-text-secondary">Amount Paid:</span>
            <span className="font-medium text-text-primary">${bookingData?.paymentData?.amount}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Transaction ID:</span>
            <span className="font-mono text-text-primary">{bookingData?.paymentData?.transactionId}</span>
          </div>
        </div>
      </div>
      {/* QR Code Section */}
      <div className="bg-surface border border-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-medium text-text-primary">Quick Check-in QR Code</h4>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowQR(!showQR)}
            iconName={showQR ? 'ChevronUp' : 'ChevronDown'}
            iconPosition="right"
          >
            {showQR ? 'Hide' : 'Show'} QR
          </Button>
        </div>

        {showQR && (
          <div className="text-center">
            <div className="w-48 h-48 bg-muted rounded-lg mx-auto mb-4 flex items-center justify-center">
              <Icon name="QrCode" size={64} className="text-text-secondary" />
            </div>
            <p className="text-sm text-text-secondary mb-4">
              Show this QR code at the hospital reception for instant check-in
            </p>
            <div className="flex justify-center space-x-2">
              <Button variant="outline" size="sm" onClick={handleDownloadQR}>
                <Icon name="Download" size={16} className="mr-2" />
                Download
              </Button>
              <Button variant="outline" size="sm" onClick={handleShareAppointment}>
                <Icon name="Share" size={16} className="mr-2" />
                Share
              </Button>
            </div>
          </div>
        )}
      </div>
      {/* Important Instructions */}
      <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="AlertTriangle" size={20} className="text-warning mt-0.5" />
          <div>
            <h4 className="font-medium text-text-primary mb-2">Important Instructions</h4>
            <ul className="text-sm text-text-secondary space-y-1">
              <li>• Arrive 15 minutes before your appointment time</li>
              <li>• Bring a valid ID and insurance card</li>
              <li>• Use the QR code for quick check-in at reception</li>
              <li>• You'll receive SMS updates about queue status</li>
              <li>• Cancellation allowed up to 2 hours before appointment</li>
            </ul>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Button
            variant="outline"
            onClick={handleAddToCalendar}
            iconName="Calendar"
            iconPosition="left"
            fullWidth
          >
            Add to Calendar
          </Button>
          <Button
            variant="outline"
            onClick={() => window.location.href = '/live-queue-tracking'}
            iconName="Clock"
            iconPosition="left"
            fullWidth
          >
            Track Queue Status
          </Button>
        </div>

        <Button
          onClick={onComplete}
          iconName="Home"
          iconPosition="left"
          fullWidth
        >
          Back to Dashboard
        </Button>
      </div>
      {/* Support Contact */}
      <div className="text-center pt-4 border-t border-border">
        <p className="text-sm text-text-secondary mb-2">
          Need help? Contact our support team
        </p>
        <div className="flex justify-center space-x-4">
          <Button variant="ghost" size="sm" iconName="Phone" iconPosition="left">
            Call Support
          </Button>
          <Button variant="ghost" size="sm" iconName="MessageCircle" iconPosition="left">
            Live Chat
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;