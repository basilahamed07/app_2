import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VoiceCommandFAB = () => {
  const [isListening, setIsListening] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [voiceCommands] = useState([
    {
      id: 'book-appointment',
      command: 'Book appointment',
      description: 'Schedule a new appointment',
      icon: 'Calendar'
    },
    {
      id: 'check-queue',
      command: 'Check queue status',
      description: 'Get current queue position',
      icon: 'Clock'
    },
    {
      id: 'cancel-appointment',
      command: 'Cancel appointment',
      description: 'Cancel existing appointment',
      icon: 'X'
    },
    {
      id: 'emergency',
      command: 'Emergency help',
      description: 'Request emergency assistance',
      icon: 'AlertTriangle'
    }
  ]);

  useEffect(() => {
    let timeout;
    if (isListening) {
      // Simulate voice recognition
      timeout = setTimeout(() => {
        setTranscript('Book appointment with cardiologist');
        setIsListening(false);
        handleVoiceCommand('Book appointment with cardiologist');
      }, 3000);
    }
    return () => clearTimeout(timeout);
  }, [isListening]);

  const handleVoiceCommand = (command) => {
    console.log('Voice command received:', command);
    
    // Process voice command
    if (command?.toLowerCase()?.includes('book appointment')) {
      window.location.href = '/appointment-booking';
    } else if (command?.toLowerCase()?.includes('queue status')) {
      window.location.href = '/live-queue-tracking';
    } else if (command?.toLowerCase()?.includes('emergency')) {
      console.log('Emergency request initiated via voice');
    }
    
    setTranscript('');
    setIsExpanded(false);
  };

  const startListening = () => {
    setIsListening(true);
    setTranscript('');
    console.log('Voice recognition started...');
  };

  const stopListening = () => {
    setIsListening(false);
    setTranscript('');
  };

  const handleQuickCommand = (command) => {
    handleVoiceCommand(command?.command);
  };

  return (
    <>
      {/* Voice Commands Panel */}
      {isExpanded && (
        <>
          <div 
            className="fixed inset-0 z-80" 
            onClick={() => setIsExpanded(false)}
          />
          <div className="fixed bottom-24 right-6 w-80 bg-popover border border-border rounded-lg medical-shadow-lg z-90 animate-slide-in">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-text-primary">Voice Commands</h3>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="p-1 rounded hover:bg-muted medical-transition"
                >
                  <Icon name="X" size={16} className="text-text-secondary" />
                </button>
              </div>
            </div>
            
            {/* Voice Status */}
            {(isListening || transcript) && (
              <div className="p-4 border-b border-border">
                {isListening ? (
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-error rounded-full animate-pulse"></div>
                    <span className="text-sm text-text-primary">Listening...</span>
                    <div className="flex space-x-1">
                      <div className="w-1 h-4 bg-primary rounded animate-pulse" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-1 h-6 bg-primary rounded animate-pulse" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-1 h-3 bg-primary rounded animate-pulse" style={{ animationDelay: '300ms' }}></div>
                      <div className="w-1 h-5 bg-primary rounded animate-pulse" style={{ animationDelay: '450ms' }}></div>
                    </div>
                  </div>
                ) : transcript && (
                  <div className="bg-muted rounded-lg p-3">
                    <p className="text-sm text-text-primary">"{transcript}"</p>
                  </div>
                )}
              </div>
            )}
            
            {/* Quick Commands */}
            <div className="p-4 space-y-2 max-h-64 overflow-y-auto">
              <h4 className="text-sm font-medium text-text-secondary mb-3">Quick Commands</h4>
              {voiceCommands?.map((cmd) => (
                <button
                  key={cmd?.id}
                  onClick={() => handleQuickCommand(cmd)}
                  className="w-full p-3 rounded-lg border border-border hover:border-primary/50 hover:bg-muted medical-transition text-left"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon name={cmd?.icon} size={16} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <h5 className="font-medium text-text-primary text-sm">"{cmd?.command}"</h5>
                      <p className="text-xs text-text-secondary">{cmd?.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="p-4 border-t border-border bg-muted/50">
              <div className="flex items-center space-x-2 text-xs text-text-secondary">
                <Icon name="Info" size={12} />
                <span>Speak clearly and wait for the beep</span>
              </div>
            </div>
          </div>
        </>
      )}
      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-90 flex flex-col items-end space-y-3">
        {/* Voice Command Button */}
        <button
          onClick={isListening ? stopListening : startListening}
          className={`w-14 h-14 rounded-full medical-shadow-lg medical-transition hover:scale-105 active:scale-95 ${
            isListening 
              ? 'bg-error text-white animate-pulse' :'bg-primary text-white hover:bg-primary/90'
          }`}
          title={isListening ? 'Stop Listening' : 'Voice Commands'}
        >
          <Icon 
            name={isListening ? 'MicOff' : 'Mic'} 
            size={24} 
            className="mx-auto" 
          />
        </button>

        {/* Expand Commands Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-12 h-12 bg-surface border border-border rounded-full medical-shadow medical-transition hover:scale-105 active:scale-95 hover:bg-muted"
          title="Voice Command Options"
        >
          <Icon 
            name={isExpanded ? 'ChevronDown' : 'MessageCircle'} 
            size={20} 
            className="mx-auto text-text-primary" 
          />
        </button>
      </div>
      {/* Accessibility Ring */}
      <div className="fixed bottom-6 right-6 w-14 h-14 rounded-full border-2 border-transparent hover:border-primary/30 medical-transition pointer-events-none z-85"></div>
    </>
  );
};

export default VoiceCommandFAB;