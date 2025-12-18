/**
 * Analytics API functions
 */

import { apiRequest } from './api';

/**
 * Get analytics data including key metrics and monthly trends
 * @returns {Promise<object>} - Analytics data with metrics and monthly_trend
 */
export async function getAnalytics() {
  return apiRequest('/api/analytics', { method: 'GET' });
}
