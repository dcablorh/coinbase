import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // On mount — rehydrate session from stored access token
  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      setIsLoading(false);
      return;
    }
    api.get('/users/me')
      .then(({ data }) => setUser(data.user))
      .catch(() => localStorage.removeItem('accessToken'))
      .finally(() => setIsLoading(false));
  }, []);

  /**
   * Register a new user account.
   * Returns { userId, devOtp } on success so the caller can redirect to /verify.
   */
  const register = async (name, email, password, accountType = 'personal') => {
    const { data } = await api.post('/auth/register', { name, email, password, accountType });
    return data; // { message, userId, devOtp? }
  };

  /**
   * Verify email OTP after registration.
   */
  const verifyEmail = async (userId, otp) => {
    const { data } = await api.post('/auth/verify-email', { userId, otp });
    return data;
  };

  /**
   * Resend OTP to a pending user.
   */
  const resendOtp = async (userId) => {
    const { data } = await api.post('/auth/resend-otp', { userId });
    return data;
  };

  /**
   * Authenticate with email + password.
   * Stores the access token and sets the user in context.
   */
  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('accessToken', data.accessToken);
    setUser(data.user);
    return data.user;
  };

  /**
   * Log out — clears token locally and revokes refresh token on server.
   */
  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      localStorage.removeItem('accessToken');
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, register, verifyEmail, resendOtp, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
