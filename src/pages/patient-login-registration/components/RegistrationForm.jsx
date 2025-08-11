import React from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const RegistrationForm = ({ formData, onInputChange, onSubmit, loading, errors }) => {
  const handleSubmit = (e) => {
    e?.preventDefault();
    onSubmit(e);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Full Name"
        type="text"
        name="fullName"
        value={formData?.fullName}
        onChange={onInputChange}
        error={errors?.fullName}
        placeholder="Enter your full name"
        required
      />
      <Input
        label="Phone Number"
        type="tel"
        name="phone"
        value={formData?.phone}
        onChange={onInputChange}
        error={errors?.phone}
        placeholder="Enter your phone number"
        required
      />
      <Input
        label="Email Address"
        type="email"
        name="email"
        value={formData?.email}
        onChange={onInputChange}
        error={errors?.email}
        placeholder="Enter your email address"
        required
      />
      <Input
        label="Date of Birth"
        type="date"
        name="dateOfBirth"
        value={formData?.dateOfBirth}
        onChange={onInputChange}
        error={errors?.dateOfBirth}
        required
      />
      <Input
        label="Emergency Contact"
        type="tel"
        name="emergencyContact"
        value={formData?.emergencyContact}
        onChange={onInputChange}
        error={errors?.emergencyContact}
        placeholder="Emergency contact number"
        required
      />
      <Input
        label="Insurance ID (Optional)"
        type="text"
        name="insuranceId"
        value={formData?.insuranceId}
        onChange={onInputChange}
        error={errors?.insuranceId}
        placeholder="Enter insurance ID if available"
      />
      <Input
        label="Password"
        type="password"
        name="password"
        value={formData?.password}
        onChange={onInputChange}
        error={errors?.password}
        placeholder="Create a secure password"
        required
      />
      <Input
        label="Confirm Password"
        type="password"
        name="confirmPassword"
        value={formData?.confirmPassword}
        onChange={onInputChange}
        error={errors?.confirmPassword}
        placeholder="Confirm your password"
        required
      />
      <Button
        type="submit"
        loading={loading}
        className="w-full"
        size="lg"
      >
        Create Account
      </Button>
    </form>
  );
};

export default RegistrationForm;