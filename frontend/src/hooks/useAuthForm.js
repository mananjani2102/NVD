import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../redux/store.js';
import { clearAuthError } from '../redux/slices/authSlice.js';

export const useAuthForm = (error, isLoginPage = false) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const formRef = useRef(null);
  const [isExiting, setIsExiting] = useState(false);

  // Shake on error and auto-focus email
  useEffect(() => {
    if (error && formRef.current) {
      formRef.current.style.animation = 'none';
      void formRef.current.offsetWidth; // trigger reflow
      formRef.current.style.animation = 'auth-shake 400ms ease';
      
      setTimeout(() => {
        const emailInput = document.getElementById(isLoginPage ? 'login-email' : 'reg-email');
        if (emailInput) emailInput.focus();
      }, 400);
    }
  }, [error, isLoginPage]);

  // Handle route transition manually
  const handleNavigate = useCallback((path) => (e) => {
    e.preventDefault();
    dispatch(clearAuthError());
    setIsExiting(true);
    setTimeout(() => {
      navigate(path);
    }, 150);
  }, [navigate, dispatch]);

  const anim = useCallback((delay) => ({
    animation: 'fadeSlideUp 360ms cubic-bezier(0.16,1,0.3,1) both',
    animationDelay: `${delay}ms`,
  }), []);

  const closeError = useCallback(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  // Choreography sequence (40, 70, 95, 115)
  // Submit and footer are delayed an additional 150ms after the last field
  const getDelay = useCallback((index, isSubmit = false, totalFields = 2) => {
    const sequence = [40, 70, 95, 115];
    if (isSubmit) {
      const lastFieldDelay = sequence[totalFields - 1] || 115;
      return lastFieldDelay + 150;
    }
    return sequence[index] || 0;
  }, []);

  return {
    formRef,
    isExiting,
    handleNavigate,
    anim,
    getDelay,
    closeError,
  };
};
\n\n// TODO: Implement core logic for useAuthForm.js\n
