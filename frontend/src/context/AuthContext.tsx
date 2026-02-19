import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Family, AuthResponse } from '../types';
import { authService } from '../services';

interface AuthContextType {
  family: Family | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    family_name: string;
    email: string;
    password: string;
    members: number;
  }) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [family, setFamily] = useState<Family | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    // Load from localStorage on mount
    const storedToken = localStorage.getItem('token');
    const storedFamily = localStorage.getItem('family');

    if (storedToken && storedFamily) {
      setToken(storedToken);
      setFamily(JSON.parse(storedFamily));
    }
  }, []);

  const login = async (email: string, password: string) => {
    const response: AuthResponse = await authService.login(email, password);
    setToken(response.token);
    setFamily(response.family);
    localStorage.setItem('token', response.token);
    localStorage.setItem('family', JSON.stringify(response.family));
  };

  const register = async (data: {
    family_name: string;
    email: string;
    password: string;
    members: number;
  }) => {
    const response: AuthResponse = await authService.register(data);
    setToken(response.token);
    setFamily(response.family);
    localStorage.setItem('token', response.token);
    localStorage.setItem('family', JSON.stringify(response.family));
  };

  const logout = () => {
    authService.logout();
    setToken(null);
    setFamily(null);
  };

  return (
    <AuthContext.Provider
      value={{
        family,
        token,
        login,
        register,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
