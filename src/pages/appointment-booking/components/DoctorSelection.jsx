import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const DoctorSelection = ({ selectedDepartment, selectedDoctor, onDoctorSelect, onNext, onBack }) => {
  const doctors = [
    {
      id: 'dr-smith',
      name: 'Dr. Sarah Smith',
      specialization: 'Senior Cardiologist',
      experience: '15 years',
      rating: 4.8,
      reviews: 324,
      photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
      nextAvailable: '2:30 PM Today',
      consultationFee: 150,
      isRecommended: true,
      recommendationReason: 'Best match for your condition',
      languages: ['English', 'Spanish'],
      qualifications: ['MD', 'FACC'],
      waitTime: '45 min'
    },
    {
      id: 'dr-johnson',
      name: 'Dr. Michael Johnson',
      specialization: 'Interventional Cardiologist',
      experience: '12 years',
      rating: 4.6,
      reviews: 256,
      photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face',
      nextAvailable: '4:00 PM Today',
      consultationFee: 180,
      isRecommended: false,
      languages: ['English'],
      qualifications: ['MD', 'FSCAI'],
      waitTime: '30 min'
    },
    {
      id: 'dr-williams',
      name: 'Dr. Emily Williams',
      specialization: 'Pediatric Cardiologist',
      experience: '10 years',
      rating: 4.9,
      reviews: 189,
      photo: 'https://images.unsplash.com/photo-1594824475317-8b6b7e3b0c6e?w=150&h=150&fit=crop&crop=face',
      nextAvailable: '10:00 AM Tomorrow',
      consultationFee: 160,
      isRecommended: true,
      recommendationReason: 'Shortest wait time',
      languages: ['English', 'French'],
      qualifications: ['MD', 'FAAP'],
      waitTime: '20 min'
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Icon
        key={i}
        name="Star"
        size={14}
        className={i < Math.floor(rating) ? 'text-warning fill-current' : 'text-border'}
      />
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">
            Select Doctor
          </h3>
          <p className="text-text-secondary">
            {selectedDepartment?.name} - AI recommended doctors
          </p>
        </div>
        <Button variant="ghost" onClick={onBack} iconName="ArrowLeft" iconPosition="left">
          Back
        </Button>
      </div>
      <div className="space-y-4">
        {doctors?.map((doctor) => (
          <div
            key={doctor?.id}
            className={`p-4 rounded-lg border-2 medical-transition cursor-pointer relative ${
              selectedDoctor?.id === doctor?.id
                ? 'border-primary bg-primary/10' :'border-border hover:border-primary/50 hover:bg-muted'
            }`}
            onClick={() => onDoctorSelect(doctor)}
          >
            {doctor?.isRecommended && (
              <div className="absolute top-3 right-3">
                <div className="bg-success text-white px-2 py-1 rounded-full flex items-center space-x-1">
                  <Icon name="Sparkles" size={12} />
                  <span className="text-xs font-medium">Recommended</span>
                </div>
              </div>
            )}

            <div className="flex items-start space-x-4">
              <div className="relative">
                <Image
                  src={doctor?.photo}
                  alt={doctor?.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success rounded-full border-2 border-surface flex items-center justify-center">
                  <Icon name="Check" size={10} color="white" />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-text-primary">
                      {doctor?.name}
                    </h4>
                    <p className="text-sm text-text-secondary">
                      {doctor?.specialization}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-text-primary">
                      ${doctor?.consultationFee}
                    </p>
                    <p className="text-xs text-text-secondary">
                      Consultation
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-3">
                  <div className="flex items-center space-x-1">
                    {renderStars(doctor?.rating)}
                    <span className="text-sm font-medium text-text-primary ml-1">
                      {doctor?.rating}
                    </span>
                    <span className="text-sm text-text-secondary">
                      ({doctor?.reviews})
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Clock" size={14} className="text-text-secondary" />
                    <span className="text-sm text-text-secondary">
                      {doctor?.experience}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <Icon name="Calendar" size={14} className="text-primary" />
                    <span className="text-text-primary font-medium">
                      {doctor?.nextAvailable}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Clock" size={14} className="text-warning" />
                    <span className="text-text-secondary">
                      Wait: {doctor?.waitTime}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Languages" size={14} className="text-text-secondary" />
                    <span className="text-text-secondary">
                      {doctor?.languages?.join(', ')}
                    </span>
                  </div>
                </div>

                {doctor?.isRecommended && (
                  <div className="mt-3 p-2 bg-success/10 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Icon name="Lightbulb" size={14} className="text-success" />
                      <span className="text-sm text-success font-medium">
                        AI Recommendation: {doctor?.recommendationReason}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {selectedDoctor?.id === doctor?.id && (
              <div className="absolute top-3 left-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="Check" size={14} color="white" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {selectedDoctor && (
        <div className="flex justify-between pt-4 border-t border-border">
          <Button variant="outline" onClick={onBack} iconName="ArrowLeft" iconPosition="left">
            Back to Departments
          </Button>
          <Button onClick={onNext} iconName="ArrowRight" iconPosition="right">
            Select Time Slot
          </Button>
        </div>
      )}
    </div>
  );
};

export default DoctorSelection;