const weatherService = require('../services/weather.service');

class WeatherController {
    /**
     * Get weather by city name
     * @route GET /api/weather/:city
     */
    async getWeatherByCity(req, res, next) {
        try {
            const { city } = req.params;

            if (!city || city.trim().length === 0) {
                return res.status(400).json({
                    success: false,
                    error: 'City name is required'
                });
            }

            const weatherData = await weatherService.getWeatherByCity(city);

            res.json({
                success: true,
                data: weatherData
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get cache statistics
     * @route GET /api/weather/cache/stats
     */
    async getCacheStats(req, res, next) {
        try {
            const stats = weatherService.getCacheStats();

            res.json({
                success: true,
                data: stats
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new WeatherController();
