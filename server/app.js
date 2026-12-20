
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const urlRoutes = require('./routes/url');

const app = express();

// Middleware
app.use(express.json());

app.use(
    cors({
        origin: '*',
    })
);

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'URL Shortener API is running'
    });
});

// API routes
app.use('/auth', authRoutes);
app.use('/url', urlRoutes);

// Static files
app.use(express.static('public'));

module.exports = app;
