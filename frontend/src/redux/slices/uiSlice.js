/**
 * @module slices/ui
 * @description UI state management slice. Tracks sidebar collapsed state, mobile menu visibility, active modals, and notification queue.
 */
import { createSlice } from '@reduxjs/toolkit';


const persistedTheme = localStorage.getItem('nvd_theme');
const initialDarkMode = persistedTheme ? persistedTheme === 'dark' : true;


if (initialDarkMode) {
  document.documentElement.classList.add('dark');
} else {
  document.documentElement.classList.remove('dark');
}



const initialState = {
  isDarkMode: initialDarkMode,
  isSidebarOpen: true,
  notification: null, 
};

// UI state slice — manages sidebar, modals, and notification queue
const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleDarkMode(state) {
      state.isDarkMode = !state.isDarkMode;

      
      if (state.isDarkMode) {
        localStorage.setItem('nvd_theme', 'dark');
        document.documentElement.classList.add('dark');
      } else {
        localStorage.setItem('nvd_theme', 'light');
        document.documentElement.classList.remove('dark');
      }
    },
    toggleSidebar(state) {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
    setSidebarOpen(state, action) {
      state.isSidebarOpen = action.payload;
    },
    showNotification(state, action) {
      state.notification = action.payload; 
    },
    clearNotification(state) {
      state.notification = null;
    },
  },
});


export const {
  toggleDarkMode,
  toggleSidebar,
  setSidebarOpen,
  showNotification,
  clearNotification,
} = uiSlice.actions;


export const selectIsDarkMode = (state) => state.ui.isDarkMode;
export const selectIsSidebarOpen = (state) => state.ui.isSidebarOpen;
export const selectNotification = (state) => state.ui.notification;

export default uiSlice.reducer;
