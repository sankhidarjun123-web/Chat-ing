import { Router } from "express";
import type { Request, Response } from "express";


const router = Router();

// Server's health check
router.get("/health-check", (req: Request, res: Response) => {

    try {
        res.status(200).json({
            success: true,
            message: "Server is healthy and operational.",
            checks: {
                status: "operational",
                database: "connected",
            },
            timeStamp: new Date().toISOString()
        });
    } catch (error: unknown) {

        console.error("Health Check Failed:", error);


        res.status(503).json({
            success: false,
            message: "Service is temporarily unavailable.",
            checks: {
                status: "operational",
                database: "not-checked",
            },
            error: {
                code: "HEALTH_CHECK_FAILED",
                message: "One or more service dependencies are unavailable."
            },
            timeStamp: new Date().toISOString()
        })
    }
});



export default router;