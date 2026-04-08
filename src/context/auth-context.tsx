import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type PropsWithChildren,
} from 'react';
import { authApi, type AuthUser, type LoginPayload, type RegisterPayload } from '../services/api/auth';
import { http } from '../services/http';

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (data: LoginPayload) => Promise<void>;
  register: (data: RegisterPayload) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const TOKEN_KEY = 'barber-bot-token';

function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
  http.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
  delete http.defaults.headers.common['Authorization'];
}

function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getStoredToken();
    if (token) {
      http.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      authApi
        .getProfile()
        .then(setUser)
        .catch(() => clearToken())
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (data: LoginPayload) => {
    const response = await authApi.login(data);
    setToken(response.access_token);
    setUser(response.user);
  }, []);

  const register = useCallback(async (data: RegisterPayload) => {
    const response = await authApi.register(data);
    setToken(response.access_token);
    setUser(response.user);
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
