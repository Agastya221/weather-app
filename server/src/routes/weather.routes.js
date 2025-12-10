const express = require('express');
const router = express.Router();
const weatherController = require('../controllers/weather.controller');

// Get weather by city
router.get('/:city', weatherController.getWeatherByCity.bind(weatherController));

// Get cache statistics
router.get('/cache/stats', weatherController.getCacheStats.bind(weatherController));

module.exports = router;
