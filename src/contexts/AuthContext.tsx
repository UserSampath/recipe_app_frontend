'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import { useRouter } from 'next/navigation';
import { jwtDecode } from 'jwt-decode';
import Apis from '@/utils/api';



interface JwtPayload {
  exp: number;
  iat: number;
  userId: string;
}

export interface User {
  email: string;
  fistName: string;
  lastName: string;

}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  token: string | null;
  login: (token: string, user: User) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      validateToken(storedToken);
    } else {
      setLoading(false); 
    }

  }, []);

  const validateToken = async (token: string) => {
    try {
      const decoded = jwtDecode<JwtPayload>(token);
      if (decoded.exp * 1000 < Date.now()) {
        logout();
        throw new Error('Token expired');
      }

      const res = await Apis.verifyUser(token);
      console.log('🚀 ~ validateToken ~ res:', res.data, token);
      setUser(res.data);
      setToken(token);
    } catch (err) {
      console.error('Token validation failed:', err);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (newToken: string, newUser: User) => {
    localStorage.setItem('token', newToken);
    await validateToken(newToken);
    console.log('user', newUser);
    
      // router.push('/home');
    
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setToken(null);
    // router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
