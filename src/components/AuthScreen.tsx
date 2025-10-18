// src/components/AuthScreen.tsx
import React, { useState } from 'react';
import { LoginForm } from './LoginForm';
import { TwoFactorForm } from './TwoFactorForm';

type AuthStep = 'login' | '2fa' | 'success';

export const AuthScreen: React.FC = () => {
  const [step, setStep] = useState<AuthStep>('login');
  const [sessionToken, setSessionToken] = useState<string>('');

  const handleLoginSuccess = (token: string) => {
    setSessionToken(token);
    setStep('2fa');
  };

  const handleVerificationSuccess = (accessToken: string) => {
    console.log('Access token:', accessToken);
    setStep('success');
    // Здесь можно перенаправить пользователя или сохранить токен
  };

  const handleBack = () => {
    setStep('login');
    setSessionToken('');
  };

  if (step === 'success') {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h1>Welcome!</h1>
          <p>You have successfully logged in.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {step === 'login' && (
        <LoginForm onLoginSuccess={handleLoginSuccess} />
      )}
      {step === '2fa' && (
        <TwoFactorForm 
          sessionToken={sessionToken}
          onVerificationSuccess={handleVerificationSuccess}
          onBack={handleBack}
        />
      )}
    </>
  );
};
