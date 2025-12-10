const promClient = require('prom-client');

// Create a Registry
const register = new promClient.Registry();

// Add default metrics
promClient.collectDefaultMetrics({ register });

// Custom metrics
const httpRequestDuration = new promClient.Histogram({
    name: 'http_request_duration_seconds',
    help: 'Duration of HTTP requests in seconds',
    labelNames: ['method', 'route', 'status_code'],
    buckets: [0.1, 0.5, 1, 2, 5],
    registers: [register]
});

const weatherApiCalls = new promClient.Counter({
    name: 'weather_api_calls_total',
    help: 'Total number of weather API calls',
    labelNames: ['status', 'city'],
    registers: [register]
});

const weatherApiErrors = new promClient.Counter({
    name: 'weather_api_errors_total',
    help: 'Total number of weather API errors',
    labelNames: ['error_type'],
    registers: [register]
});

const activeRequests = new promClient.Gauge({
    name: 'active_requests',
    help: 'Number of active requests',
    registers: [register]
});

const cacheHits = new promClient.Counter({
    name: 'cache_hits_total',
    help: 'Total number of cache hits',
    labelNames: ['cache_type'],
    registers: [register]
});

const cacheMisses = new promClient.Counter({
    name: 'cache_misses_total',
    help: 'Total number of cache misses',
    labelNames: ['cache_type'],
    registers: [register]
});

// Middleware to track request duration
const metricsMiddleware = (req, res, next) => {
    const start = Date.now();

    // Increment active requests
    activeRequests.inc();

    res.on('finish', () => {
        const duration = (Date.now() - start) / 1000;
        httpRequestDuration.labels(req.method, req.route?.path || req.path, res.statusCode).observe(duration);

        // Decrement active requests
        activeRequests.dec();
    });

    next();
};

// Setup metrics on app
const setupMetrics = (app) => {
    app.use(metricsMiddleware);
};

module.exports = {
    register,
    httpRequestDuration,
    weatherApiCalls,
    weatherApiErrors,
    activeRequests,
    cacheHits,
    cacheMisses,
    setupMetrics
};
