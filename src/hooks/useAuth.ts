import { useState, useEffect } from 'react';
import { SCHEDULE_PASSWORD } from '@/types/schedule';

const AUTH_KEY = 'bca_sec3_auth';

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isViewOnly, setIsViewOnly] = useState(false);

  useEffect(() => {
    // Check if authenticated from localStorage
    const authState = localStorage.getItem(AUTH_KEY);
    if (authState === 'true') {
      setIsAuthenticated(true);
    }

    // Check if view-only mode from URL
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('view')) {
      setIsViewOnly(true);
    }
  }, []);

  const authenticate = (password: string): boolean => {
    if (password === SCHEDULE_PASSWORD) {
      setIsAuthenticated(true);
      localStorage.setItem(AUTH_KEY, 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem(AUTH_KEY);
  };

  const getViewOnlyLink = (): string => {
    return `${window.location.origin}${window.location.pathname}?view=true`;
  };

  return {
    isAuthenticated,
    isViewOnly,
    authenticate,
    logout,
    getViewOnlyLink
  };
};