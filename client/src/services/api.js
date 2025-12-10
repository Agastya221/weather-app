import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

/**
 * Get weather data for a city
 * @param {string} city - City name
 * @returns {Promise<Object>} Weather data
 */
export const getWeatherByCity = async (city) => {
    try {
        const response = await apiClient.get(`/weather/${encodeURIComponent(city)}`);

        if (response.data.success) {
            return response.data.data;
        } else {
            throw new Error(response.data.error || 'Failed to fetch weather data');
        }
    } catch (error) {
        if (error.response) {
            // Server responded with error
            throw new Error(error.response.data.error || 'Server error');
        } else if (error.request) {
            // Request made but no response
            throw new Error('Unable to connect to server. Please check if the backend is running.');
        } else {
            // Other errors
            throw new Error(error.message || 'An unexpected error occurred');
        }
    }
};

/**
 * Get health status
 * @returns {Promise<Object>} Health data
 */
export const getHealthStatus = async () => {
    try {
        const response = await apiClient.get('/health');
        return response.data;
    } catch (error) {
        throw new Error('Failed to fetch health status');
    }
};

/**
 * Get metrics
 * @returns {Promise<string>} Metrics data
 */
export const getMetrics = async () => {
    try {
        const response = await apiClient.get('/metrics');
        return response.data;
    } catch (error) {
        throw new Error('Failed to fetch metrics');
    }
};

export default apiClient;
