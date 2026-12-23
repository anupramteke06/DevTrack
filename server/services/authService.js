const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        {
            algorithm: "HS256",
            expiresIn: process.env.JWT_EXPIRES_IN || "1d"
        }
    );
};

const registerUser = async ({ name, email, password }) => {

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        const error = new Error("Email already registered");
        error.statusCode = 409;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
        name,
        email,
        password: hashedPassword
    });

    return {
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        },
        token: generateToken(user._id.toString())
    };
};

const loginUser = async ({ email, password }) => {

    const user = await User.findOne({ email })
        .select("+password");

    if (!user || !(await bcrypt.compare(password, user.password))) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    return {
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        },
        token: generateToken(user._id.toString())
    };
};

module.exports = {
    registerUser,
    loginUser
};