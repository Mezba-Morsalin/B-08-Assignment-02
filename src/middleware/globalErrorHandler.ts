
import type { NextFunction, Request, Response } from "express";

const globalErrorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {

    console.error(err.stack || err.message);

    let statusCode = err.status || err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    // PostgreSQL Duplicate Error
    if (err.code === "23505") {
        statusCode = 409;
        message = "Resource already exists";
    }

    // Internal Server Error
    if (statusCode === 500) {
        message = "Internal Server Error";
    }

    res.status(statusCode).json({
        success: false,
        message,
        ...(err.errors && { errors: err.errors })
    });
};

export default globalErrorHandler;
