// src/hooks/useAuth.ts
import { useMutation } from '@tanstack/react-query';
import { mockAuthApi, LoginRequest, TwoFactorRequest } from '../services/authApi';

export const useLogin = () => {
  return useMutation({
    mutationFn: (data: LoginRequest) => mockAuthApi.login(data),
    onError: (error) => {
      console.error('Login error:', error);
    }
  });
};

export const useVerify2FA = () => {
  return useMutation({
    mutationFn: (data: TwoFactorRequest) => mockAuthApi.verify2FA(data),
    onError: (error) => {
      console.error('2FA verification error:', error);
    }
  });
};
