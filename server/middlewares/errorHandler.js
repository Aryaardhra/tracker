import logger from "../utils/logger.js"

const errorHandler = (err, req, res, next) => {
    logger.error("Request error", {
        message: err.message,
        stack: err.stack,
        method: req.method
    });
    if (res.headersSent){
        return next(err);
    }
    res.status(err.status || 500).json({
        message : err.message || "Internal server error"
    })
};

export default errorHandler;