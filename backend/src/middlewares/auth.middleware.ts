import type { Request, Response, NextFunction } from "express";
import AppError from "../services/error.services.js";
import { verifyToken } from "../config/token.config.js";

// Require a valid signed-in user token and expose its user id to the handler.
export const requireAuth = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const authorization = req.headers.authorization;
    const [scheme, token] = authorization?.split(" ") ?? [];

    if (scheme !== "Bearer" || !token) {
        return next(new AppError("Authentication token is required", 401));
    }

    try {
        const payload = verifyToken(token);
        if (typeof payload === "string" || typeof payload.userId !== "string") {
            return next(new AppError("Invalid authentication token", 401));
        }

        res.locals.userId = payload.userId;
        return next();
    } catch {
        return next(new AppError("Invalid or expired authentication token", 401));
    }
};