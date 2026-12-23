const express = require("express");
const { rateLimit } = require("express-rate-limit");

const {
    register,
    login,
    getMe
} = require("../controllers/authController");

const {
    registerValidator,
    loginValidator
} = require("../validators/authValidator");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    message: {
        success: false,
        message: "Too many attempts. Try again later."
    }
});

router.post(
    "/register",
    authLimiter,
    registerValidator,
    register
);

router.post(
    "/login",
    authLimiter,
    loginValidator,
    login
);

router.get("/me", protect, getMe);

module.exports = router;