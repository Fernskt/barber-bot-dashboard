import { http } from '../http';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  name?: string;
}

export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
  role: string;
}

export interface AuthResponse {
  user: AuthUser;
  access_token: string;
}

export const authApi = {
  login: (data: LoginPayload) =>
    http.post<AuthResponse>('/auth/login', data).then((r) => r.data),

  register: (data: RegisterPayload) =>
    http.post<AuthResponse>('/auth/register', data).then((r) => r.data),

  getProfile: () =>
    http.get<AuthUser>('/auth/profile').then((r) => r.data),
};
