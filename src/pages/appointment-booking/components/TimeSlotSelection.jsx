import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TimeSlotSelection = ({ selectedDoctor, selectedSlot, onSlotSelect, onNext, onBack }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const generateTimeSlots = () => {
    const slots = [];
    const today = new Date();
    const isToday = selectedDate?.toDateString() === today?.toDateString();
    
    const startHour = isToday ? Math.max(9, today?.getHours() + 1) : 9;
    const endHour = 17;

    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = new Date(selectedDate);
        time?.setHours(hour, minute, 0, 0);
        
        const timeString = time?.toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        });

        // Simulate different wait times and availability
        const queuePosition = Math.floor(Math.random() * 8) + 1;
        const waitTime = queuePosition * 15;
        const isAvailable = Math.random() > 0.3;
        const isRecommended = Math.random() > 0.7;

        slots?.push({
          id: `${hour}-${minute}`,
          time: timeString,
          datetime: time,
          queuePosition,
          waitTime,
          isAvailable,
          isRecommended,
          departureAlert: `Leave by ${new Date(time.getTime() - (waitTime + 30) * 60000)?.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}`,
          waitCategory: waitTime <= 15 ? 'immediate' : waitTime <= 45 ? 'short' : 'long'
        });
      }
    }
    
    return slots?.filter(slot => slot?.isAvailable);
  };

  const getNext7Days = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date?.setDate(today?.getDate() + i);
      days?.push(date);
    }
    
    return days;
  };

  const getSlotColor = (slot) => {
    if (slot?.isRecommended) return 'border-success bg-success/10 text-success';
    switch (slot?.waitCategory) {
      case 'immediate': return 'border-success bg-success/5 text-success';
      case 'short': return 'border-warning bg-warning/5 text-warning';
      case 'long': return 'border-error bg-error/5 text-error';
      default: return 'border-border bg-surface text-text-primary';
    }
  };

  const timeSlots = generateTimeSlots();
  const days = getNext7Days();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">
            Select Time Slot
          </h3>
          <p className="text-text-secondary">
            {selectedDoctor?.name} - Choose your preferred time
          </p>
        </div>
        <Button variant="ghost" onClick={onBack} iconName="ArrowLeft" iconPosition="left">
          Back
        </Button>
      </div>
      {/* Date Selection */}
      <div className="space-y-3">
        <h4 className="font-medium text-text-primary">Select Date</h4>
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {days?.map((date) => (
            <button
              key={date?.toISOString()}
              onClick={() => setSelectedDate(date)}
              className={`flex-shrink-0 p-3 rounded-lg border medical-transition min-w-[80px] text-center ${
                selectedDate?.toDateString() === date?.toDateString()
                  ? 'border-primary bg-primary/10 text-primary' :'border-border hover:border-primary/50'
              }`}
            >
              <div className="text-xs text-text-secondary mb-1">
                {date?.toLocaleDateString('en-US', { weekday: 'short' })}
              </div>
              <div className="font-semibold">
                {date?.getDate()}
              </div>
              <div className="text-xs text-text-secondary">
                {date?.toLocaleDateString('en-US', { month: 'short' })}
              </div>
            </button>
          ))}
        </div>
      </div>
      {/* Time Slots */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-medium text-text-primary">Available Time Slots</h4>
          <div className="flex items-center space-x-4 text-xs">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-success rounded-full"></div>
              <span className="text-text-secondary">Immediate</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-warning rounded-full"></div>
              <span className="text-text-secondary">Short wait</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-error rounded-full"></div>
              <span className="text-text-secondary">Long wait</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {timeSlots?.map((slot) => (
            <button
              key={slot?.id}
              onClick={() => onSlotSelect(slot)}
              className={`p-3 rounded-lg border-2 medical-transition text-left relative ${
                selectedSlot?.id === slot?.id
                  ? 'border-primary bg-primary/10'
                  : `hover:border-primary/50 ${getSlotColor(slot)}`
              }`}
            >
              {slot?.isRecommended && (
                <div className="absolute -top-1 -right-1">
                  <div className="w-4 h-4 bg-success rounded-full flex items-center justify-center">
                    <Icon name="Sparkles" size={8} color="white" />
                  </div>
                </div>
              )}

              <div className="font-semibold text-text-primary mb-1">
                {slot?.time}
              </div>
              
              <div className="space-y-1 text-xs">
                <div className="flex items-center space-x-1">
                  <Icon name="Users" size={10} className="text-text-secondary" />
                  <span className="text-text-secondary">
                    Queue: #{slot?.queuePosition}
                  </span>
                </div>
                
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={10} className="text-text-secondary" />
                  <span className="text-text-secondary">
                    {slot?.waitTime} min wait
                  </span>
                </div>
                
                <div className="flex items-center space-x-1">
                  <Icon name="Navigation" size={10} className="text-text-secondary" />
                  <span className="text-text-secondary">
                    {slot?.departureAlert?.split(' ')?.slice(2)?.join(' ')}
                  </span>
                </div>
              </div>

              {selectedSlot?.id === slot?.id && (
                <div className="absolute top-2 right-2">
                  <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                    <Icon name="Check" size={12} color="white" />
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>

        {timeSlots?.length === 0 && (
          <div className="text-center py-8">
            <Icon name="Calendar" size={48} className="mx-auto text-text-secondary mb-4" />
            <h4 className="font-medium text-text-primary mb-2">No slots available</h4>
            <p className="text-text-secondary">Please select a different date</p>
          </div>
        )}
      </div>
      {selectedSlot && (
        <div className="bg-muted/50 rounded-lg p-4">
          <h5 className="font-medium text-text-primary mb-2">Selected Appointment</h5>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-text-secondary">Date:</span>
                <span className="font-medium text-text-primary">
                  {selectedDate?.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Time:</span>
                <span className="font-medium text-text-primary">{selectedSlot?.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Doctor:</span>
                <span className="font-medium text-text-primary">{selectedDoctor?.name}</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-text-secondary">Queue Position:</span>
                <span className="font-medium text-primary">#{selectedSlot?.queuePosition}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Expected Wait:</span>
                <span className="font-medium text-text-primary">{selectedSlot?.waitTime} minutes</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Leave Home By:</span>
                <span className="font-medium text-warning">{selectedSlot?.departureAlert?.split(' ')?.slice(2)?.join(' ')}</span>
              </div>
            </div>
          </div>
        </div>
      )}
      {selectedSlot && (
        <div className="flex justify-between pt-4 border-t border-border">
          <Button variant="outline" onClick={onBack} iconName="ArrowLeft" iconPosition="left">
            Back to Doctors
          </Button>
          <Button onClick={onNext} iconName="ArrowRight" iconPosition="right">
            Proceed to Payment
          </Button>
        </div>
      )}
    </div>
  );
};

export default TimeSlotSelection;