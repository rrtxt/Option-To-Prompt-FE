/**
 * API client for communicating with the FastAPI backend
 */

// Use Vite proxy in development, environment variable in production
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1'

class ApiError extends Error {
  constructor(message, status, data) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

/**
 * Make HTTP request with error handling
 */
async function apiRequest(url, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    })

    const data = await response.json()

    if (!response.ok) {
      throw new ApiError(
        data.detail || `HTTP ${response.status}`,
        response.status,
        data
      )
    }

    return data
  } catch (error) {
    if (error instanceof ApiError) {
      throw error
    }
    
    // Network or other errors
    throw new ApiError(
      error.message || 'Network error',
      0,
      null
    )
  }
}

/**
 * Platform API methods
 */
export const platformApi = {
  /**
   * Get all platforms
   */
  async getAll(activeOnly = true) {
    return apiRequest(`/platforms/?active_only=${activeOnly}`)
  },

  /**
   * Get platform by ID with actions
   */
  async getById(platformId) {
    return apiRequest(`/platforms/${platformId}`)
  },

  /**
   * Get actions for a specific platform
   */
  async getActions(platformId, activeOnly = true) {
    return apiRequest(`/platforms/${platformId}/actions?active_only=${activeOnly}`)
  }
}

/**
 * Action API methods
 */
export const actionApi = {
  /**
   * Get action by ID with variables
   */
  async getById(actionId) {
    return apiRequest(`/actions/${actionId}`)
  },

  /**
   * Get variables for a specific action
   */
  async getVariables(actionId) {
    return apiRequest(`/actions/${actionId}/variables`)
  }
}

/**
 * Conversion API methods
 */
export const convertApi = {
  /**
   * Convert platform + action + variables to prompt
   */
  async convertToPrompt(platformId, actionId, variables) {
    return apiRequest('/convert/', {
      method: 'POST',
      body: JSON.stringify({
        platform_id: platformId,
        action_id: actionId,
        variables: variables
      })
    })
  },

  /**
   * Validate variables without generating prompt
   */
  async validateVariables(platformId, actionId, variables) {
    return apiRequest('/convert/validate', {
      method: 'POST',
      body: JSON.stringify({
        platform_id: platformId,
        action_id: actionId,
        variables: variables
      })
    })
  }
}

/**
 * Export API client
 */
export const api = {
  platforms: platformApi,
  actions: actionApi,
  convert: convertApi
}

export { ApiError }
