import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AlternativeAuthOptions = ({ onQRLogin, onVoiceLogin, onSocialLogin }) => {
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const handleQRLogin = () => {
    setShowQRScanner(true);
    // Simulate QR scan success
    setTimeout(() => {
      setShowQRScanner(false);
      onQRLogin();
    }, 2000);
  };

  const handleVoiceLogin = () => {
    setIsListening(true);
    // Simulate voice recognition
    setTimeout(() => {
      setIsListening(false);
      onVoiceLogin();
    }, 3000);
  };

  return (
    <div className="mt-6 space-y-4">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-surface text-text-secondary">Or continue with</span>
        </div>
      </div>

      {/* QR Scanner Modal */}
      {showQRScanner && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-100 p-4">
          <div className="bg-surface rounded-lg p-6 w-full max-w-sm text-center">
            <div className="w-48 h-48 bg-muted rounded-lg mx-auto mb-4 flex items-center justify-center">
              <div className="animate-pulse">
                <Icon name="QrCode" size={64} className="text-primary" />
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-2">Scanning QR Code...</h3>
            <p className="text-text-secondary text-sm mb-4">Point your camera at the QR code from kiosk</p>
            <Button
              variant="outline"
              onClick={() => setShowQRScanner(false)}
              className="w-full"
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Voice Recognition Modal */}
      {isListening && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-100 p-4">
          <div className="bg-surface rounded-lg p-6 w-full max-w-sm text-center">
            <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Icon name="Mic" size={32} className="text-primary animate-pulse" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Listening...</h3>
            <p className="text-text-secondary text-sm mb-4">Say "Login as [Your Name]" or "Register new patient"</p>
            <Button
              variant="outline"
              onClick={() => setIsListening(false)}
              className="w-full"
            >
              Stop Listening
            </Button>
          </div>
        </div>
      )}

      {/* Alternative Login Methods */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="outline"
          onClick={handleQRLogin}
          className="flex items-center justify-center space-x-2"
        >
          <Icon name="QrCode" size={16} />
          <span>QR Code</span>
        </Button>

        <Button
          variant="outline"
          onClick={handleVoiceLogin}
          className="flex items-center justify-center space-x-2"
        >
          <Icon name="Mic" size={16} />
          <span>Voice Login</span>
        </Button>
      </div>

      {/* Social Login Options */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="outline"
          onClick={() => onSocialLogin('google')}
          className="flex items-center justify-center space-x-2"
        >
          <div className="w-4 h-4 bg-red-500 rounded-full"></div>
          <span>Google</span>
        </Button>

        <Button
          variant="outline"
          onClick={() => onSocialLogin('apple')}
          className="flex items-center justify-center space-x-2"
        >
          <Icon name="Apple" size={16} />
          <span>Apple</span>
        </Button>
      </div>
    </div>
  );
};

export default AlternativeAuthOptions;