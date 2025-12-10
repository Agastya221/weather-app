const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const weatherRoutes = require('./routes/weather.routes');
const healthRoutes = require('./routes/health.routes');
const metricsRoutes = require('./routes/metrics.routes');
const { errorHandler } = require('./middleware/error.middleware');
const { requestLogger } = require('./middleware/logger.middleware');
const { setupMetrics } = require('./config/metrics.config');

const app = express();
const PORT = process.env.PORT || 5000;

// Setup Prometheus metrics
setupMetrics(app);

// Security middleware
app.use(helmet());

// CORS configuration
app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true
}));

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware
app.use(morgan('combined'));
app.use(requestLogger);

// API Routes
app.use('/api/health', healthRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api/metrics', metricsRoutes);

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Weather API Server',
        version: '1.0.0',
        endpoints: {
            health: '/api/health',
            weather: '/api/weather/:city',
            metrics: '/api/metrics'
        }
    });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
    console.log(`📈 Metrics: http://localhost:${PORT}/api/metrics`);
    console.log(`🌤️  Weather API: http://localhost:${PORT}/api/weather/:city`);
});

module.exports = app;
