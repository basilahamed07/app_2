import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const LoginForm = ({ formData, onInputChange, onSubmit, loading, errors }) => {
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e?.preventDefault();
    onSubmit(e);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Email or Phone"
        type="text"
        name="emailOrPhone"
        value={formData?.emailOrPhone}
        onChange={onInputChange}
        error={errors?.emailOrPhone}
        placeholder="Enter your email or phone number"
        required
      />
      <Input
        label="Password"
        type="password"
        name="password"
        value={formData?.password}
        onChange={onInputChange}
        error={errors?.password}
        placeholder="Enter your password"
        required
      />
      <div className="flex items-center justify-between">
        <Checkbox
          label="Remember me"
          checked={rememberMe}
          onChange={(e) => setRememberMe(e?.target?.checked)}
        />
        <button
          type="button"
          className="text-sm text-primary hover:text-primary/80 medical-transition"
          onClick={() => console.log('Forgot password clicked')}
        >
          Forgot Password?
        </button>
      </div>
      <Button
        type="submit"
        loading={loading}
        className="w-full"
        size="lg"
      >
        Sign In
      </Button>
    </form>
  );
};

export default LoginForm;