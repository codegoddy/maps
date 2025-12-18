/**
 * Maintenance API functions
 */

import { apiRequest } from './api';

/**
 * Get all maintenance tasks with optional filtering
 * @param {object} options - Filter options
 * @param {string} options.status - Filter by status
 * @param {string} options.priority - Filter by priority
 * @param {number} options.skip - Number of records to skip
 * @param {number} options.limit - Max number of records to return
 * @returns {Promise<array>} - List of maintenance tasks
 */
export async function getMaintenanceTasks({ status, priority, skip = 0, limit = 100 } = {}) {
  const params = new URLSearchParams();
  if (status) params.append('status', status);
  if (priority) params.append('priority', priority);
  if (skip) params.append('skip', skip.toString());
  if (limit) params.append('limit', limit.toString());
  
  const queryString = params.toString();
  const endpoint = `/api/maintenance${queryString ? `?${queryString}` : ''}`;
  
  return apiRequest(endpoint, { method: 'GET' });
}

/**
 * Get a specific maintenance task by ID
 * @param {string} id - Task ID
 * @returns {Promise<object>} - Maintenance task data
 */
export async function getMaintenanceTask(id) {
  return apiRequest(`/api/maintenance/${id}`, { method: 'GET' });
}

/**
 * Create a new maintenance task
 * @param {object} taskData - Task data
 * @param {string} taskData.task - Task title (required)
 * @param {string} taskData.status - Task status
 * @param {string} taskData.assigned_team - Assigned team
 * @param {string} taskData.priority - Task priority
 * @param {string} taskData.due_date - Due date (YYYY-MM-DD)
 * @param {string} taskData.description - Task description
 * @returns {Promise<object>} - Created task
 */
export async function createMaintenanceTask(taskData) {
  return apiRequest('/api/maintenance', {
    method: 'POST',
    body: JSON.stringify(taskData),
  });
}

/**
 * Update a maintenance task
 * @param {string} id - Task ID
 * @param {object} taskData - Task data to update
 * @returns {Promise<object>} - Updated task
 */
export async function updateMaintenanceTask(id, taskData) {
  return apiRequest(`/api/maintenance/${id}`, {
    method: 'PUT',
    body: JSON.stringify(taskData),
  });
}

/**
 * Delete a maintenance task
 * @param {string} id - Task ID
 * @returns {Promise<object>} - Deletion result
 */
export async function deleteMaintenanceTask(id) {
  return apiRequest(`/api/maintenance/${id}`, {
    method: 'DELETE',
  });
}
