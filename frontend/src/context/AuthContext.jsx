import { createContext, useState, useEffect, useContext } from 'react';
import { jwtDecode } from 'jwt-decode';
import apiClient from '../services/api.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  // This effect runs ONLY ONCE when the app first loads to check for an existing token.
  useEffect(() => {
    const token = localStorage.getItem('sabs_token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.exp * 1000 < Date.now()) {
          // Token is expired, remove it.
          localStorage.removeItem('sabs_token');
        } else {
          // Token is valid, set the user and API headers.
          setUser({ email: decoded.sub, fullName: decoded.fullName, role: decoded.role });
          apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }
      } catch (error) {
        console.error("Invalid token on initial load:", error);
        localStorage.removeItem('sabs_token');
      }
    }
    // We are done with the initial check, so we can stop loading.
    setIsAuthLoading(false);
  }, []); // The empty array [] ensures this runs only once on mount.

  const login = (token) => {
    localStorage.setItem('sabs_token', token);
    const decoded = jwtDecode(token);
    // We set the user and API headers IMMEDIATELY on login.
    setUser({ email: decoded.sub, fullName: decoded.fullName, role: decoded.role });
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  };

  const logout = () => {
    localStorage.removeItem('sabs_token');
    setUser(null);
    delete apiClient.defaults.headers.common['Authorization'];
  };

  const value = { user, login, logout, isAuthLoading };

  // This is a key part of the fix: We don't render the rest of the app
  // until the initial authentication check is complete.
  return (
    <AuthContext.Provider value={value}>
      {!isAuthLoading && children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

