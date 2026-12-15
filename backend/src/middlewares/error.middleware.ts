import type { NextFunction, Request, Response } from "express";
import AppError from "../services/error.services.js";


// Global Error handler for the application
const globalErrorHandler = (
    error: Error | AppError,
    req: Request,
    res: Response,
    next: NextFunction
) => {

    console.error("Error: ", error);
    
    const statusCode = error instanceof AppError ? error.statusCode : 500;

    const message = error instanceof AppError ? error.message : "Internal Server Error";


    res.status(statusCode).json(
        {
            success: error instanceof AppError ? error.isOperational : false,
            message: message
        }
    );
}


export default globalErrorHandler;