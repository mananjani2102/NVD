/**
 * @module hooks/useAuth
 * @description Custom authentication hook. Checks login state from Redux store and handles automatic redirects for protected routes.
 */
import { useDispatch, useSelector } from 'react-redux';
import {
  loginUser,
  registerUser,
  getProfile,
  logout,
  clearAuthError,
  selectUser,
  selectToken,
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthError,
} from '../redux/slices/authSlice.js';

// Check auth state and redirect unauthenticated users to login
const useAuth = () => {
  const dispatch = useDispatch();

  const user = useSelector(selectUser);
  const token = useSelector(selectToken);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isLoading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);

  const login = (email, password) => dispatch(loginUser({ email, password }));
  const register = (name, email, password) => dispatch(registerUser({ name, email, password }));
  const loadProfile = () => dispatch(getProfile());
  const logoutUser = () => dispatch(logout());
  const clearError = () => dispatch(clearAuthError());

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    loadProfile,
    logout: logoutUser,
    clearError,
  };
};

export default useAuth;
