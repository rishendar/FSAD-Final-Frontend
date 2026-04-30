import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { authApi } from '../utils/api';

export type UserRole = 'visitor' | 'artist' | 'curator' | 'admin';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<User | null>;
  logout: () => void;
  isAuthenticated: boolean;
  token: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Simple JWT decode function
function decodeJWT(token: string): any {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch (error) {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      const decoded = decodeJWT(token);
      if (decoded) {
        setUser({
          id: decoded.sub, // email as id for now
          name: decoded.sub.split('@')[0], // simple name from email
          email: decoded.sub,
          role: decoded.role.toLowerCase(),
        });
      }
    }
  }, [token]);

  const login = async (email: string, password: string): Promise<User | null> => {
    try {
      const response = await authApi.login(email, password);
      if (response?.token) {
        localStorage.setItem('token', response.token);
        setToken(response.token);

        const userFromResponse = response.user
          ? {
              id: String(response.user.id),
              name: response.user.name,
              email: response.user.email,
              role: String(response.user.role).toLowerCase() as UserRole,
            }
          : null;

        if (userFromResponse) {
          setUser(userFromResponse);
          return userFromResponse;
        }

        const decoded = decodeJWT(response.token);
        if (decoded) {
          const decodedUser = {
            id: decoded.userId ? String(decoded.userId) : decoded.sub,
            name: decoded.sub.split('@')[0],
            email: decoded.sub,
            role: decoded.role.toLowerCase() as UserRole,
          };
          setUser(decodedUser);
          return decodedUser;
        }
      }
      throw new Error('Invalid username or password');
    } catch (error: any) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}