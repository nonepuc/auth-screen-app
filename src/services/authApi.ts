// src/services/authApi.ts
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  requires2FA: boolean;
  sessionToken?: string;
  message?: string;
}

export interface TwoFactorRequest {
  sessionToken: string;
  code: string;
}

export interface TwoFactorResponse {
  success: boolean;
  accessToken?: string;
  message?: string;
}

export const mockAuthApi = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    await new Promise(resolve => setTimeout(resolve, 1500)); // Имитация задержки

    // Проверяем разные сценарии
    if (data.email === 'error@test.com') {
      throw new Error('Invalid credentials');
    }
    
    if (data.email === 'network@test.com') {
      throw new Error('Network error');
    }

    return {
      success: true,
      requires2FA: true,
      sessionToken: 'mock-session-token-123'
    };
  },

  verify2FA: async (data: TwoFactorRequest): Promise<TwoFactorResponse> => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Моки для разных кодов
    if (data.code === '111111') {
      throw new Error('Invalid code');
    }
    
    if (data.code === '222222') {
      throw new Error('Code expired');
    }
    
    if (data.code === '333333') {
      throw new Error('Network error');
    }

    if (data.code === '123456') {
      return {
        success: true,
        accessToken: 'mock-access-token-456'
      };
    }

    throw new Error('Invalid code');
  }
};
