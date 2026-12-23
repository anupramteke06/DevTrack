const authService = require("../services/authService");

const register = async (req, res, next) => {
    try {
        const result = await authService.registerUser(req.body);

        res.status(201).json({
            success: true,
            message: "Registration successful",
            ...result
        });

    } catch (error) {
        next(error);
    }
};

const login = async (req, res, next) => {
    try {
        const result = await authService.loginUser(req.body);

        res.status(200).json({
            success: true,
            message: "Login successful",
            ...result
        });

    } catch (error) {
        next(error);
    }
};

const getMe = (req, res) => {
    res.status(200).json({
        success: true,
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email
        }
    });
};

module.exports = {
    register,
    login,
    getMe
};