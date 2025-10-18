// src/components/LoginForm.tsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { useLogin } from '../hooks/useAuth';
import './AuthForm.css';

interface LoginFormData {
  email: string;
  password: string;
}

interface LoginFormProps {
  onLoginSuccess: (sessionToken: string) => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onLoginSuccess }) => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>();
  const loginMutation = useLogin();

  const onSubmit = async (data: LoginFormData) => {
    try {
      const result = await loginMutation.mutateAsync(data);
      if (result.success && result.requires2FA && result.sessionToken) {
        onLoginSuccess(result.sessionToken);
      }
    } catch (error) {
      // Ошибка обрабатывается в хуке
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="company-logo">
          <div className="logo-icon"></div>
          <span>Company</span>
        </div>
        
        <h1 className="auth-title">Sign in to your account to continue</h1>
        
        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          <div className="input-group">
            <input
              {...register('email', { 
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address'
                }
              })}
              type="email"
              placeholder="Email"
              className={`auth-input ${errors.email ? 'error' : ''}`}
              disabled={loginMutation.isPending}
            />
            {errors.email && (
              <span className="error-message">{errors.email.message}</span>
            )}
          </div>

          <div className="input-group">
            <input
              {...register('password', { 
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters'
                }
              })}
              type="password"
              placeholder="Password"
              className={`auth-input ${errors.password ? 'error' : ''}`}
              disabled={loginMutation.isPending}
            />
            {errors.password && (
              <span className="error-message">{errors.password.message}</span>
            )}
          </div>

          {loginMutation.error && (
            <div className="error-message">
              {loginMutation.error.message}
            </div>
          )}

          <button 
            type="submit" 
            className="auth-button"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending ? 'Signing in...' : 'Log in'}
          </button>
        </form>
      </div>
    </div>
  );
};
