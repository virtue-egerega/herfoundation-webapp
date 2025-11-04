import { LoginRequest, LoginResponse, RegisterAdminRequest, RegisterResponse } from '@/lib/types';
import { API_BASE_URL, CREATE_ADMIN, LOGIN } from './routes';


export const login = async (data: LoginRequest): Promise<LoginResponse> => {
  const response = await fetch(`${API_BASE_URL}${LOGIN}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Login failed');
  }

  return response.json();
};

export const registerAdmin = async (data: RegisterAdminRequest): Promise<RegisterResponse> => {
  const response = await fetch(`${API_BASE_URL}${CREATE_ADMIN}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Registration failed');
  }

  return response.json();
};