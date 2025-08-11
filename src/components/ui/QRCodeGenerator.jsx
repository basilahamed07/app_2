import React, { useState, useEffect } from 'react';
import QRCode from 'react-qr-code';
import Icon from '../AppIcon';
import Button from './Button';

const QRCodeGenerator = ({ 
  queueData, 
  patientInfo, 
  className = '',
  onQRGenerated,
  showDownloadButton = true 
}) => {
  const [qrValue, setQrValue] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (queueData && patientInfo) {
      generateQRCode();
    }
  }, [queueData, patientInfo]);

  const generateQRCode = () => {
    setIsGenerating(true);
    
    const qrData = {
      patientId: patientInfo?.id || 'patient-123',
      tokenNumber: queueData?.tokenNumber || Math.floor(Math.random() * 1000) + 100,
      departmentId: queueData?.departmentId || 'cardiology',
      appointmentTime: queueData?.appointmentTime || new Date()?.toISOString(),
      queuePosition: queueData?.currentPosition || 1,
      hospitalId: 'HOSP_001',
      timestamp: new Date()?.toISOString(),
      type: 'queue_token'
    };

    const qrString = JSON.stringify(qrData);
    setQrValue(qrString);
    
    setTimeout(() => {
      setIsGenerating(false);
      onQRGenerated?.(qrData);
    }, 1000);
  };

  const downloadQRCode = () => {
    const svg = document.getElementById('qr-code-svg');
    const svgData = new XMLSerializer()?.serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas?.getContext('2d');
    const img = new Image();
    
    canvas.width = 300;
    canvas.height = 300;
    
    img.onload = () => {
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas?.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.download = `queue-token-${queueData?.tokenNumber || 'token'}.png`;
      downloadLink.href = pngFile;
      downloadLink?.click();
    };
    
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  const shareQRCode = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Queue Token',
          text: `Your queue token: #${queueData?.tokenNumber}. Position: ${queueData?.currentPosition}`,
          url: window.location?.href
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback to copying to clipboard
      navigator.clipboard?.writeText(qrValue);
      alert('QR code data copied to clipboard!');
    }
  };

  if (isGenerating) {
    return (
      <div className={`bg-surface rounded-2xl p-6 medical-shadow-lg border border-border ${className}`}>
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">Generating QR Code</h3>
          <p className="text-text-secondary">Please wait while we create your token...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-surface rounded-2xl p-6 medical-shadow-lg border border-border ${className}`}>
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <Icon name="QrCode" size={24} className="text-primary mr-2" />
          <h3 className="text-lg font-semibold text-text-primary">Your Queue Token</h3>
        </div>

        {qrValue && (
          <div className="mb-6">
            <div className="bg-white p-4 rounded-xl inline-block medical-shadow">
              <QRCode
                id="qr-code-svg"
                value={qrValue}
                size={200}
                style={{ height: "auto", maxWidth: "100%", width: "100%" }}
              />
            </div>
          </div>
        )}

        <div className="space-y-4">
          {/* Token Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-primary/10 rounded-lg p-3">
              <div className="text-2xl font-bold text-primary">
                #{queueData?.tokenNumber || '---'}
              </div>
              <div className="text-xs text-text-secondary">Token Number</div>
            </div>
            <div className="bg-success/10 rounded-lg p-3">
              <div className="text-2xl font-bold text-success">
                #{queueData?.currentPosition || '1'}
              </div>
              <div className="text-xs text-text-secondary">Queue Position</div>
            </div>
          </div>

          {/* Department Info */}
          <div className="p-3 bg-muted/50 rounded-lg">
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-secondary">Department:</span>
              <span className="font-medium text-text-primary capitalize">
                {queueData?.departmentId || 'Cardiology'}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm mt-1">
              <span className="text-text-secondary">Estimated Wait:</span>
              <span className="font-medium text-primary">
                {queueData?.estimatedWaitTime || '15'} minutes
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2">
            {showDownloadButton && (
              <Button 
                variant="outline" 
                onClick={downloadQRCode}
                className="flex-1"
                iconName="Download"
                iconPosition="left"
              >
                Download
              </Button>
            )}
            <Button 
              onClick={shareQRCode}
              className="flex-1"
              iconName="Share"
              iconPosition="left"
            >
              Share Token
            </Button>
          </div>

          {/* Instructions */}
          <div className="p-3 bg-accent/10 border border-accent/20 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Info" size={16} className="text-accent" />
              <span className="text-sm font-medium text-accent">How to use:</span>
            </div>
            <ul className="text-xs text-text-secondary space-y-1 text-left">
              <li>• Show this QR code at the reception</li>
              <li>• Keep your phone charged and ready</li>
              <li>• Arrive 15 minutes before your estimated time</li>
              <li>• Follow the live queue updates for real-time status</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRCodeGenerator;