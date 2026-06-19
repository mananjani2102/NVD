/**
 * @module hooks/useTheme
 * @description Theme management hook. Handles dark/light mode toggling with localStorage persistence and system preference detection.
 */
import { useDispatch, useSelector } from 'react-redux';
import {
  toggleDarkMode,
  selectIsDarkMode,
} from '../redux/slices/uiSlice.js';

// Detect system color scheme preference and sync with localStorage
const useTheme = () => {
  const dispatch = useDispatch();
  const isDarkMode = useSelector(selectIsDarkMode);

  const toggleTheme = () => dispatch(toggleDarkMode());

  return {
    isDarkMode,
    isDark: isDarkMode,
    theme: isDarkMode ? 'dark' : 'light',
    toggleTheme,
  };
};

export default useTheme;
