const {
    body,
    validationResult
} = require("express-validator");

const validate = (req, res, next) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: errors.array().map(error => ({
                field: error.path,
                message: error.msg
            }))
        });
    }

    next();
};

const registerValidator = [
    body("name")
        .isString()
        .bail()
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage("Name must contain 2 to 50 characters"),

    body("email")
        .isString()
        .bail()
        .trim()
        .isEmail()
        .withMessage("Enter a valid email address")
        .toLowerCase(),

    body("password")
        .isString()
        .bail()
        .isLength({ min: 8 })
        .withMessage("Password must contain at least 8 characters")
        .bail()
        .custom(value => Buffer.byteLength(value, "utf8") <= 72)
        .withMessage("Password exceeds 72 bytes"),

    validate
];

const loginValidator = [
    body("email")
        .isString()
        .bail()
        .trim()
        .isEmail()
        .withMessage("Enter a valid email address")
        .toLowerCase(),

    body("password")
        .isString()
        .bail()
        .notEmpty()
        .withMessage("Password is required")
        .bail()
        .custom(value => Buffer.byteLength(value, "utf8") <= 72)
        .withMessage("Password exceeds 72 bytes"),

    validate
];

module.exports = {
    registerValidator,
    loginValidator
};