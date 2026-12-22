const notFound = (req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found"
    });
};

const errorHandler = (err, req, res, next) => {

    if (res.headersSent) {
        return next(err);
    }

    let statusCode = err.statusCode || err.status || 500;
    let message = err.message || "Internal server error";

    if (err.name === "ValidationError") {
        statusCode = 400;
        message = "Database validation failed";
    }

    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid resource ID";
    }

    if (err.code === 11000) {
        statusCode = 409;
        message = "Resource already exists";
    }

    if (statusCode >= 500) {
        console.error(err.name, message);
        message = "Internal server error";
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = {
    notFound,
    errorHandler
};