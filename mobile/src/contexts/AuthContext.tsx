import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Patient, AuthResponse } from '../types/user.types';

interface AuthContextData {
  user: Patient | null;
  token: string | null;
  loading: boolean;
  login: (patientId: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextContextData>({} as AuthContextData);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<Patient | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStoredAuth();
  }, []);

  const loadStoredAuth = async () => {
    try {
      const storedToken = await AsyncStorage.getItem('@va_gourmet_token');
      const storedUser = await AsyncStorage.getItem('@va_gourmet_user');

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Error loading stored auth:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (patientId: string, password: string) => {
    // TODO: Replace with actual API call
    // const response = await api.post('/auth/login', { patientId, password });

    // Mock login for now
    const mockResponse: AuthResponse = {
      access_token: 'mock_token_' + Date.now(),
      user: {
        id: 1,
        patientId,
        email: 'demo@vagourmet.com',
        firstName: 'John',
        lastName: 'Doe',
        roomNumber: '123A',
        maxCarbsPerMeal: 6,
        dietaryRestrictions: [],
      },
    };

    setToken(mockResponse.access_token);
    setUser(mockResponse.user);

    await AsyncStorage.setItem('@va_gourmet_token', mockResponse.access_token);
    await AsyncStorage.setItem('@va_gourmet_user', JSON.stringify(mockResponse.user));
  };

  const logout = async () => {
    setToken(null);
    setUser(null);

    await AsyncStorage.removeItem('@va_gourmet_token');
    await AsyncStorage.removeItem('@va_gourmet_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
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
