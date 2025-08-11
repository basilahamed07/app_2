import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VoiceCommandInterface = ({ onCommand }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(false);
  const [lastCommand, setLastCommand] = useState(null);

  useEffect(() => {
    // Check if speech recognition is supported
    setIsSupported('webkitSpeechRecognition' in window || 'SpeechRecognition' in window);
  }, []);

  const startListening = () => {
    if (!isSupported) return;

    setIsListening(true);
    setTranscript('');

    // Simulate voice recognition
    setTimeout(() => {
      const mockCommands = [
        'Call next patient',
        'Show patient history for Sarah Johnson',
        'Prescribe medication',
        'Order blood test',
        'Schedule follow-up appointment',
        'Start consultation',
        'End consultation',
        'Add notes to patient record'
      ];
      
      const randomCommand = mockCommands?.[Math.floor(Math.random() * mockCommands?.length)];
      setTranscript(randomCommand);
      
      setTimeout(() => {
        processCommand(randomCommand);
        setIsListening(false);
      }, 1000);
    }, 2000);
  };

  const stopListening = () => {
    setIsListening(false);
  };

  const processCommand = (command) => {
    const processedCommand = {
      text: command,
      timestamp: new Date(),
      action: determineAction(command)
    };
    
    setLastCommand(processedCommand);
    
    if (onCommand) {
      onCommand(processedCommand);
    }
  };

  const determineAction = (command) => {
    const lowerCommand = command?.toLowerCase();
    
    if (lowerCommand?.includes('call next') || lowerCommand?.includes('next patient')) {
      return 'call_next_patient';
    } else if (lowerCommand?.includes('show') && lowerCommand?.includes('history')) {
      return 'show_patient_history';
    } else if (lowerCommand?.includes('prescribe')) {
      return 'open_prescription';
    } else if (lowerCommand?.includes('order') && (lowerCommand?.includes('test') || lowerCommand?.includes('lab'))) {
      return 'order_labs';
    } else if (lowerCommand?.includes('schedule') && lowerCommand?.includes('follow')) {
      return 'schedule_followup';
    } else if (lowerCommand?.includes('start consultation')) {
      return 'start_consultation';
    } else if (lowerCommand?.includes('end consultation')) {
      return 'end_consultation';
    } else if (lowerCommand?.includes('add notes')) {
      return 'add_notes';
    }
    
    return 'unknown';
  };

  const getActionIcon = (action) => {
    switch (action) {
      case 'call_next_patient': return 'Phone';
      case 'show_patient_history': return 'FileText';
      case 'open_prescription': return 'Pill';
      case 'order_labs': return 'TestTube';
      case 'schedule_followup': return 'Calendar';
      case 'start_consultation': return 'Play';
      case 'end_consultation': return 'Square';
      case 'add_notes': return 'Edit';
      default: return 'HelpCircle';
    }
  };

  const getActionColor = (action) => {
    switch (action) {
      case 'call_next_patient': return 'text-success';
      case 'show_patient_history': return 'text-primary';
      case 'open_prescription': return 'text-accent';
      case 'order_labs': return 'text-warning';
      case 'schedule_followup': return 'text-secondary';
      case 'start_consultation': return 'text-success';
      case 'end_consultation': return 'text-error';
      case 'add_notes': return 'text-primary';
      default: return 'text-text-secondary';
    }
  };

  if (!isSupported) {
    return (
      <div className="p-4 bg-warning/10 border border-warning rounded-lg">
        <div className="flex items-center space-x-2">
          <Icon name="AlertTriangle" size={16} className="text-warning" />
          <span className="text-sm text-warning">
            Voice commands not supported in this browser
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface border border-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-text-primary flex items-center">
          <Icon name="Mic" size={16} className="mr-2" />
          Voice Commands
        </h3>
        <div className="flex items-center space-x-2">
          {isListening && (
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-error rounded-full animate-pulse"></div>
              <span className="text-xs text-error font-medium">Listening</span>
            </div>
          )}
        </div>
      </div>
      {/* Voice Control Button */}
      <div className="flex items-center space-x-3 mb-4">
        <Button
          variant={isListening ? "destructive" : "default"}
          size="lg"
          onClick={isListening ? stopListening : startListening}
          iconName={isListening ? "MicOff" : "Mic"}
          iconPosition="left"
          className="flex-1"
        >
          {isListening ? 'Stop Listening' : 'Start Voice Command'}
        </Button>
      </div>
      {/* Transcript Display */}
      {(isListening || transcript) && (
        <div className="mb-4 p-3 bg-muted rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="MessageSquare" size={14} className="text-text-secondary" />
            <span className="text-sm font-medium text-text-secondary">
              {isListening ? 'Listening...' : 'Recognized:'}
            </span>
          </div>
          <p className="text-text-primary">
            {isListening ? (
              <span className="animate-pulse">Processing speech...</span>
            ) : (
              transcript || 'No speech detected'
            )}
          </p>
        </div>
      )}
      {/* Last Command */}
      {lastCommand && (
        <div className="mb-4 p-3 bg-success/10 border border-success/20 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon 
              name={getActionIcon(lastCommand?.action)} 
              size={14} 
              className={getActionColor(lastCommand?.action)} 
            />
            <span className="text-sm font-medium text-success">Command Executed</span>
            <span className="text-xs text-text-secondary ml-auto">
              {lastCommand?.timestamp?.toLocaleTimeString()}
            </span>
          </div>
          <p className="text-sm text-text-primary">{lastCommand?.text}</p>
        </div>
      )}
      {/* Quick Commands */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-text-secondary">Quick Commands:</h4>
        <div className="grid grid-cols-1 gap-2 text-xs">
          {[
            { text: '"Call next patient"', action: 'call_next_patient' },
            { text: '"Show patient history"', action: 'show_patient_history' },
            { text: '"Prescribe medication"', action: 'open_prescription' },
            { text: '"Order blood test"', action: 'order_labs' }
          ]?.map((cmd, index) => (
            <button
              key={index}
              onClick={() => processCommand(cmd?.text?.replace(/"/g, ''))}
              className="flex items-center space-x-2 p-2 rounded hover:bg-muted medical-transition text-left"
            >
              <Icon 
                name={getActionIcon(cmd?.action)} 
                size={12} 
                className={getActionColor(cmd?.action)} 
              />
              <span className="text-text-secondary">{cmd?.text}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VoiceCommandInterface;