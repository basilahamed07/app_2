import React, { useState } from 'react';


const AuthenticationTabs = ({ activeTab, onTabChange }) => {
  return (
    <div className="flex bg-muted rounded-lg p-1 mb-6">
      <button
        type="button"
        onClick={() => onTabChange('login')}
        className={`flex-1 py-3 px-4 rounded-md text-sm font-medium medical-transition ${
          activeTab === 'login' ?'bg-surface text-text-primary medical-shadow' :'text-text-secondary hover:text-text-primary'
        }`}
      >
        Sign In
      </button>
      <button
        type="button"
        onClick={() => onTabChange('register')}
        className={`flex-1 py-3 px-4 rounded-md text-sm font-medium medical-transition ${
          activeTab === 'register' ?'bg-surface text-text-primary medical-shadow' :'text-text-secondary hover:text-text-primary'
        }`}
      >
        Register
      </button>
    </div>
  );
};

export default AuthenticationTabs;