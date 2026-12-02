const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || (err.name === "CastError" ? 400 : 500);
    const message =
        err.name === "CastError"
            ? `Invalid ID format: ${err.value}`
            : err.message || "Internal Server Error";

    res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = errorHandler;
