import React from 'react';
import Icon from '../../../components/AppIcon';

const BookingProgressIndicator = ({ currentStep, totalSteps, steps }) => {
  return (
    <div className="w-full bg-surface border-b border-border p-4 sticky top-0 z-40">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold text-text-primary">Book Appointment</h2>
          <span className="text-sm text-text-secondary">
            Step {currentStep} of {totalSteps}
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          {steps?.map((step, index) => (
            <React.Fragment key={step?.id}>
              <div className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 medical-transition ${
                  index + 1 < currentStep 
                    ? 'bg-success border-success text-white' 
                    : index + 1 === currentStep
                    ? 'bg-primary border-primary text-white' :'bg-muted border-border text-text-secondary'
                }`}>
                  {index + 1 < currentStep ? (
                    <Icon name="Check" size={16} />
                  ) : (
                    <span className="text-sm font-medium">{index + 1}</span>
                  )}
                </div>
                <div className="ml-2 hidden sm:block">
                  <p className={`text-sm font-medium ${
                    index + 1 <= currentStep ? 'text-text-primary' : 'text-text-secondary'
                  }`}>
                    {step?.title}
                  </p>
                </div>
              </div>
              {index < steps?.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 ${
                  index + 1 < currentStep ? 'bg-success' : 'bg-border'
                }`}></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookingProgressIndicator;