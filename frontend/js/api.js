/**
 * API utility functions for Othy Service
 * Handles all API calls to the Django backend
 */

const API_BASE_URL = 'http://localhost:8000/api';

/**
 * Get authentication token from localStorage
 */
function getAuthToken() {
    return localStorage.getItem('access_token');
}

/**
 * Get current user from localStorage
 */
function getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

/**
 * Set authentication tokens and user
 */
function setAuth(user, tokens) {
    localStorage.setItem('access_token', tokens.access);
    localStorage.setItem('refresh_token', tokens.refresh);
    localStorage.setItem('user', JSON.stringify(user));
}

/**
 * Clear authentication data
 */
function clearAuth() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
}

/**
 * Check if user is authenticated
 */
function isAuthenticated() {
    return !!getAuthToken();
}

/**
 * Make API request with authentication
 */
async function apiRequest(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const token = getAuthToken();
    
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };
    
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    
    const config = {
        ...options,
        headers
    };
    
    try {
        const response = await fetch(url, config);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || data.detail || 'Request failed');
        }
        
        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

/**
 * Auth API calls
 */
const authAPI = {
    register: async (userData) => {
        return apiRequest('/auth/register/', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
    },
    
    login: async (email, password) => {
        return apiRequest('/auth/login/', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
    },
    
    logout: async () => {
        const refreshToken = localStorage.getItem('refresh_token');
        if (refreshToken) {
            try {
                await apiRequest('/auth/logout/', {
                    method: 'POST',
                    body: JSON.stringify({ refresh: refreshToken })
                });
            } catch (error) {
                console.error('Logout error:', error);
            }
        }
        clearAuth();
    }
};

/**
 * Services API calls
 */
const servicesAPI = {
    getAll: async (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        const endpoint = `/services/${queryString ? '?' + queryString : ''}`;
        return apiRequest(endpoint);
    },
    
    getById: async (id) => {
        return apiRequest(`/services/${id}/`);
    },
    
    create: async (serviceData) => {
        return apiRequest('/services/', {
            method: 'POST',
            body: JSON.stringify(serviceData)
        });
    },
    
    update: async (id, serviceData) => {
        return apiRequest(`/services/${id}/`, {
            method: 'PUT',
            body: JSON.stringify(serviceData)
        });
    },
    
    delete: async (id) => {
        return apiRequest(`/services/${id}/`, {
            method: 'DELETE'
        });
    },
    
    getReviews: async (id) => {
        return apiRequest(`/services/${id}/reviews/`);
    }
};

/**
 * Orders API calls
 */
const ordersAPI = {
    create: async (orderData) => {
        return apiRequest('/orders/', {
            method: 'POST',
            body: JSON.stringify(orderData)
        });
    },
    
    getProviderOrders: async () => {
        return apiRequest('/orders/provider/');
    },
    
    getClientOrders: async () => {
        return apiRequest('/orders/client/');
    },
    
    updateStatus: async (id, status) => {
        return apiRequest(`/orders/${id}/status/`, {
            method: 'PUT',
            body: JSON.stringify({ status })
        });
    }
};

/**
 * Reviews API calls
 */
const reviewsAPI = {
    create: async (reviewData) => {
        return apiRequest('/reviews/', {
            method: 'POST',
            body: JSON.stringify(reviewData)
        });
    },
    
    getByService: async (serviceId) => {
        return apiRequest(`/reviews/?service_id=${serviceId}`);
    }
};

/**
 * Profile API calls
 */
const profileAPI = {
    get: async () => {
        return apiRequest('/profile/');
    },
    
    update: async (userData) => {
        return apiRequest('/profile/', {
            method: 'PUT',
            body: JSON.stringify(userData)
        });
    }
};



