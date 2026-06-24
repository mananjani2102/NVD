/**
 * @module services/stats
 * @description Statistics service for fetching aggregated dashboard analytics. Retrieves severity distributions, trend data, and top affected vendors.
 */
import api from './api.js';

// TODO: Add client-side caching for stats data to reduce API calls
export const getTotalVulnerabilities = async () => {
  const response = await api.get('/stats/total-vulnerabilities');
  return response.data;
};

export const getHighSeverityCount = async () => {
  const response = await api.get('/stats/high-severity');
  return response.data;
};

export const getLowSeverityCount = async () => {
  const response = await api.get('/stats/low-severity');
  return response.data;
};

export const getNetworkVulnerabilityCount = async () => {
  const response = await api.get('/stats/network-vulnerabilities');
  return response.data;
};

export const getSqlInjectionCount = async () => {
  const response = await api.get('/stats/sql-injection');
  return response.data;
};

export const getCweCount = async () => {
  const response = await api.get('/stats/cwe-count');
  return response.data;
};

export const getVendorCount = async () => {
  const response = await api.get('/stats/vendor-count');
  return response.data;
};

export const getProductCount = async () => {
  const response = await api.get('/stats/product-count');
  return response.data;
};

export const getAverageScore = async () => {
  const response = await api.get('/stats/average-score');
  return response.data;
};

export const getHighestScore = async () => {
  const response = await api.get('/stats/highest-score');
  return response.data;
};

export const getAdminDashboard = async () => {
  const response = await api.get('/admin/dashboard');
  return response.data;
};
