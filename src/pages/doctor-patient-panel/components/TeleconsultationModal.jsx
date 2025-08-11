import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TeleconsultationModal = ({ isOpen, onClose, patient }) => {
  const [callStatus, setCallStatus] = useState('connecting'); // connecting, connected, ended
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [connectionQuality, setConnectionQuality] = useState('good');

  useEffect(() => {
    if (isOpen && callStatus === 'connecting') {
      // Simulate connection process
      const timer = setTimeout(() => {
        setCallStatus('connected');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, callStatus]);

  useEffect(() => {
    let interval;
    if (callStatus === 'connected') {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [callStatus]);

  useEffect(() => {
    // Simulate connection quality changes
    if (callStatus === 'connected') {
      const qualityInterval = setInterval(() => {
        const qualities = ['excellent', 'good', 'fair', 'poor'];
        const randomQuality = qualities?.[Math.floor(Math.random() * qualities?.length)];
        setConnectionQuality(randomQuality);
      }, 10000);
      return () => clearInterval(qualityInterval);
    }
  }, [callStatus]);

  if (!isOpen) return null;

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const getQualityColor = (quality) => {
    switch (quality) {
      case 'excellent': return 'text-success';
      case 'good': return 'text-success';
      case 'fair': return 'text-warning';
      case 'poor': return 'text-error';
      default: return 'text-text-secondary';
    }
  };

  const getQualityIcon = (quality) => {
    switch (quality) {
      case 'excellent': return 'Wifi';
      case 'good': return 'Wifi';
      case 'fair': return 'WifiOff';
      case 'poor': return 'WifiOff';
      default: return 'Wifi';
    }
  };

  const handleEndCall = () => {
    setCallStatus('ended');
    setTimeout(() => {
      onClose();
      // Reset state
      setCallStatus('connecting');
      setCallDuration(0);
      setIsMuted(false);
      setIsVideoOn(true);
      setIsRecording(false);
    }, 2000);
  };

  const handleToggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleToggleVideo = () => {
    setIsVideoOn(!isVideoOn);
  };

  const handleToggleRecording = () => {
    setIsRecording(!isRecording);
  };

  const handleShareScreen = () => {
    console.log('Screen sharing started');
  };

  const handleSendMessage = () => {
    console.log('Opening chat');
  };

  return (
    <div className="fixed inset-0 bg-black/80 z-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl h-full max-h-[90vh] bg-surface rounded-lg overflow-hidden medical-shadow-lg">
        {/* Header */}
        <div className="p-4 bg-primary text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img
              src={patient?.avatar || 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'}
              alt={patient?.name || 'Patient'}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h3 className="font-semibold">{patient?.name || 'Patient'}</h3>
              <div className="flex items-center space-x-2 text-sm opacity-90">
                <span>
                  {callStatus === 'connecting' && 'Connecting...'}
                  {callStatus === 'connected' && formatDuration(callDuration)}
                  {callStatus === 'ended' && 'Call Ended'}
                </span>
                {callStatus === 'connected' && (
                  <>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <Icon 
                        name={getQualityIcon(connectionQuality)} 
                        size={12} 
                        className={getQualityColor(connectionQuality)} 
                      />
                      <span className={getQualityColor(connectionQuality)}>
                        {connectionQuality}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {isRecording && (
              <div className="flex items-center space-x-1 bg-error px-2 py-1 rounded">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span className="text-xs">REC</span>
              </div>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-white hover:bg-white/20"
            >
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>

        {/* Video Area */}
        <div className="flex-1 relative bg-gray-900 min-h-[400px]">
          {callStatus === 'connecting' && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <Icon name="Loader2" size={48} className="mx-auto mb-4 animate-spin" />
                <h3 className="text-xl font-semibold mb-2">Connecting to {patient?.name || 'Patient'}</h3>
                <p className="text-gray-300">Please wait while we establish the connection...</p>
              </div>
            </div>
          )}

          {callStatus === 'connected' && (
            <div className="absolute inset-0 flex">
              {/* Main Video (Patient) */}
              <div className="flex-1 relative bg-gray-800 flex items-center justify-center">
                {isVideoOn ? (
                  <div className="w-full h-full bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
                    <div className="text-center text-white">
                      <img
                        src={patient?.avatar || 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'}
                        alt={patient?.name || 'Patient'}
                        className="w-32 h-32 rounded-full object-cover mx-auto mb-4"
                      />
                      <p className="text-lg">Video call with {patient?.name || 'Patient'}</p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-white">
                    <Icon name="VideoOff" size={64} className="mx-auto mb-4 opacity-50" />
                    <p>Video is turned off</p>
                  </div>
                )}
              </div>

              {/* Picture-in-Picture (Doctor) */}
              <div className="absolute top-4 right-4 w-48 h-36 bg-gray-700 rounded-lg overflow-hidden border-2 border-white/20">
                <div className="w-full h-full bg-gradient-to-br from-green-900 to-blue-900 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Icon name="User" size={32} className="mx-auto mb-2" />
                    <p className="text-sm">You</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {callStatus === 'ended' && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <Icon name="PhoneOff" size={48} className="mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Call Ended</h3>
                <p className="text-gray-300">Duration: {formatDuration(callDuration)}</p>
              </div>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="p-4 bg-gray-800 flex items-center justify-center space-x-4">
          <Button
            variant={isMuted ? "destructive" : "secondary"}
            size="lg"
            onClick={handleToggleMute}
            iconName={isMuted ? "MicOff" : "Mic"}
            className="w-12 h-12 rounded-full"
          />

          <Button
            variant={isVideoOn ? "secondary" : "destructive"}
            size="lg"
            onClick={handleToggleVideo}
            iconName={isVideoOn ? "Video" : "VideoOff"}
            className="w-12 h-12 rounded-full"
          />

          <Button
            variant="destructive"
            size="lg"
            onClick={handleEndCall}
            iconName="PhoneOff"
            className="w-16 h-12 rounded-full"
          />

          <Button
            variant={isRecording ? "destructive" : "secondary"}
            size="lg"
            onClick={handleToggleRecording}
            iconName="Circle"
            className="w-12 h-12 rounded-full"
          />

          <Button
            variant="secondary"
            size="lg"
            onClick={handleShareScreen}
            iconName="Monitor"
            className="w-12 h-12 rounded-full"
          />

          <Button
            variant="secondary"
            size="lg"
            onClick={handleSendMessage}
            iconName="MessageSquare"
            className="w-12 h-12 rounded-full"
          />
        </div>

        {/* Call Info */}
        {callStatus === 'connected' && (
          <div className="px-4 py-2 bg-muted text-center">
            <div className="flex items-center justify-center space-x-4 text-sm text-text-secondary">
              <span>Call Duration: {formatDuration(callDuration)}</span>
              <span>•</span>
              <span>Quality: {connectionQuality}</span>
              {isRecording && (
                <>
                  <span>•</span>
                  <span className="text-error">Recording Active</span>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeleconsultationModal;