import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const QueuePositionDisplay = ({ currentPosition, totalAhead, estimatedWaitTime }) => {
  const [animatedPosition, setAnimatedPosition] = useState(currentPosition);
  const [pulseActive, setPulseActive] = useState(false);

  useEffect(() => {
    if (currentPosition !== animatedPosition) {
      setPulseActive(true);
      const timer = setTimeout(() => {
        setAnimatedPosition(currentPosition);
        setPulseActive(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [currentPosition, animatedPosition]);

  const getPositionColor = () => {
    if (currentPosition <= 3) return 'text-success';
    if (currentPosition <= 10) return 'text-warning';
    return 'text-primary';
  };

  const getPositionBgColor = () => {
    if (currentPosition <= 3) return 'bg-gradient-to-br from-success/10 to-success/20 border-success/30';
    if (currentPosition <= 10) return 'bg-gradient-to-br from-warning/10 to-warning/20 border-warning/30';
    return 'bg-gradient-to-br from-primary/10 to-primary/20 border-primary/30';
  };

  const getProgressPercentage = () => {
    const maxPosition = 20; // Assume max queue is 20
    return Math.max(0, ((maxPosition - currentPosition) / maxPosition) * 100);
  };

  return (
    <div className="bg-gradient-to-br from-surface via-surface to-muted/20 rounded-3xl p-8 medical-shadow-lg border border-border/50">
      <div className="text-center">
        <div className="flex items-center justify-center mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-primary to-primary/80 rounded-lg flex items-center justify-center mr-3">
            <Icon name="Clock" size={20} className="text-white" />
          </div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-text-primary to-primary bg-clip-text text-transparent">
            Your Queue Position
          </h2>
        </div>
        
        <div className={`relative w-40 h-40 mx-auto mb-8 rounded-full border-4 ${getPositionBgColor()} ${pulseActive ? 'animate-pulse' : ''} overflow-hidden`}>
          {/* Progress ring */}
          <div className="absolute inset-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-muted opacity-30"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                className={currentPosition <= 3 ? 'text-success' : currentPosition <= 10 ? 'text-warning' : 'text-primary'}
                strokeDasharray={`${getProgressPercentage() * 2.83} 283`}
                style={{
                  transition: 'stroke-dasharray 0.5s ease-in-out'
                }}
              />
            </svg>
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className={`text-5xl font-bold ${getPositionColor()}`}>
                #{animatedPosition}
              </div>
              <div className="text-xs text-text-secondary mt-1 font-medium">
                Position
              </div>
            </div>
          </div>
          
          {/* Animated dots */}
          <div className="absolute inset-0 rounded-full">
            <div className={`w-3 h-3 ${currentPosition <= 3 ? 'bg-success' : currentPosition <= 10 ? 'bg-warning' : 'bg-primary'} rounded-full absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse`}></div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-error/10 to-error/20 rounded-2xl p-4 border border-error/20">
            <div className="text-3xl font-bold text-error">{totalAhead}</div>
            <div className="text-xs text-text-secondary font-medium">Patients Ahead</div>
            <div className="text-xs text-error/70 mt-1">in queue</div>
          </div>
          <div className="bg-gradient-to-br from-primary/10 to-primary/20 rounded-2xl p-4 border border-primary/20">
            <div className="text-3xl font-bold text-primary">{estimatedWaitTime}min</div>
            <div className="text-xs text-text-secondary font-medium">Est. Wait Time</div>
            <div className="text-xs text-primary/70 mt-1">approx.</div>
          </div>
        </div>

        {/* Enhanced status indicator */}
        <div className="p-4 bg-gradient-to-r from-accent/10 via-success/5 to-accent/10 rounded-2xl border border-accent/20">
          <div className="flex items-center justify-center space-x-3">
            <div className="relative">
              <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
              <div className="absolute inset-0 w-3 h-3 bg-success rounded-full animate-ping opacity-75"></div>
            </div>
            <div className="text-center">
              <span className="text-sm font-semibold text-accent">🔴 Live Tracking Active</span>
              <p className="text-xs text-text-secondary mt-1">Updates every 10 seconds</p>
            </div>
          </div>
        </div>

        {/* Quick tips */}
        <div className="mt-6 p-3 bg-muted/30 rounded-xl">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Icon name="Lightbulb" size={16} className="text-warning" />
            <span className="text-sm font-medium text-warning">Pro Tip</span>
          </div>
          <p className="text-xs text-text-secondary">
            {currentPosition <= 5 
              ? "You're almost there! Please be ready to enter when called."
              : currentPosition <= 15 
              ? "Great time to grab a coffee or use the restroom nearby." :"Consider rescheduling if urgent. Current wait time is longer than usual."
            }
          </p>
        </div>
      </div>
    </div>
  );
};

export default QueuePositionDisplay;