/**
 * Request logging middleware
 */
const requestLogger = (req, res, next) => {
    const start = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - start;
        const logData = {
            method: req.method,
            path: req.path,
            statusCode: res.statusCode,
            duration: `${duration}ms`,
            timestamp: new Date().toISOString(),
            ip: req.ip || req.connection.remoteAddress
        };

        console.log(JSON.stringify(logData));
    });

    next();
};

/**
 * API key validation middleware (if needed)
 */
const validateApiKey = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];

    // Add your API key validation logic here
    // For now, we'll just pass through
    next();
};

module.exports = {
    requestLogger,
    validateApiKey
};
