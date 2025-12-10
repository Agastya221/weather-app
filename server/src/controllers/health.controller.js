class HealthController {
    /**
     * Basic health check
     * @route GET /api/health
     */
    async checkHealth(req, res) {
        const healthData = {
            status: 'healthy',
            timestamp: new Date().toISOString(),
            uptime: process.uptime(),
            environment: process.env.NODE_ENV || 'development',
            memory: {
                used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
                total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
                rss: Math.round(process.memoryUsage().rss / 1024 / 1024)
            },
            cpu: {
                user: process.cpuUsage().user,
                system: process.cpuUsage().system
            }
        };

        res.json(healthData);
    }

    /**
     * Detailed health check
     * @route GET /api/health/detailed
     */
    async checkDetailedHealth(req, res) {
        const detailedHealth = {
            status: 'healthy',
            timestamp: new Date().toISOString(),
            uptime: process.uptime(),
            environment: process.env.NODE_ENV || 'development',
            system: {
                platform: process.platform,
                arch: process.arch,
                nodeVersion: process.version,
                pid: process.pid
            },
            memory: process.memoryUsage(),
            cpu: process.cpuUsage(),
            resourceUsage: process.resourceUsage ? process.resourceUsage() : null
        };

        res.json(detailedHealth);
    }

    /**
     * Readiness check
     * @route GET /api/health/ready
     */
    async checkReadiness(req, res) {
        // Add checks for dependencies (database, external APIs, etc.)
        const isReady = true; // Add actual readiness logic

        if (isReady) {
            res.json({
                status: 'ready',
                timestamp: new Date().toISOString()
            });
        } else {
            res.status(503).json({
                status: 'not ready',
                timestamp: new Date().toISOString()
            });
        }
    }

    /**
     * Liveness check
     * @route GET /api/health/live
     */
    async checkLiveness(req, res) {
        res.json({
            status: 'alive',
            timestamp: new Date().toISOString()
        });
    }
}

module.exports = new HealthController();
