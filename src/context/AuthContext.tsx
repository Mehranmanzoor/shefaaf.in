import React, { createContext, useState, useEffect, ReactNode } from 'react';

interface User {
  username: string | null;
  email: string | null;
  role: string | null;
}

export interface AuthContextType {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string, role: string, username: string | null, email: string | null) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  token: null,
  user: null,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  // Load auth data from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUsername = localStorage.getItem('username');
    const storedEmail = localStorage.getItem('email');
    const storedRole = localStorage.getItem('role');

    if (storedToken) {
      setToken(storedToken);
      setUser({
        username: storedUsername,
        email: storedEmail,
        role: storedRole,
      });
    }
  }, []);

  const login = (
    newToken: string,
    role: string,
    username: string | null,
    email: string | null
  ) => {
    setToken(newToken);
    setUser({ username, email, role });

    // Save to localStorage
    localStorage.setItem('token', newToken);
    if (username) localStorage.setItem('username', username);
    if (email) localStorage.setItem('email', email);
    if (role) localStorage.setItem('role', role);
  };

  const logout = () => {
    setToken(null);
    setUser(null);

    // Clear localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('email');
    localStorage.removeItem('role');
  };

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider value={{ token, user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
