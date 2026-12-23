const {
    body,
    param,
    query,
    validationResult
} = require("express-validator");

const categories = ["Bug", "Feature Request", "Improvement"];

const priorities = ["Low", "Medium", "High", "Critical"];

const statuses = ["Open", "In Progress", "Resolved"];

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

const createIssueValidator = [
    body("title")
        .isString()
        .bail()
        .trim()
        .isLength({ min: 3, max: 150 }),

    body("description")
        .isString()
        .bail()
        .trim()
        .isLength({ min: 1, max: 2000 }),

    body("category")
        .optional()
        .isIn(categories),

    body("priority")
        .optional()
        .isIn(priorities),

    body("status")
        .optional()
        .isIn(statuses),

    validate
];

const updateIssueValidator = [
    param("id").isMongoId(),

    body().custom(value => {
        const fields = [
            "title",
            "description",
            "category",
            "priority",
            "status"
        ];

        if (!value || !fields.some(field =>
            Object.hasOwn(value, field)
        )) {
            throw new Error("Provide at least one field to update");
        }

        return true;
    }),

    body("title")
        .optional()
        .isString()
        .bail()
        .trim()
        .isLength({ min: 3, max: 150 }),

    body("description")
        .optional()
        .isString()
        .bail()
        .trim()
        .isLength({ min: 1, max: 2000 }),

    body("category").optional().isIn(categories),

    body("priority").optional().isIn(priorities),

    body("status").optional().isIn(statuses),

    validate
];

const issueIdValidator = [
    param("id")
        .isMongoId()
        .withMessage("Invalid issue ID"),

    validate
];

const listIssueValidator = [
    query("search")
        .optional()
        .isString()
        .bail()
        .trim()
        .isLength({ max: 100 }),

    query("status").optional().isIn(statuses),

    query("priority").optional().isIn(priorities),

    query("category").optional().isIn(categories),

    query("sort")
        .optional()
        .isIn(["newest", "oldest"]),

    query("page")
        .optional()
        .isInt({ min: 1, max: 10000 })
        .toInt(),

    query("limit")
        .optional()
        .isInt({ min: 1, max: 100 })
        .toInt(),

    validate
];

module.exports = {
    createIssueValidator,
    updateIssueValidator,
    issueIdValidator,
    listIssueValidator
};