import { Router } from "express";
import type { Request, Response } from "express";
import pool from "../config/postgres.config.js";
import { performance } from "node:perf_hooks";

const router = Router();

/* Server's health check
GET: /api/health/live
*/
router.get("/live", (_req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        status: "alive",
        timestamp: new Date().toISOString()
    });
});



/* Database connection checked on
GET: /api/health/ready
*/
router.get("/ready", async (req: Request, res: Response) => {

    try {

        const start = performance.now();

        await pool.query("SELECT 1");

        const dbLatency = performance.now() - start;


        console.log("Database Latency: ", dbLatency.toFixed(2), "ms");
        res.status(200).json({
            sucess: true,
            checks: {
                database: "available",
                server: "operational"
            },
            timeStamp: new Date().toISOString(),
            message: "Database is connecting successfully"
        });
    } catch (error: unknown) {

        console.error("Something went wrong: ", error);

        res.status(503).json({
            success: false,
            checks: {
                database: "unavailable",
                server: "operational"
            },
            error: {
                code: "DATABASE_UNAVAILABLE",
                message: "The service cannot currently access its database."
            },
            timeStamp: new Date().toISOString(),
            message: "Database connection failed"
        });
    }
})

export default router;