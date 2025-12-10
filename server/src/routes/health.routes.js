const express = require('express');
const router = express.Router();
const healthController = require('../controllers/health.controller');

// Basic health check
router.get('/', healthController.checkHealth.bind(healthController));

// Detailed health check
router.get('/detailed', healthController.checkDetailedHealth.bind(healthController));

// Readiness probe
router.get('/ready', healthController.checkReadiness.bind(healthController));

// Liveness probe
router.get('/live', healthController.checkLiveness.bind(healthController));

module.exports = router;
