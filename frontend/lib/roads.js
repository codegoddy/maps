/**
 * Roads API functions
 */

import { apiRequest } from './api';

/**
 * Get all roads with optional filtering
 * @param {object} options - Filter options
 * @param {string} options.status - Filter by status
 * @param {string} options.type - Filter by type
 * @param {number} options.skip - Number of records to skip
 * @param {number} options.limit - Max number of records to return
 * @returns {Promise<array>} - List of roads
 */
export async function getRoads({ status, type, skip = 0, limit = 100 } = {}) {
  const params = new URLSearchParams();
  if (status) params.append('status', status);
  if (type) params.append('type', type);
  if (skip) params.append('skip', skip.toString());
  if (limit) params.append('limit', limit.toString());
  
  const queryString = params.toString();
  const endpoint = `/api/roads${queryString ? `?${queryString}` : ''}`;
  
  return apiRequest(endpoint, { method: 'GET' });
}

/**
 * Get a specific road by ID
 * @param {string} id - Road ID
 * @returns {Promise<object>} - Road data
 */
export async function getRoad(id) {
  return apiRequest(`/api/roads/${id}`, { method: 'GET' });
}

/**
 * Create a new road
 * @param {object} roadData - Road data
 * @param {string} roadData.title - Road title (required)
 * @param {string} roadData.status - Road status
 * @param {string} roadData.location - Road location
 * @param {string} roadData.description - Road description
 * @param {string} roadData.type - Road type (Bad Road, Construction, Maintenance)
 * @param {string} roadData.date - Date (YYYY-MM-DD)
 * @returns {Promise<object>} - Created road
 */
export async function createRoad(roadData) {
  return apiRequest('/api/roads', {
    method: 'POST',
    body: JSON.stringify(roadData),
  });
}

/**
 * Update a road
 * @param {string} id - Road ID
 * @param {object} roadData - Road data to update
 * @returns {Promise<object>} - Updated road
 */
export async function updateRoad(id, roadData) {
  return apiRequest(`/api/roads/${id}`, {
    method: 'PUT',
    body: JSON.stringify(roadData),
  });
}

/**
 * Delete a road
 * @param {string} id - Road ID
 * @returns {Promise<object>} - Deletion result
 */
export async function deleteRoad(id) {
  return apiRequest(`/api/roads/${id}`, {
    method: 'DELETE',
  });
}
