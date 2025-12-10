const { register } = require('../config/metrics.config');

class MetricsController {
    /**
     * Get Prometheus metrics
     * @route GET /api/metrics
     */
    async getMetrics(req, res) {
        try {
            res.set('Content-Type', register.contentType);
            const metrics = await register.metrics();
            res.end(metrics);
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Failed to collect metrics'
            });
        }
    }
}

module.exports = new MetricsController();
