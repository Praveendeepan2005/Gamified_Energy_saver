import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Family, AuthResponse } from '../types';
import { authService } from '../services';

interface AuthContextType {
  family: Family | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    family_name: string;
    email: string;
    password: string;
    members: number;
    agreedToTerms: boolean;
  }) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [family, setFamily] = useState<Family | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load from localStorage on mount — set isLoading to false when done
    const storedToken = localStorage.getItem('token');
    const storedFamily = localStorage.getItem('family');

    if (storedToken && storedFamily) {
      setToken(storedToken);
      setFamily(JSON.parse(storedFamily));
    }

    setIsLoading(false);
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
    agreedToTerms: boolean;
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
        isLoading,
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
