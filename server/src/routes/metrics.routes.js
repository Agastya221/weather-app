const express = require('express');
const router = express.Router();
const metricsController = require('../controllers/metrics.controller');

// Get Prometheus metrics
router.get('/', metricsController.getMetrics.bind(metricsController));

module.exports = router;
