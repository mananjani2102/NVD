/**
 * @module utils/constants
 * @description Application constants including severity color maps, pagination defaults, chart configuration presets, and CVSS metric definitions.
 */

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'


export const SEVERITY_LEVELS = {
  CRITICAL: 'CRITICAL',
  HIGH: 'HIGH',
  MEDIUM: 'MEDIUM',
  LOW: 'LOW',
  NONE: 'NONE',
}


export const SEVERITY_COLORS = {
  CRITICAL: '#ef4444',
  HIGH: '#f97316',
  MEDIUM: '#f59e0b',
  LOW: '#10B981',
  NONE: '#6b7280',
}


export const CHART_COLORS = ['#10B981', '#34D399', '#F59E0B', '#F97316', '#EF4444']


export const DEFAULT_PAGE_SIZE = 20
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100]


export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
}


export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  VULNERABILITIES: '/vulnerabilities',
  VULNERABILITY_DETAIL: '/vulnerabilities/:id',
  PROFILE: '/profile',
  ADMIN_DASHBOARD: '/admin',
  ADMIN_VULNERABILITIES: '/admin/vulnerabilities',
  ADMIN_USERS: '/admin/users',
}
