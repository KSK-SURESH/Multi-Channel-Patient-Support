import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { authService } from '../services/authService';

export const AuthContext = createContext();

const initialState = {
  isAuthenticated: false,
  isPhoneVerified: false,
  isLoading: false,
  user: null,
  phoneNumber: '',
  sessionId: '',
  error: null,
  otpAttempts: 0,
  isLocked: false,
  lockoutEndTime: null,
  currentStep: 'phone_verification' // phone_verification, otp_verification, authenticated
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload, error: null };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    
    case 'PHONE_VERIFICATION_SUCCESS':
      return {
        ...state,
        isPhoneVerified: true,
        phoneNumber: action.payload.phoneNumber,
        sessionId: action.payload.sessionId,
        currentStep: 'otp_verification',
        isLoading: false,
        error: null
      };
    
    case 'OTP_VERIFICATION_SUCCESS':
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload.user,
        currentStep: 'authenticated',
        otpAttempts: 0,
        isLocked: false,
        lockoutEndTime: null,
        isLoading: false,
        error: null
      };
    
    case 'INCREMENT_OTP_ATTEMPTS':
      const newAttempts = state.otpAttempts + 1;
      const shouldLock = newAttempts >= 3;
      return {
        ...state,
        otpAttempts: newAttempts,
        isLocked: shouldLock,
        lockoutEndTime: shouldLock ? new Date(Date.now() + 10 * 60 * 1000) : null,
        error: shouldLock ? 'Too many failed attempts. Please try again in 10 minutes.' : action.payload
      };
    
    case 'CLEAR_LOCKOUT':
      return {
        ...state,
        isLocked: false,
        otpAttempts: 0,
        lockoutEndTime: null,
        error: null
      };
    
    case 'LOGOUT':
      return {
        ...initialState
      };
    
    case 'SET_LANGUAGE':
      return {
        ...state,
        user: {
          ...state.user,
          preferredLanguage: action.payload
        }
      };
    
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Check for lockout expiration
  useEffect(() => {
    if (state.isLocked && state.lockoutEndTime) {
      const timeUntilUnlock = state.lockoutEndTime.getTime() - Date.now();
      
      if (timeUntilUnlock <= 0) {
        dispatch({ type: 'CLEAR_LOCKOUT' });
      } else {
        const timer = setTimeout(() => {
          dispatch({ type: 'CLEAR_LOCKOUT' });
        }, timeUntilUnlock);
        
        return () => clearTimeout(timer);
      }
    }
  }, [state.isLocked, state.lockoutEndTime]);

  const verifyPhone = async (phoneNumber) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await authService.verifyPhone(phoneNumber);
      dispatch({
        type: 'PHONE_VERIFICATION_SUCCESS',
        payload: {
          phoneNumber,
          sessionId: response.data.sessionId
        }
      });
      return response.data;
    } catch (error) {
      dispatch({
        type: 'SET_ERROR',
        payload: error.response?.data?.message || 'Phone verification failed'
      });
      throw error;
    }
  };

  const verifyOTP = async (otp) => {
    if (state.isLocked) {
      dispatch({
        type: 'SET_ERROR',
        payload: 'Account is locked. Please try again later.'
      });
      return;
    }

    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await authService.verifyOTP(state.sessionId, otp);
      dispatch({
        type: 'OTP_VERIFICATION_SUCCESS',
        payload: {
          user: response.data.patient
        }
      });
      return response.data;
    } catch (error) {
      dispatch({
        type: 'INCREMENT_OTP_ATTEMPTS',
        payload: error.response?.data?.message || 'Invalid OTP'
      });
      throw error;
    }
  };

  const resendOTP = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await authService.resendOTP(state.sessionId);
      dispatch({ type: 'SET_LOADING', payload: false });
      return response.data;
    } catch (error) {
      dispatch({
        type: 'SET_ERROR',
        payload: error.response?.data?.message || 'Failed to resend OTP'
      });
      throw error;
    }
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const setLanguage = (language) => {
    dispatch({ type: 'SET_LANGUAGE', payload: language });
  };

  const value = {
    ...state,
    verifyPhone,
    verifyOTP,
    resendOTP,
    logout,
    clearError,
    setLanguage
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
