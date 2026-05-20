/**
 * @module hooks/useKeyboardShortcuts
 * @description Keyboard shortcuts hook for power-user navigation. Registers global keydown listeners for search, navigation, and UI toggles.
 */
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export const useKeyboardShortcuts = ({ onOpenShortcuts, onCloseModal }) => {
  const navigate = useNavigate();
  const sequenceTimeoutRef = useRef(null);
  const keysPressedRef = useRef([]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      
      const targetTag = e.target.tagName.toLowerCase();
      const isInput = targetTag === 'input' || targetTag === 'textarea' || targetTag === 'select';

      
      
      
      if (e.key === 'Escape') {
        if (onCloseModal) onCloseModal();
        return;
      }

      
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('global-search');
        if (searchInput) {
          searchInput.focus();
        }
        return;
      }

      if (isInput) return;

      
      if (e.key === '?') {
        e.preventDefault();
        if (onOpenShortcuts) onOpenShortcuts();
        return;
      }

      
      const key = e.key.toLowerCase();
      
      
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      keysPressedRef.current.push(key);

      if (sequenceTimeoutRef.current) {
        clearTimeout(sequenceTimeoutRef.current);
      }

      
      if (keysPressedRef.current.length >= 2) {
        const seq = keysPressedRef.current.slice(-2).join('');
        let matched = true;

        if (seq === 'gd') navigate('/dashboard');
        else if (seq === 'gv') navigate('/vulnerabilities');
        else if (seq === 'gs') navigate('/search');
        else if (seq === 'gc') navigate('/cvss-calculator');
        else matched = false;

        if (matched) {
          keysPressedRef.current = [];
          return;
        }
      }

      
      sequenceTimeoutRef.current = setTimeout(() => {
        keysPressedRef.current = [];
      }, 1000);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (sequenceTimeoutRef.current) {
        clearTimeout(sequenceTimeoutRef.current);
      }
    };
  }, [navigate, onOpenShortcuts, onCloseModal]);
};
