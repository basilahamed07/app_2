import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const AppointmentTimeline = ({ appointmentHistory, futureAppointments }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('today');
  const [expandedEvent, setExpandedEvent] = useState(null);

  const timeframes = [
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' }
  ];

  const getEventIcon = (type) => {
    const iconMap = {
      'appointment': 'Calendar',
      'check-in': 'UserCheck',
      'consultation': 'Stethoscope',
      'lab-test': 'TestTube',
      'prescription': 'Pill',
      'follow-up': 'RotateCcw',
      'emergency': 'AlertTriangle'
    };
    return iconMap?.[type] || 'Circle';
  };

  const getEventColor = (type, status) => {
    if (status === 'completed') return 'text-success bg-success/10';
    if (status === 'in-progress') return 'text-primary bg-primary/10';
    if (status === 'upcoming') return 'text-warning bg-warning/10';
    if (status === 'cancelled') return 'text-error bg-error/10';
    
    const colorMap = {
      'appointment': 'text-primary bg-primary/10',
      'emergency': 'text-error bg-error/10',
      'lab-test': 'text-accent bg-accent/10'
    };
    return colorMap?.[type] || 'text-text-secondary bg-muted';
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  const isToday = (timestamp) => {
    const today = new Date();
    const date = new Date(timestamp);
    return today?.toDateString() === date?.toDateString();
  };

  const getFilteredEvents = () => {
    const now = new Date();
    const allEvents = [...appointmentHistory, ...futureAppointments]?.sort(
      (a, b) => new Date(a.timestamp) - new Date(b.timestamp)
    );

    switch (selectedTimeframe) {
      case 'today':
        return allEvents?.filter(event => isToday(event?.timestamp));
      case 'week':
        const weekStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        const weekEnd = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
        return allEvents?.filter(event => {
          const eventDate = new Date(event.timestamp);
          return eventDate >= weekStart && eventDate <= weekEnd;
        });
      case 'month':
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        return allEvents?.filter(event => {
          const eventDate = new Date(event.timestamp);
          return eventDate >= monthStart && eventDate <= monthEnd;
        });
      default:
        return allEvents;
    }
  };

  const filteredEvents = getFilteredEvents();

  return (
    <div className="bg-surface rounded-2xl p-6 medical-shadow border border-border">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">Appointment Timeline</h3>
        <div className="flex bg-muted rounded-lg p-1">
          {timeframes?.map((timeframe) => (
            <button
              key={timeframe?.value}
              onClick={() => setSelectedTimeframe(timeframe?.value)}
              className={`px-3 py-1 rounded-md text-sm font-medium medical-transition ${
                selectedTimeframe === timeframe?.value
                  ? 'bg-surface text-text-primary medical-shadow'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {timeframe?.label}
            </button>
          ))}
        </div>
      </div>
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-border"></div>

        <div className="space-y-4">
          {filteredEvents?.length > 0 ? (
            filteredEvents?.map((event, index) => {
              const isExpanded = expandedEvent === event?.id;
              const eventTime = new Date(event.timestamp);
              const isCurrentEvent = event?.status === 'in-progress';
              const isPastEvent = eventTime < new Date() && event?.status === 'completed';
              
              return (
                <div key={event?.id} className="relative flex items-start space-x-4">
                  {/* Timeline Dot */}
                  <div className={`relative z-10 flex items-center justify-center w-12 h-12 rounded-full border-2 ${
                    isCurrentEvent 
                      ? 'border-primary bg-primary text-white animate-pulse-gentle' 
                      : isPastEvent
                      ? 'border-success bg-success text-white' :'border-border bg-surface'
                  }`}>
                    <Icon 
                      name={getEventIcon(event?.type)} 
                      size={20} 
                      className={isCurrentEvent || isPastEvent ? 'text-white' : 'text-text-secondary'} 
                    />
                  </div>
                  {/* Event Content */}
                  <div className="flex-1 min-w-0">
                    <button
                      onClick={() => setExpandedEvent(isExpanded ? null : event?.id)}
                      className="w-full text-left bg-muted/50 hover:bg-muted medical-transition rounded-lg p-4"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="font-semibold text-text-primary truncate">
                              {event?.title}
                            </h4>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getEventColor(event?.type, event?.status)}`}>
                              {event?.status}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-text-secondary">
                            <span>{formatTime(event?.timestamp)}</span>
                            {!isToday(event?.timestamp) && (
                              <span>{formatDate(event?.timestamp)}</span>
                            )}
                            <span>{event?.doctor}</span>
                            <span>{event?.department}</span>
                          </div>
                        </div>
                        <Icon 
                          name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
                          size={16} 
                          className="text-text-secondary" 
                        />
                      </div>
                    </button>

                    {/* Expanded Details */}
                    {isExpanded && (
                      <div className="mt-3 p-4 bg-surface rounded-lg border border-border animate-slide-in">
                        <div className="space-y-3">
                          <div>
                            <h5 className="font-medium text-text-primary mb-1">Description</h5>
                            <p className="text-sm text-text-secondary">{event?.description}</p>
                          </div>
                          
                          {event?.notes && (
                            <div>
                              <h5 className="font-medium text-text-primary mb-1">Notes</h5>
                              <p className="text-sm text-text-secondary">{event?.notes}</p>
                            </div>
                          )}

                          {event?.duration && (
                            <div className="flex items-center space-x-4 text-sm">
                              <div className="flex items-center space-x-1">
                                <Icon name="Clock" size={14} className="text-text-secondary" />
                                <span className="text-text-secondary">Duration: {event?.duration} min</span>
                              </div>
                              {event?.room && (
                                <div className="flex items-center space-x-1">
                                  <Icon name="MapPin" size={14} className="text-text-secondary" />
                                  <span className="text-text-secondary">Room: {event?.room}</span>
                                </div>
                              )}
                            </div>
                          )}

                          {event?.status === 'upcoming' && (
                            <div className="flex space-x-2 pt-2">
                              <button className="px-3 py-1 bg-primary text-white rounded text-sm hover:bg-primary/90 medical-transition">
                                Modify
                              </button>
                              <button className="px-3 py-1 bg-error text-white rounded text-sm hover:bg-error/90 medical-transition">
                                Cancel
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-8">
              <Icon name="Calendar" size={48} className="mx-auto text-text-secondary mb-4" />
              <h4 className="font-semibold text-text-primary mb-2">No appointments found</h4>
              <p className="text-text-secondary">No appointments scheduled for the selected timeframe.</p>
            </div>
          )}
        </div>
      </div>
      {/* Timeline Summary */}
      {filteredEvents?.length > 0 && (
        <div className="mt-6 pt-6 border-t border-border">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-muted/50 rounded-lg p-3">
              <div className="text-lg font-bold text-success">
                {filteredEvents?.filter(e => e?.status === 'completed')?.length}
              </div>
              <div className="text-xs text-text-secondary">Completed</div>
            </div>
            <div className="bg-muted/50 rounded-lg p-3">
              <div className="text-lg font-bold text-primary">
                {filteredEvents?.filter(e => e?.status === 'in-progress')?.length}
              </div>
              <div className="text-xs text-text-secondary">In Progress</div>
            </div>
            <div className="bg-muted/50 rounded-lg p-3">
              <div className="text-lg font-bold text-warning">
                {filteredEvents?.filter(e => e?.status === 'upcoming')?.length}
              </div>
              <div className="text-xs text-text-secondary">Upcoming</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentTimeline;