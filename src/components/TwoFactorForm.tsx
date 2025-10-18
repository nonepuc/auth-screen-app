// src/components/TwoFactorForm.tsx
import React, { useState, useRef, useEffect } from 'react';
import { useVerify2FA } from '../hooks/useAuth';
import './AuthForm.css';

interface TwoFactorFormProps {
  sessionToken: string;
  onVerificationSuccess: (accessToken: string) => void;
  onBack: () => void;
}

export const TwoFactorForm: React.FC<TwoFactorFormProps> = ({ 
  sessionToken, 
  onVerificationSuccess,
  onBack 
}) => {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [timeExpired, setTimeExpired] = useState(false);
  const [timer, setTimer] = useState(30);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const verify2FAMutation = useVerify2FA();

  // Таймер для истечения кода
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setTimeExpired(true);
    }
  }, [timer]);

  const handleInputChange = (index: number, value: string) => {
    if (value.length > 1) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Автоматический переход к следующему полю
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Автоматическая отправка при заполнении всех полей
    if (newCode.every(digit => digit !== '') && !timeExpired) {
      handleVerification(newCode.join(''));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerification = async (verificationCode: string) => {
    try {
      const result = await verify2FAMutation.mutateAsync({
        sessionToken,
        code: verificationCode
      });
      
      if (result.success && result.accessToken) {
        onVerificationSuccess(result.accessToken);
      }
    } catch (error) {
      // Ошибка обрабатывается в хуке
      setCode(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }
  };

  const handleGetNewCode = () => {
    setTimeExpired(false);
    setTimer(30);
    setCode(['', '', '', '', '', '']);
    verify2FAMutation.reset();
    inputRefs.current[0]?.focus();
  };

  const isInvalid = verify2FAMutation.error?.message === 'Invalid code';

  return (
    <div className="auth-container">
      <div className="auth-card">
        <button className="back-button" onClick={onBack}>
          ←
        </button>
        
        <div className="company-logo">
          <div className="logo-icon"></div>
          <span>Company</span>
        </div>
        
        <h1 className="auth-title">Two-Factor Authentication</h1>
        <p className="auth-subtitle">
          Enter the 6-digit code from the Google Authenticator app
        </p>
        
        <div className="code-inputs">
          {code.map((digit, index) => (
            <input
              key={index}
              ref={el => inputRefs.current[index] = el}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={1}
              value={digit}
              onChange={(e) => handleInputChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className={`code-input ${isInvalid ? 'error' : ''}`}
              disabled={verify2FAMutation.isPending || timeExpired}
            />
          ))}
        </div>

        {isInvalid && (
          <div className="error-message">Invalid code</div>
        )}

        {verify2FAMutation.error && verify2FAMutation.error.message !== 'Invalid code' && (
          <div className="error-message">
            {verify2FAMutation.error.message}
          </div>
        )}

        {!timeExpired && !isInvalid && (
          <div className="timer">
            Code expires in {timer}s
          </div>
        )}

        {timeExpired ? (
          <button 
            className="auth-button"
            onClick={handleGetNewCode}
          >
            Get new
          </button>
        ) : (
          <button 
            className="auth-button"
            disabled={!code.every(digit => digit !== '') || verify2FAMutation.isPending}
            onClick={() => handleVerification(code.join(''))}
          >
            {verify2FAMutation.isPending ? 'Verifying...' : 'Continue'}
          </button>
        )}
      </div>
    </div>
  );
};
