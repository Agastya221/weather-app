const axios = require('axios');
const { weatherApiCalls, weatherApiErrors } = require('../config/metrics.config');

class WeatherService {
    constructor() {
        this.apiKey = process.env.WEATHER_API_KEY || 'demo';
        this.baseUrl = process.env.WEATHER_API_BASE_URL || 'https://api.openweathermap.org/data/2.5';
        this.cache = new Map();
        this.cacheTTL = 600000; // 10 minutes
    }

    /**
     * Get weather data for a city
     * @param {string} city - City name
     * @returns {Promise<Object>} Weather data
     */
    async getWeatherByCity(city) {
        try {
            // Check cache first
            const cachedData = this.getFromCache(city);
            if (cachedData) {
                weatherApiCalls.labels('cache_hit', city).inc();
                return cachedData;
            }

            // If using demo mode, return mock data
            if (this.apiKey === 'demo') {
                const mockData = this.generateMockData(city);
                this.setCache(city, mockData);
                weatherApiCalls.labels('success', city).inc();
                return mockData;
            }

            // Make real API call
            const response = await axios.get(`${this.baseUrl}/weather`, {
                params: {
                    q: city,
                    appid: this.apiKey,
                    units: 'metric'
                },
                timeout: 5000
            });

            const weatherData = this.formatWeatherData(response.data);
            this.setCache(city, weatherData);
            weatherApiCalls.labels('success', city).inc();

            return weatherData;
        } catch (error) {
            this.handleError(error, city);
        }
    }

    /**
     * Format weather data from API response
     * @param {Object} data - Raw API data
     * @returns {Object} Formatted weather data
     */
    formatWeatherData(data) {
        return {
            city: data.name,
            country: data.sys.country,
            temperature: Math.round(data.main.temp),
            feelsLike: Math.round(data.main.feels_like),
            tempMin: Math.round(data.main.temp_min),
            tempMax: Math.round(data.main.temp_max),
            description: data.weather[0].description,
            humidity: data.main.humidity,
            pressure: data.main.pressure,
            windSpeed: data.wind.speed,
            windDirection: data.wind.deg,
            cloudiness: data.clouds.all,
            visibility: data.visibility,
            icon: data.weather[0].icon,
            sunrise: new Date(data.sys.sunrise * 1000).toISOString(),
            sunset: new Date(data.sys.sunset * 1000).toISOString(),
            timestamp: new Date().toISOString(),
            coordinates: {
                lat: data.coord.lat,
                lon: data.coord.lon
            }
        };
    }

    /**
     * Generate mock weather data for demo mode
     * @param {string} city - City name
     * @returns {Object} Mock weather data
     */
    generateMockData(city) {
        const weatherConditions = [
            { description: 'clear sky', icon: '01d' },
            { description: 'few clouds', icon: '02d' },
            { description: 'scattered clouds', icon: '03d' },
            { description: 'broken clouds', icon: '04d' },
            { description: 'light rain', icon: '10d' }
        ];

        const condition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
        const baseTemp = 15 + Math.random() * 20;

        return {
            city: city.charAt(0).toUpperCase() + city.slice(1),
            country: 'XX',
            temperature: Math.round(baseTemp),
            feelsLike: Math.round(baseTemp + (Math.random() * 4 - 2)),
            tempMin: Math.round(baseTemp - 3),
            tempMax: Math.round(baseTemp + 3),
            description: condition.description,
            humidity: Math.round(40 + Math.random() * 40),
            pressure: Math.round(1000 + Math.random() * 30),
            windSpeed: Math.round(5 + Math.random() * 15),
            windDirection: Math.round(Math.random() * 360),
            cloudiness: Math.round(Math.random() * 100),
            visibility: Math.round(8000 + Math.random() * 2000),
            icon: condition.icon,
            sunrise: new Date(Date.now() - 6 * 3600000).toISOString(),
            sunset: new Date(Date.now() + 6 * 3600000).toISOString(),
            timestamp: new Date().toISOString(),
            coordinates: {
                lat: (Math.random() * 180 - 90).toFixed(4),
                lon: (Math.random() * 360 - 180).toFixed(4)
            }
        };
    }

    /**
     * Get data from cache
     * @param {string} key - Cache key
     * @returns {Object|null} Cached data or null
     */
    getFromCache(key) {
        const cached = this.cache.get(key.toLowerCase());
        if (cached && Date.now() - cached.timestamp < this.cacheTTL) {
            return cached.data;
        }
        this.cache.delete(key.toLowerCase());
        return null;
    }

    /**
     * Set data in cache
     * @param {string} key - Cache key
     * @param {Object} data - Data to cache
     */
    setCache(key, data) {
        this.cache.set(key.toLowerCase(), {
            data,
            timestamp: Date.now()
        });
    }

    /**
     * Clear expired cache entries
     */
    clearExpiredCache() {
        const now = Date.now();
        for (const [key, value] of this.cache.entries()) {
            if (now - value.timestamp >= this.cacheTTL) {
                this.cache.delete(key);
            }
        }
    }

    /**
     * Handle API errors
     * @param {Error} error - Error object
     * @param {string} city - City name
     */
    handleError(error, city) {
        if (error.response) {
            // API responded with error
            const status = error.response.status;
            weatherApiErrors.labels('api_error').inc();
            weatherApiCalls.labels('error', city).inc();

            if (status === 404) {
                throw new Error(`City "${city}" not found`);
            } else if (status === 401) {
                throw new Error('Invalid API key');
            } else if (status === 429) {
                throw new Error('API rate limit exceeded');
            } else {
                throw new Error(`Weather API error: ${status}`);
            }
        } else if (error.request) {
            // Request made but no response
            weatherApiErrors.labels('network_error').inc();
            weatherApiCalls.labels('error', city).inc();
            throw new Error('Unable to reach weather service');
        } else {
            // Other errors
            weatherApiErrors.labels('unknown_error').inc();
            weatherApiCalls.labels('error', city).inc();
            throw new Error('Failed to fetch weather data');
        }
    }

    /**
     * Get cache statistics
     * @returns {Object} Cache stats
     */
    getCacheStats() {
        return {
            size: this.cache.size,
            ttl: this.cacheTTL,
            entries: Array.from(this.cache.keys())
        };
    }
}

// Create singleton instance
const weatherService = new WeatherService();

// Clear expired cache every 5 minutes
setInterval(() => {
    weatherService.clearExpiredCache();
}, 300000);

module.exports = weatherService;
