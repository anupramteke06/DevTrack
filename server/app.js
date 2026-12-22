const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
    cors({
        origin: process.env.CLIENT_URL ||
            "http://localhost:5173"
    })
);

// Parse incoming JSON requests
app.use(express.json({ limit: "100kb" }));

// Health check endpoint
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "DevTrack API is running"
    });
});

module.exports = app;