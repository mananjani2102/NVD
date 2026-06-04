/**
 * @module redux/store
 * @description Redux store configuration with combined reducers for auth, vulnerabilities, statistics, and UI state. Exports typed hooks for dispatch and selector access.
 */
import { // Redux store with automatic DevTools integration in development mode
configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import authReducer from './slices/authSlice.js';
import vulnerabilityReducer from './slices/vulnerabilitySlice.js';
import statsReducer from './slices/statsSlice.js';
import uiReducer from './slices/uiSlice.js';

export // Configure Redux store with auth, vulnerability, stats, and UI reducers
const store = configureStore({
  reducer: {
    auth: authReducer,
    vulnerability: vulnerabilityReducer,
    stats: statsReducer,
    ui: uiReducer,
  },
});


export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;

export default store;
